/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sprout, Check, ArrowRight, UserCheck, ShieldAlert, Sparkles, Zap, Plane, Utensils, ShoppingBag } from "lucide-react";

interface OnboardingCarouselProps {
  onCompleteOnboarding: (baselineScore: number, biggestSource: "transport" | "food" | "energy" | "consumption") => void;
}

export default function OnboardingCarousel({ onCompleteOnboarding }: OnboardingCarouselProps) {
  const [step, setStep] = useState(0);

  // Users selections
  const [commute, setCommute] = useState("");
  const [flights, setFlights] = useState("");
  const [diet, setDiet] = useState("");
  const [power, setPower] = useState("");
  const [shopping, setShopping] = useState("");

  const handleNext = () => {
    if (step < 5) {
      setStep(step + 1);
    } else {
      // Calculate final estimated tons CO2/year baseline based on responses
      let baseline = 3.5; // low default

      let biggest: "transport" | "food" | "energy" | "consumption" = "transport";
      let transportScore = 0;
      let foodScore = 0;
      let energyScore = 0;
      let consumptionScore = 0;

      // Commute calculation
      if (commute === "gas") { transportScore += 3.2; baseline += 3.2; }
      else if (commute === "transit") { transportScore += 0.8; baseline += 0.8; }
      else if (commute === "ev") { transportScore += 1.2; baseline += 1.2; }

      // Flights
      if (flights === "heavy") { transportScore += 2.8; baseline += 2.8; }
      else if (flights === "medium") { transportScore += 1.2; baseline += 1.2; }

      // Diet
      if (diet === "beef") { foodScore += 2.4; baseline += 2.4; }
      else if (diet === "omnivore") { foodScore += 1.2; baseline += 1.2; }
      else if (diet === "veg") { foodScore += 0.5; baseline += 0.5; }

      // Power
      if (power === "high") { energyScore += 2.2; baseline += 2.2; }
      else if (power === "medium") { energyScore += 1.0; baseline += 1.0; }

      // Shopping
      if (shopping === "heavy") { consumptionScore += 1.5; baseline += 1.5; }
      else if (shopping === "medium") { consumptionScore += 0.7; baseline += 0.7; }

      // Determine biggest source
      const scores = { transport: transportScore, food: foodScore, energy: energyScore, consumption: consumptionScore };
      const sortedKeys = (Object.keys(scores) as Array<"transport" | "food" | "energy" | "consumption">).sort(
        (a, b) => scores[b] - scores[a]
      );
      biggest = sortedKeys[0];

      onCompleteOnboarding(parseFloat(baseline.toFixed(1)), biggest);
    }
  };

  return (
    <div className="min-h-screen bg-[#fafaf8] flex flex-col justify-center items-center p-4">
      <div className="w-full max-w-lg bg-white border border-[#e8e8e4] rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden space-y-6">
        
        {/* Dynamic growing plant background indicator */}
        <div className="absolute right-4 top-4 text-[#2d5016]/10 pointer-events-none transition-all">
          <svg width="100" height="120" viewBox="0 0 100 120" fill="currentColor">
            {/* Height scales dynamically as steps index grows */}
            <rect x="47" y="100" width="6" height="20" fill="#8d5f30" />
            <motion.path
              d="M 50,100 C 45,80 55,60 50,40"
              stroke="currentColor"
              strokeWidth="4"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: (step + 1) / 6 }}
              transition={{ duration: 0.5 }}
            />
            {step >= 1 && <path d="M49,70 Q25,60 35,50 Q45,55 49,65" />}
            {step >= 3 && <path d="M51,55 Q75,45 65,35 Q55,40 51,50" />}
          </svg>
        </div>

        {/* Step indicator header */}
        <div className="flex items-center justify-between">
          <span className="text-xs uppercase font-mono text-[#4a7c2f] font-bold">Google Eco Welcome Guide</span>
          <span className="text-xs text-gray-400 font-mono">Step {step + 1} of 6</span>
        </div>

        <div className="pt-2">
          {step === 0 && (
            <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-150">
              <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-800 mb-2">
                <Sprout className="w-6 h-6 animate-pulse" />
              </div>
              <h2 className="text-2xl font-black text-gray-800 tracking-tight leading-none">
                Begin Your Green Journey 🌱
              </h2>
              <p className="text-sm text-gray-500 leading-relaxed">
                Welcome to Google Eco! We make carbon footprint reductions positive, money-saving, and community-driven rather than restrictive.
              </p>
              <p className="text-xs text-[#2d5016] bg-[#2d5016]/5 p-3 rounded-xl border border-[#2d5016]/10">
                Let's calculate your baseline annual footprint in 5 simple questions. Seedlings will grow taller on the side as you complete answers!
              </p>
              <button
                onClick={handleNext}
                className="w-full mt-2 bg-[#2d5016] hover:bg-[#325b19] cursor-pointer text-[#fafaf8] font-bold py-3.5 rounded-xl text-sm transition-all shadow active:scale-95 flex items-center justify-center gap-1.5"
              >
                Let's Baseline <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {step === 1 && (
            <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-150">
              <h3 className="text-lg font-bold text-gray-800 flex items-center gap-1.5">
                <Zap className="w-5 h-5 text-yellow-500" /> 1. How do you commute?
              </h3>
              <p className="text-xs text-gray-400">Select your chief mode of daily local travel:</p>
              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => setCommute("gas")}
                  className={`w-full text-left p-3.5 rounded-xl border text-sm transition-all ${commute === "gas" ? "border-[#2d5016] bg-[#2d5016]/5 text-gray-800 font-semibold" : "border-gray-100 bg-white text-gray-600 hover:border-gray-200"}`}
                >
                  🚗 Gasoline/Petrol Combustion Car driving
                </button>
                <button
                  type="button"
                  onClick={() => setCommute("ev")}
                  className={`w-full text-left p-3.5 rounded-xl border text-sm transition-all ${commute === "ev" ? "border-[#2d5016] bg-[#2d5016]/5 text-gray-800 font-semibold" : "border-gray-100 bg-white text-gray-600 hover:border-gray-200"}`}
                >
                  ⚡ Hydrogen / Battery Electric Car driving
                </button>
                <button
                  type="button"
                  onClick={() => setCommute("transit")}
                  className={`w-full text-left p-3.5 rounded-xl border text-sm transition-all ${commute === "transit" ? "border-[#2d5016] bg-[#2d5016]/5 text-gray-800 font-semibold" : "border-gray-100 bg-white text-gray-600 hover:border-gray-200"}`}
                >
                  🚌 Public Transit (Train, Bus, or Underground)
                </button>
                <button
                  type="button"
                  onClick={() => setCommute("bike")}
                  className={`w-full text-left p-3.5 rounded-xl border text-sm transition-all ${commute === "bike" ? "border-[#2d5016] bg-[#2d5016]/5 text-gray-800 font-semibold" : "border-gray-100 bg-white text-gray-600 hover:border-gray-200"}`}
                >
                  🚴 Biking, Walking, or Eco Scooter (0 carbon footprint!)
                </button>
              </div>
              <button
                onClick={handleNext}
                disabled={!commute}
                className={`w-full font-bold py-3.5 rounded-xl text-sm transition-all shadow flex items-center justify-center gap-1.5 ${commute ? "bg-[#2d5016] text-[#fafaf8] cursor-pointer" : "bg-gray-100 text-gray-400 cursor-not-allowed"}`}
              >
                Next, Question 2 <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-150">
              <h3 className="text-lg font-bold text-gray-800 flex items-center gap-1.5">
                <Plane className="w-5 h-5 text-sky-500" /> 2. Airline Flights Frequency
              </h3>
              <p className="text-xs text-gray-400">Estimate how often you board passenger airlines annually:</p>
              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => setFlights("heavy")}
                  className={`w-full text-left p-3.5 rounded-xl border text-sm transition-all ${flights === "heavy" ? "border-[#2d5016] bg-[#2d5016]/5 text-gray-800 font-semibold" : "border-gray-100 bg-white text-gray-600 hover:border-gray-200"}`}
                >
                  ✈️ Frequently (Several intercontinental trips per season)
                </button>
                <button
                  type="button"
                  onClick={() => setFlights("medium")}
                  className={`w-full text-left p-3.5 rounded-xl border text-sm transition-all ${flights === "medium" ? "border-[#2d5016] bg-[#2d5016]/5 text-gray-800 font-semibold" : "border-gray-100 bg-white text-gray-600 hover:border-gray-200"}`}
                >
                  🛫 Occasionally (1 to 2 mid-distance vacation flights)
                </button>
                <button
                  type="button"
                  onClick={() => setFlights("none")}
                  className={`w-full text-left p-3.5 rounded-xl border text-sm transition-all ${flights === "none" ? "border-[#2d5016] bg-[#2d5016]/5 text-gray-800 font-semibold" : "border-gray-100 bg-white text-gray-600 hover:border-gray-200"}`}
                >
                  🏠 Rarely or never (Skip flights entirely and train/stay local)
                </button>
              </div>
              <button
                onClick={handleNext}
                disabled={!flights}
                className={`w-full font-bold py-3.5 rounded-xl text-sm transition-all shadow flex items-center justify-center gap-1.5 ${flights ? "bg-[#2d5016] text-[#fafaf8] cursor-pointer" : "bg-gray-100 text-gray-400 cursor-not-allowed"}`}
              >
                Next, Question 3 <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-150">
              <h3 className="text-lg font-bold text-gray-800 flex items-center gap-1.5">
                <Utensils className="w-5 h-5 text-rose-500" /> 3. Primary Dietary Preferences
              </h3>
              <p className="text-xs text-gray-400">Diet carries severe emissions variations. Choose your primary group:</p>
              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => setDiet("beef")}
                  className={`w-full text-left p-3.5 rounded-xl border text-sm transition-all ${diet === "beef" ? "border-[#2d5016] bg-[#2d5016]/5 text-gray-800 font-semibold" : "border-gray-100 bg-white text-gray-600 hover:border-gray-200"}`}
                >
                  🥩 Heavy meat-eater (Frequent beef steaks or pork meals)
                </button>
                <button
                  type="button"
                  onClick={() => setDiet("omnivore")}
                  className={`w-full text-left p-3.5 rounded-xl border text-sm transition-all ${diet === "omnivore" ? "border-[#2d5016] bg-[#2d5016]/5 text-gray-800 font-semibold" : "border-gray-100 bg-white text-gray-600 hover:border-gray-200"}`}
                >
                  🍖 Moderate Omnivore (Poultry, chicken, some dairy & grains)
                </button>
                <button
                  type="button"
                  onClick={() => setDiet("veg")}
                  className={`w-full text-left p-3.5 rounded-xl border text-sm transition-all ${diet === "veg" ? "border-[#2d5016] bg-[#2d5016]/5 text-gray-800 font-semibold" : "border-gray-100 bg-white text-gray-600 hover:border-gray-200"}`}
                >
                  🥗 Vegetarian (Eggs & cheeses, avoid flesh entirely)
                </button>
                <button
                  type="button"
                  onClick={() => setDiet("vegan")}
                  className={`w-full text-left p-3.5 rounded-xl border text-sm transition-all ${diet === "vegan" ? "border-[#2d5016] bg-[#2d5016]/5 text-gray-800 font-semibold" : "border-gray-100 bg-white text-gray-600 hover:border-gray-200"}`}
                >
                  🌱 100% Vegan (Plant proteins, zero milk dairy, minimal footprint)
                </button>
              </div>
              <button
                onClick={handleNext}
                disabled={!diet}
                className={`w-full font-bold py-3.5 rounded-xl text-sm transition-all shadow flex items-center justify-center gap-1.5 ${diet ? "bg-[#2d5016] text-[#fafaf8] cursor-pointer" : "bg-gray-100 text-gray-400 cursor-not-allowed"}`}
              >
                Next, Question 4 <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-150">
              <h3 className="text-lg font-bold text-gray-800 flex items-center gap-1.5">
                <Zap className="w-5 h-5 text-emerald-500" /> 4. Household Electricity utilities
              </h3>
              <p className="text-xs text-gray-400">Estimate how heavily grid heat & AC are powered in your residence monthly:</p>
              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => setPower("high")}
                  className={`w-full text-left p-3.5 rounded-xl border text-sm transition-all ${power === "high" ? "border-[#2d5016] bg-[#2d5016]/5 text-gray-800 font-semibold" : "border-gray-100 bg-white text-gray-600 hover:border-gray-200"}`}
                >
                  ⚡ High Power (Large billing sheets, multiple peak grid appliances)
                </button>
                <button
                  type="button"
                  onClick={() => setPower("medium")}
                  className={`w-full text-left p-3.5 rounded-xl border text-sm transition-all ${power === "medium" ? "border-[#2d5016] bg-[#2d5016]/5 text-gray-800 font-semibold" : "border-gray-100 bg-white text-gray-600 hover:border-gray-200"}`}
                >
                  🔥 Medium Power (Typical usage limits, seasonal heating patterns)
                </button>
                <button
                  type="button"
                  onClick={() => setPower("low")}
                  className={`w-full text-left p-3.5 rounded-xl border text-sm transition-all ${power === "low" ? "border-[#2d5016] bg-[#2d5016]/5 text-gray-800 font-semibold" : "border-gray-100 bg-white text-gray-600 hover:border-gray-200"}`}
                >
                  ☀️ Eco Power (Rooftop solar plates active, zero air conditioning waste)
                </button>
              </div>
              <button
                onClick={handleNext}
                disabled={!power}
                className={`w-full font-bold py-3.5 rounded-xl text-sm transition-all shadow flex items-center justify-center gap-1.5 ${power ? "bg-[#2d5016] text-[#fafaf8] cursor-pointer" : "bg-gray-100 text-gray-400 cursor-not-allowed"}`}
              >
                Next, Question 5 <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {step === 5 && (
            <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-150">
              <h3 className="text-lg font-bold text-gray-800 flex items-center gap-1.5">
                <ShoppingBag className="w-5 h-5 text-indigo-500" /> 5. Consumer & Retail Shopping
              </h3>
              <p className="text-xs text-gray-400">Estimate how frequently luxury fashion, gadgets, or fast commodities are unpacked:</p>
              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => setShopping("heavy")}
                  className={`w-full text-left p-3.5 rounded-xl border text-sm transition-all ${shopping === "heavy" ? "border-[#2d5016] bg-[#2d5016]/5 text-gray-800 font-semibold" : "border-gray-100 bg-white text-gray-600 hover:border-gray-200"}`}
                >
                  🛍️ Frequently (Love brand-new wardrobe changes & fast electronics upgrades)
                </button>
                <button
                  type="button"
                  onClick={() => setShopping("medium")}
                  className={`w-full text-left p-3.5 rounded-xl border text-sm transition-all ${shopping === "medium" ? "border-[#2d5016] bg-[#2d5016]/5 text-gray-800 font-semibold" : "border-gray-100 bg-white text-gray-600 hover:border-gray-200"}`}
                >
                  📦 Moderately (Buy new clothes occasionally with some second-hand attempts)
                </button>
                <button
                  type="button"
                  onClick={() => setShopping("low")}
                  className={`w-full text-left p-3.5 rounded-xl border text-sm transition-all ${shopping === "low" ? "border-[#2d5016] bg-[#2d5016]/5 text-gray-800 font-semibold" : "border-gray-100 bg-white text-gray-600 hover:border-gray-200"}`}
                >
                  🏡 Minimally (Thrift stores coffee repairs cafe devotee. Keeps items active!)
                </button>
              </div>
              <button
                onClick={handleNext}
                disabled={!shopping}
                className={`w-full font-bold py-3.5 rounded-xl text-sm transition-all shadow flex items-center justify-center gap-1.5 ${shopping ? "bg-[#2d5016] text-[#fafaf8] cursor-pointer" : "bg-gray-100 text-gray-400 cursor-not-allowed"}`}
              >
                Conclude Assessment & Complete Onboarding <Check className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
