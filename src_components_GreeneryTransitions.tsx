/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

// Individual falling leaf helper
interface SingleLeaf {
  id: number;
  x: number; // percentage width
  delay: number; // delay in seconds
  duration: number; // duration in seconds
  size: number; // pixels
  rotateStart: number;
  rotateEnd: number;
  isAmber?: boolean;
}

export function LeafFallEffect({ active, triggerReset }: { active: boolean; triggerReset?: any }) {
  const [leaves, setLeaves] = useState<SingleLeaf[]>([]);

  useEffect(() => {
    if (active) {
      // Generate 15 organic leaf parameters
      const tempLeaves: SingleLeaf[] = Array.from({ length: 15 }).map((_, index) => ({
        id: Date.now() + index,
        x: Math.random() * 100, // 0 - 100%
        delay: Math.random() * 0.5,
        duration: 1.0 + Math.random() * 1.5, // 1 to 2.5s
        size: 15 + Math.random() * 25, // 15 to 40px
        rotateStart: Math.random() * 360,
        rotateEnd: Math.random() * 360 + 360,
        isAmber: Math.random() > 0.85 // small chance of earth brown leaf
      }));
      setLeaves(tempLeaves);

      // Clean up after the longest leaf completes
      const timer = setTimeout(() => {
        setLeaves([]);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [active, triggerReset]);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-50">
      <AnimatePresence>
        {leaves.map((leaf) => (
          <motion.svg
            key={leaf.id}
            initial={{ y: -50, x: `${leaf.x}%`, opacity: 0, rotate: leaf.rotateStart }}
            animate={{
              y: "110vh",
              x: `${leaf.x + (Math.sin(leaf.id) * 15)}%`, // gentle sway
              opacity: [0, 1, 1, 0],
              rotate: leaf.rotateEnd
            }}
            exit={{ opacity: 0 }}
            transition={{
              duration: leaf.duration,
              delay: leaf.delay,
              ease: "easeInOut"
            }}
            style={{ width: leaf.size, height: leaf.size }}
            className={`absolute ${leaf.isAmber ? "text-[#d4a574]" : "text-[#4a7c2f]"} opacity-75`}
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            {/* Elegant organic leaf path */}
            <path d="M17 8C17 11.31 14.31 14 11 14C11 14 11 15 11 16C11 18.21 12.79 20 15 20C17.21 20 19 18.21 19 16C19 12.13 17 8 17 8Z" />
            <path d="M2.5 19C4.5 19 11 12 11 12C11 12 12.5 5.5 12.5 3C12.5 3 6 4.5 4 11.5C3.33 13.83 2.5 16.5 2.5 19Z" fillOpacity="0.85" />
          </motion.svg>
        ))}
      </AnimatePresence>
    </div>
  );
}

export function VineGrowthEffect({ active }: { active: boolean }) {
  return (
    <AnimatePresence>
      {active && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="absolute inset-0 pointer-events-none z-40 overflow-hidden flex items-end justify-start"
        >
          {/* Bottom left vine growing up */}
          <svg className="w-64 h-64 text-[#2d5016] opacity-30 absolute bottom-0 left-0" viewBox="0 0 200 200" fill="none">
            <motion.path
              d="M 0,200 C 50,150 100,160 120,100 C 130,70 110,40 200,0"
              stroke="currentColor"
              strokeWidth="4"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.2, ease: "easeInOut" }}
            />
            {/* Small leaves branching out */}
            <motion.path
              d="M 50,165 Q 55,145 70,150"
              stroke="currentColor"
              strokeWidth="2"
              fill="currentColor"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.4, duration: 0.5 }}
            />
            <motion.path
              d="M 120,100 Q 140,95 135,80"
              stroke="currentColor"
              strokeWidth="2"
              fill="currentColor"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.8, duration: 0.5 }}
            />
          </svg>
          {/* Top right vine growing down */}
          <svg className="w-64 h-64 text-[#2d5016] opacity-30 absolute top-0 right-0 rotate-180" viewBox="0 0 200 200" fill="none">
            <motion.path
              d="M 0,200 C 50,150 100,160 120,100 C 130,70 110,40 200,0"
              stroke="currentColor"
              strokeWidth="4"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.2, ease: "easeInOut" }}
            />
          </svg>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function WaterRippleEffect({ trigger, x = 50, y = 50 }: { trigger: boolean; x?: number; y?: number }) {
  const [ripples, setRipples] = useState<{ id: number }[]>([]);

  useEffect(() => {
    if (trigger) {
      const id = Date.now();
      setRipples((prev) => [...prev, { id }]);
      setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
      }, 1000);
    }
  }, [trigger]);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-40">
      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          className="absolute border-2 border-[#a8d5ba]/50 rounded-full animate-ping opacity-75"
          style={{
            left: `${x}%`,
            top: `${y}%`,
            transform: "translate(-50%, -50%)",
            width: "150px",
            height: "150px",
            animationDuration: "1s"
          }}
        />
      ))}
    </div>
  );
}

export function GrowLoader({ message = "Planting seeds of wisdom..." }: { message?: string }) {
  return (
    <div className="flex flex-col items-center justify-center p-8 text-center">
      <div className="relative w-24 h-24 mb-4">
        {/* Animated growing plant */}
        <svg className="w-full h-full text-[#4a7c2f]" viewBox="0 0 100 100" fill="none">
          {/* Pot */}
          <path d="M 35,80 L 65,80 L 70,60 L 30,60 Z" fill="#d4a574" />
          {/* Soil */}
          <path d="M 31,61 L 69,61 L 67,58 L 33,58 Z" fill="#8d5f30" />
          {/* Stem */}
          <motion.path
            d="M 50,58 C 48,40 52,25 50,20"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          />
          {/* Leaf Left */}
          <motion.path
            d="M 49,38 C 45,35 35,32 37,28 C 39,24 46,28 49,34"
            fill="currentColor"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
            initial={{ scale: 0 }}
            animate={{ scale: [0, 0, 1, 1, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          />
          {/* Leaf Right */}
          <motion.path
            d="M 51,32 C 55,29 65,26 63,22 C 61,18 54,22 51,28"
            fill="currentColor"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
            initial={{ scale: 0 }}
            animate={{ scale: [0, 0, 1, 1, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          />
        </svg>
      </div>
      <p className="font-sans font-medium text-sm text-[#2d5016] animate-pulse">{message}</p>
    </div>
  );
}

export function SuccessSparkleEffect({ trigger }: { trigger: any }) {
  const [particles, setParticles] = useState<{ id: number; left: number; top: number; delay: number }[]>([]);

  useEffect(() => {
    if (trigger) {
      const parts = Array.from({ length: 12 }).map((_, i) => ({
        id: Date.now() + i,
        left: 20 + Math.random() * 60, // 20-80%
        top: 20 + Math.random() * 60, // 20-80%
        delay: Math.random() * 0.3
      }));
      setParticles(parts);
      setTimeout(() => {
        setParticles([]);
      }, 1500);
    }
  }, [trigger]);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-50">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          initial={{ scale: 0, opacity: 1, rotate: 0 }}
          animate={{ scale: [0, 1.5, 0], opacity: [1, 0], rotate: 180 }}
          transition={{ duration: 0.8, delay: p.delay, ease: "easeOut" }}
          style={{ left: `${p.left}%`, top: `${p.top}%` }}
          className="absolute text-yellow-400 font-bold select-none text-lg pointer-events-none"
        >
          ✦
        </motion.div>
      ))}
    </div>
  );
}
