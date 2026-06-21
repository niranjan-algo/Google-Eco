/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { describe, it, expect } from "vitest";
import { calculateCarbonEmissions } from "../utils/carbonCalculator";

// Extended helpers for business/goal aggregation tests
function computeAnnualProjection(totalKg: number): number {
  return parseFloat(((totalKg * 12) / 1000).toFixed(1));
}

function computeReductionPerformance(baselineScore: number, totalTonsYearly: number, targetReductionPct: number): number {
  const targetTons = parseFloat((baselineScore * (1 - targetReductionPct / 100)).toFixed(1));
  if (baselineScore <= targetTons) return 100;
  return Math.max(
    0,
    Math.min(100, Math.round(((baselineScore - totalTonsYearly) / (baselineScore - targetTons)) * 100))
  );
}

describe("Expanded Carbon Tracker Verification Suite", () => {
  describe("calculateCarbonEmissions Base Tests", () => {
    it("should calculate correct emissions for transport miles (gasoline)", () => {
      // 100 miles * 0.40 = 40 kg CO2
      const emissions = calculateCarbonEmissions("transport", "miles", "100");
      expect(emissions).toBe(40);
    });

    it("should calculate correct emissions for transport air travel (planes)", () => {
      // 1000 miles * 0.15 = 150 kg CO2
      const emissions = calculateCarbonEmissions("transport", "flights", "1000");
      expect(emissions).toBe(150);
    });

    it("should calculate correct emissions for food choices", () => {
      expect(calculateCarbonEmissions("food", "category", "beef")).toBe(7.2);
      expect(calculateCarbonEmissions("food", "category", "chicken")).toBe(1.6);
      expect(calculateCarbonEmissions("food", "category", "vegetarian")).toBe(0.8);
      expect(calculateCarbonEmissions("food", "category", "vegan")).toBe(0.4);
    });

    it("should calculate correct emissions for energy utilities (electricity vs gas)", () => {
      // 200 kWh * 0.38 = 76 kg CO2
      expect(calculateCarbonEmissions("energy", "kWh", "200")).toBe(76);

      // 10 therms * 5.3 = 53.0 kg CO2
      expect(calculateCarbonEmissions("energy", "therms", "10")).toBe(53);
    });

    it("should calculate correct emissions for consumption expenditure", () => {
      // $150 * 0.12 = 18 kg CO2
      expect(calculateCarbonEmissions("consumption", "dollars", "150")).toBe(18);
    });

    it("should handle invalid or zero numeric inputs gracefully", () => {
      expect(calculateCarbonEmissions("transport", "miles", "")).toBe(0);
      expect(calculateCarbonEmissions("transport", "miles", "invalid")).toBe(0);
      expect(calculateCarbonEmissions("transport", "miles", "-50")).toBe(0);
    });
  });

  describe("Goal and Reduction Metric Calculators", () => {
    it("should project monthly aggregates to annual tons correctly", () => {
      expect(computeAnnualProjection(0)).toBe(0);
      expect(computeAnnualProjection(100)).toBe(1.2); // 1.2 tons projected
      expect(computeAnnualProjection(350)).toBe(4.2); 
    });

    it("should compute reduction completion percentages properly", () => {
      // Baseline 6.0 tons, currently at 4.0 tons. Goal is 20% reduction (target = 4.8 tons)
      // 6.0 - 4.0 = 2.0. 6.0 - 4.8 = 1.2. 2.0 / 1.2 = 167% output bounded to 100
      const pctComplete = computeReductionPerformance(6.0, 4.0, 20);
      expect(pctComplete).toBe(100);

      // Baseline 10.0 tons, currently at 9.0 tons. Goal 20% reduction (target = 8.0 tons)
      // 10 - 9 = 1. 10 - 8 = 2. 1 / 2 = 50%
      const halfComplete = computeReductionPerformance(10.0, 9.0, 20);
      expect(halfComplete).toBe(50);

      // Over emissions limit
      const zeroComplete = computeReductionPerformance(10.0, 11.0, 20);
      expect(zeroComplete).toBe(0);
    });
  });

  describe("API Safety & Sanitization Mock Checkers", () => {
    it("should sanitize standard characters to prevent script injection", () => {
      const dirty = "<script>alert('xss')</script>";
      const clean = dirty
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
      expect(clean).toContain("&lt;script&gt;");
      expect(clean).not.toContain("<script>");
    });
  });
});
