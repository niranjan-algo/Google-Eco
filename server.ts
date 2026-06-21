import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

// ==========================================
// SECURITY MIDDLEWARE & NETWORK INTEGRITY
// ==========================================

// Simple in-memory rate limiter to protect against spam / DoS
const rateLimitWindowMs = 15 * 60 * 1000; // 15 minutes
const maxRequestsPerWindow = 100;
const ipRequestHistory: Record<string, { count: number; windowStart: number }> = {};

app.use((req, res, next) => {
  const rawIp = req.headers["x-forwarded-for"] || req.ip || "unknown";
  const ip = Array.isArray(rawIp) ? rawIp[0] : (rawIp as string);
  const now = Date.now();
  
  if (!ipRequestHistory[ip]) {
    ipRequestHistory[ip] = { count: 1, windowStart: now };
  } else {
    const record = ipRequestHistory[ip];
    if (now - record.windowStart > rateLimitWindowMs) {
      record.count = 1;
      record.windowStart = now;
    } else {
      record.count++;
      if (record.count > maxRequestsPerWindow) {
        res.status(429).json({
          error: "Too many requests. Please try again after some time to protect server capacity."
        });
        return;
      }
    }
  }

  // Inject secure headers (CSP, XSS, MIME Sniffing, framing parameters)
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-XSS-Protection", "1; mode=block");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  res.setHeader("Strict-Transport-Security", "max-age=31536000; includeSubDomains; preload");
  
  // Custom Content Security Policy allowing full AI Studio/Google sandbox framing
  res.setHeader(
    "Content-Security-Policy",
    "frame-ancestors 'self' https://*.google.com https://*.googleusercontent.com https://ai.studio https://*.asia-southeast1.run.app;"
  );

  next();
});

// Clean and safe XSS sanitizer util
function sanitizeInputString(str: any): string {
  if (typeof str !== "string") return "";
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;")
    .replace(/\//g, "&#x2F;");
}

// Increase payload limit for base64 photo uploads with guardrails
app.use(express.json({ limit: "15mb" }));

// Lazy initializer for Gemini client to prevent crashing if GEMINI_API_KEY is not defined yet
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY environment variable is missing. Please add it in the Secrets panel.");
  }
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// ==========================================
// API ROUTES
// ==========================================

// Chat endpoint for Google Eco AI chatbot
app.post("/api/chat", async (req, res) => {
  try {
    const { message, history } = req.body;
    if (!message || typeof message !== "string") {
      res.status(400).json({ error: "A valid textual message is required" });
      return;
    }

    const sanitizedMessage = sanitizeInputString(message);
    const ai = getGeminiClient();
    
    // Build context
    const systemInstruction = 
      "You are the Google Eco Assistant, the ultra-supportive, witty, green-living AI chatbot mentor for the Google Eco carbon tracker app. " +
      "Your purpose is to explain carbon footprints simply and jargon-free, motivate positive lifestyle adjustments, celebrate wins, and clarify sustainability concepts. " +
      "Never guilt-trip the user; express actions as money-saving, health-improving, and earth-nurturing opportunities. " +
      "If asked about calculations, share typical factors: " +
      "- Driving a medium gasoline car: ~0.4 kg CO2 per mile. " +
      "- Biking/walking: 0 kg! " +
      "- Beef meal: ~6-8 kg CO2, Chicken flat: ~1.5 kg, Vegan dish: ~0.4 kg. " +
      "- Flying: ~0.15 kg CO2 per passenger mile. " +
      "- kWh electricity (US average): ~0.38 kg CO2. " +
      "Keep answers concise, scannable, and encouraging. Use bullet points where appropriate.";

    const contents = [];
    if (history && Array.isArray(history)) {
      for (const h of history) {
        if (h && typeof h.text === "string") {
          contents.push({
            role: h.role === "user" ? "user" : "model",
            parts: [{ text: sanitizeInputString(h.text) }],
          });
        }
      }
    }
    contents.push({ role: "user", parts: [{ text: sanitizedMessage }] });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: systemInstruction,
      },
    });

    res.json({ text: response.text || "I'm the Google Eco Assistant! Let's reduce carbon emissions together plant by plant!" });
  } catch (error: any) {
    console.error("Chat error:", error);
    res.status(500).json({ error: error.message || "Something went wrong in Google Eco Assistant AI." });
  }
});

// Tree Verification Endpoint (Multimodal photo parsing)
app.post("/api/verify-tree", async (req, res) => {
  try {
    const { imageBase64, speciesGuess, latitude, longitude } = req.body;
    if (!imageBase64) {
      res.status(400).json({ error: "Tree image (base64) is required for verification." });
      return;
    }

    const ai = getGeminiClient();

    // Clean base64 string
    const cleanBase64 = imageBase64.replace(/^data:image\/\w+;base64,/, "");

    const imagePart = {
      inlineData: {
        mimeType: "image/jpeg",
        data: cleanBase64,
      },
    };

    const textPart = {
      text: `Analyze this image uploaded by the user claiming they planted a tree.
Verify:
1. Is this actually a plant, sapling, or tree? (Set verified to false if it's just arbitrary items, grass, concrete, a house pet, indoor furniture, or a stolen stock photo).
2. What species is it? If hard to identify, estimate the most matching or realistic local species based on leaf/trunk shape.
3. Guess the estimated height in meters.
4. Calculate the projected future carbon offset in kg CO2 per year:
   - Fast-growing species (e.g. Poplar, Willow, Bamboo): 30 kg/year
   - Medium-growing deciduous (e.g. Oak, Maple, Birch): 25 kg/year
   - Slow-growing coniferous (e.g. Pine, Spruce, Fir): 20 kg/year
   - If not a tree but a small shrub: 5 kg/year
5. Provide a short, cheerful verification note identifying the species and its eco-benefits.

You MUST respond strictly with a valid JSON block of this schema:
{
  "verified": boolean,
  "species": string,
  "heightMeters": number,
  "co2OffsetKgPrYr": number,
  "verificationDetails": string
}`,
    };

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: { parts: [imagePart, textPart] },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            verified: { type: Type.BOOLEAN },
            species: { type: Type.STRING },
            heightMeters: { type: Type.NUMBER },
            co2OffsetKgPrYr: { type: Type.NUMBER },
            verificationDetails: { type: Type.STRING },
          },
          required: ["verified", "species", "heightMeters", "co2OffsetKgPrYr", "verificationDetails"],
        },
      },
    });

    const parsedData = JSON.parse(response.text || "{}");
    res.json(parsedData);
  } catch (error: any) {
    console.error("Tree verification error:", error);
    res.status(500).json({ error: error.message || "Failed to call Gemini Vision verification." });
  }
});

