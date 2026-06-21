/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type CarbonCategory = "transport" | "food" | "energy" | "consumption";

export interface EmissionItem {
  id: string;
  category: CarbonCategory;
  amountKg: number;
  costSaved: number; // in USD
  details: string;
  date: string;
  source: "email" | "calendar" | "manual" | "smart-meter" | "api";
  vendor?: string;
  photoUrl?: string; // for verified action photos
  verified?: boolean;
}

export interface ActionRecommendation {
  id: string;
  category: CarbonCategory;
  name: string;
  impactKg: number; // per year
  effort: "low" | "medium" | "high";
  coBenefits: string[];
  timeToImplement: string;
  quickStart: string;
  completed: boolean;
}

export interface VerifiedTree {
  id: string;
  species: string;
  photoUrl: string;
  co2OffsetKgPrYr: number;
  heightMeters: number;
  location: {
    lat: number;
    lng: number;
  };
  plantedDate: string;
  verificationDetails: string;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  category: "carbon" | "trees" | "consistency" | "actions" | "social";
  iconName: string; // Lucide icon identifier
  progress: number;
  target: number;
  unlocked: boolean;
  unlockedDate?: string;
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  category: CarbonCategory | "social";
  duration: string;
  points: number;
  participants: number;
  userProgress: number; // e.g. current vegetarian meals logged
  target: number; // e.g. 20 vegetarian meals
  completed: boolean;
  teamLeagues?: { name: string; score: number }[];
}

export interface RewardItem {
  id: string;
  title: string;
  pointsCost: number;
  description: string;
  category: "product" | "offset" | "donation" | "discount";
  redeemed: boolean;
  code?: string;
}

export interface FriendActivity {
  id: string;
  name: string;
  actionName: string;
  co2Saved: number;
  timeAgo: string;
  avatar: string;
}

export interface UserProfile {
  name: string;
  email: string;
  baselineComplete: boolean;
  baselineScore: number; // tons CO2/year baseline
  biggestSource: CarbonCategory;
  currentPoints: number;
  location: string;
}
