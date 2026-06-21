/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from "react";
import { MessageSquare, Send, X, ShieldAlert, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface ChatMessage {
  role: "user" | "stridey";
  text: string;
}

export default function ChatbotAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "stridey",
      text: "Hi there! I'm your Google Eco Assistant, a virtual green-living ally and mentor. Ask me anything about offsetting travel miles, beef vs veggie impacts, or how trees absorb carbon! 🌱"
    }
  ]);
  const [inputText, setInputText] = useState("");
  const [thinking, setThinking] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToEnd = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToEnd();
  }, [messages, thinking]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const userMessage = inputText.trim();
    setInputText("");
    setMessages((prev) => [...prev, { role: "user", text: userMessage }]);
    setThinking(true);

    try {
      // Map history
      const history = messages.map((m) => ({
        role: m.role === "user" ? "user" : "model",
        text: m.text
      }));

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMessage, history: history })
      });

      if (!response.ok) {
        throw new Error("Unable to establish chat. Falling back to mentor simulation.");
      }

      const result = await response.json();
      setMessages((prev) => [...prev, { role: "stridey", text: result.text || "I'm right here!" }]);
    } catch (err: any) {
      console.warn("Express server chatbot API failed, fallback to simulator:", err);
      
      // Supportive fallback response
      setTimeout(() => {
        let fallback = "Driving a medium gasoline transport produces roughly 0.40 kg CO₂ equivalents per mile. Biking or taking zero-waste transit reduces this exhaust to 0 kg! This is an amazing step to offset.";
        if (userMessage.toLowerCase().includes("tree")) {
          fallback = "Coast Live Oaks are California natives. They are excellent offset filters because they absorb an estimated 25 kg CO₂ annually, support wild bird nesting, and survive heat waves!";
        } else if (userMessage.toLowerCase().includes("hamburger") || userMessage.toLowerCase().includes("beef") || userMessage.toLowerCase().includes("meat")) {
          fallback = "Beef production is highly carbon intensive due to cattle rearing, releasing around 7.2kg CO₂ per single portion. Opting for soy-based protein blocks or veggie pastas slashes this footprint by over 90%!";
        }

        setMessages((prev) => [...prev, { role: "stridey", text: fallback }]);
        setThinking(false);
      }, 1200);
      return;
    } finally {
      setThinking(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 30 }}
            transition={{ type: "spring", damping: 25, stiffness: 350 }}
            className="bg-white border border-[#e8e8e4] shadow-2xl rounded-2xl w-[320px] sm:w-[360px] h-[450px] flex flex-col justify-between overflow-hidden mb-4"
          >
            {/* Header */}
            <div className="bg-[#2d5016] text-[#fafaf8] p-4 flex justify-between items-center relative overflow-hidden">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 bg-emerald-400 rounded-full animate-ping" />
                <div>
                  <h3 className="font-sans font-bold text-sm tracking-tight text-white flex items-center gap-1">
                    Google Eco AI Companion <Sparkles className="w-3.5 h-3.5 text-[#a8d5ba]" />
                  </h3>
                  <span className="text-[10px] text-[#a8d5ba] font-mono uppercase font-semibold">Gemini Assistant</span>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-white bg-white/10 hover:bg-white/20 p-1 rounded-full text-xs"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Chat message space */}
            <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-[#fafaf8]">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div className={`p-3 rounded-2xl text-xs max-w-[85%] leading-relaxed ${
                    msg.role === "user"
                      ? "bg-[#2d5016] text-white rounded-br-none"
                      : "bg-white border border-[#e8e8e4] text-gray-700 rounded-bl-none shadow-xs"
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}

              {thinking && (
                <div className="flex justify-start">
                  <div className="bg-white border border-gray-100 p-3 rounded-2xl text-xs rounded-bl-none text-gray-400 animate-pulse flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-emerald-600 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="w-1.5 h-1.5 bg-emerald-600 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="w-1.5 h-1.5 bg-emerald-600 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Bottom Form input wrapper */}
            <form onSubmit={handleSend} className="p-3 bg-white border-t border-gray-100 flex gap-2">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Ask Google Eco Assistant..."
                className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-[#2d5016]"
              />
              <button
                type="submit"
                disabled={!inputText.trim()}
                id="btn-chatbot-send"
                className={`p-2 rounded-xl text-white transition-all shadow-sm ${
                  inputText.trim() ? "bg-[#2d5016] hover:bg-emerald-700 cursor-pointer" : "bg-gray-100 text-gray-400 cursor-default"
                }`}
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating launcher speech bubble button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        type="button"
        id="btn-google-eco-bubble"
        className="w-14 h-14 bg-[#2d5016] hover:bg-[#39631f] cursor-pointer text-white rounded-full flex items-center justify-center shadow-xl active:scale-95 transition-all outline-none border-2 border-emerald-500/20"
        title="Chat with Google Eco AI"
      >
        <MessageSquare className="w-6 h-6 animate-pulse" />
      </button>
    </div>
  );
}