// Parse Mock Email Receipts Integration
app.post("/api/parse-email", async (req, res) => {
  try {
    const { emailContent } = req.body;
    if (!emailContent) {
      res.status(400).json({ error: "Email content is required." });
      return;
    }

    const ai = getGeminiClient();

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: `Parse the following email message or utility/purchase receipt. Extract transaction information and calculate the carbon footprint in kg CO2.
Email text:
"""
${emailContent}
"""

Guidelines for emission calculations:
- Utility flight/bills: If power/gas is mentioned, calculate CO2 (energy kWh * 0.38kg, therms * 5.3kg).
- Flight booking: Estimate (total distance in miles * 0.15 kg CO2 per passenger mile).
- Amazon Shopping/Retail: Calculate approx footprint (e.g. T-shirt = 5 kg, jeans = 15 kg, electronics = 40 kg, default purchase $10 spending = 1.2 kg CO2).
- Ride Sharing (Uber/Lyft): Estimate miles * 0.4 kg CO2.
- Food Delivery: Estimate (beef meal = 7 kg CO2, chicken/veg/cheese = 1.2 kg).

You MUST respond strictly with a JSON block of this schema:
{
  "category": "transport" | "food" | "energy" | "consumption",
  "amountKgCO2": number,
  "costSaved": number,
  "details": string,
  "date": string,
  "vendor": string
}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            category: { type: Type.STRING, description: "Must be transport, food, energy, or consumption" },
            amountKgCO2: { type: Type.NUMBER },
            costSaved: { type: Type.NUMBER },
            details: { type: Type.STRING },
            date: { type: Type.STRING },
            vendor: { type: Type.STRING },
          },
          required: ["category", "amountKgCO2", "costSaved", "details", "date", "vendor"],
        },
      },
    });

    const parsedData = JSON.parse(response.text || "{}");
    res.json(parsedData);
  } catch (error: any) {
    console.error("Email parsing error:", error);
    res.status(500).json({ error: error.message || "Failed to parse email carbon footprint." });
  }
});

// Image verification for other active eco-behaviors (veggie meals, bike commutes, transit tickets)
app.post("/api/verify-action", async (req, res) => {
  try {
    const { imageBase64, actionType } = req.body;
    if (!imageBase64 || !actionType) {
      res.status(400).json({ error: "Image data and action type are required." });
      return;
    }

    const ai = getGeminiClient();
    const cleanBase64 = imageBase64.replace(/^data:image\/\w+;base64,/, "");

    const imagePart = {
      inlineData: {
        mimeType: "image/jpeg",
        data: cleanBase64,
      },
    };

    const textPart = {
      text: `Inspect this photo claiming to prove a green behavior of action type: "${actionType}" (e.g. 'veggie-meal', 'bike-commute', 'transit-ticket', 'reusable-product').
Check:
- For 'veggie-meal': Does it look like a plant-based meal, salad, vegetarian pasta, fruit bowl, etc? (Set verified to false if it's a massive plate of ribs or burgers).
- For 'bike-commute': Does the photo contain a bicycle, bicycle helmet, cycling lane, or outdoor pathway?
- For 'transit-ticket': Is it a valid bus/train pass, transit app ticket, or boarding gate?
- For 'reusable-product': Does it show cloth bags, stainless steel water flasks, real lunch containers, etc?

Formulate a friendly verdict, estimate the estimated CO2 saved for this exact one-time behavior (e.g. vegetarian plate vs steak = 3 kg saved; biking 5 miles instead of driving = 2 kg saved).

You MUST respond strictly with a valid JSON block:
{
  "verified": boolean,
  "co2SavedKg": number,
  "feedback": string
}`,
    };

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: { parts: [imagePart, textPart] },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            verified: { type: Type.BOOLEAN },
            co2SavedKg: { type: Type.NUMBER },
            feedback: { type: Type.STRING },
          },
          required: ["verified", "co2SavedKg", "feedback"],
        },
      },
    });

    const parsedData = JSON.parse(response.text || "{}");
    res.json(parsedData);
  } catch (error: any) {
    console.error("Action verification error:", error);
    res.status(500).json({ error: error.message || "Failed to verify eco-behavior photo." });
  }
});

// Basic endpoint to check API health and key injected status
app.get("/api/health", (req, res) => {
  res.json({
    status: "healthy",
    hasGeminiKey: !!process.env.GEMINI_API_KEY,
  });
});

// ==========================================
// VITE OR STATIC SERVING MIDDLEWARE
// ==========================================

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Google Eco Server] Listening on http://localhost:${PORT}`);
  });
}

startServer();
