/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CarbonCategory } from "../types";

/**
 * Calculates carbon emissions in kg of CO2 based on category, unit, and user input.
 * 
 * @param category The carbon category (transport, food, energy, consumption)
 * @param unitType The unit mode selected
 * @param valueInput The numeric value or category option inputted
 * @returns Computed emissions in kg, rounded to 1 decimal place
 */
export function calculateCarbonEmissions(
  category: CarbonCategory,
  unitType: string,
  valueInput: string
): number {
  let computedCarbon = 0;
  const factorNum = Math.max(0, parseFloat(valueInput) || 0);

  if (category === "transport") {
    if (unitType === "miles") {
      computedCarbon = factorNum * 0.40; // gasoline car avg
    } else {
      computedCarbon = factorNum * 0.15; // plane passenger mile
    }
  } else if (category === "food") {
    if (valueInput === "beef") {
      computedCarbon = 7.2;
    } else if (valueInput === "chicken") {
      computedCarbon = 1.6;
    } else if (valueInput === "vegetarian") {
      computedCarbon = 0.8;
    } else if (valueInput === "vegan") {
      computedCarbon = 0.4;
    }
  } else if (category === "energy") {
    if (unitType === "kWh") {
      computedCarbon = factorNum * 0.38;
    } else {
      computedCarbon = factorNum * 5.3; // therms gas
    }
  } else if (category === "consumption") {
    computedCarbon = factorNum * 0.12; // average generic retail dollar factor
  }

  return parseFloat(computedCarbon.toFixed(1));
}
