/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { describe, it, expect } from "vitest";
import { calculateCarbonEmissions } from "../utils/carbonCalculator";

describe("calculateCarbonEmissions", () => {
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
  });
});
