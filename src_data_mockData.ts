/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  EmissionItem, 
  ActionRecommendation, 
  VerifiedTree, 
  Badge, 
  Challenge, 
  RewardItem, 
  FriendActivity, 
  UserProfile 
} from "../types";

export const initialUserProfile: UserProfile = {
  name: "Niranjan Ravi",
  email: "niranjanravi158@gmail.com",
  baselineComplete: true,
  baselineScore: 6.2, // tons CO2/year baseline
  biggestSource: "transport",
  currentPoints: 240,
  location: "San Francisco, CA"
};

export const initialEmissions: EmissionItem[] = [
  {
    id: "e1",
    category: "energy",
    amountKg: 152.4,
    costSaved: 10,
    details: "PG&E Electric Utility Bill (400 kWh)",
    date: "2026-06-01",
    source: "email",
    vendor: "PG&E"
  },
  {
    id: "e2",
    category: "transport",
    amountKg: 420.0,
    costSaved: 150,
    details: "Flight booking: SFO to LAX economy class",
    date: "2026-06-03",
    source: "email",
    vendor: "United Airlines"
  },
  {
    id: "e3",
    category: "food",
    amountKg: 7.2,
    costSaved: 0,
    details: "Beef Cheeseburger & Fries Dinner",
    date: "2026-06-05",
    source: "manual"
  },
  {
    id: "e4",
    category: "transport",
    amountKg: 12.0,
    costSaved: 5,
    details: "Uber Ride (30 miles, Medium SUV)",
    date: "2026-06-08",
    source: "email",
    vendor: "Uber"
  },
  {
    id: "e5",
    category: "consumption",
    amountKg: 15.0,
    costSaved: 20,
    details: "Amazon Fashion: Cotton Slim Denim Jeans",
    date: "2026-06-10",
    source: "email",
    vendor: "Amazon"
  },
  {
    id: "e6",
    category: "food",
    amountKg: 0.4,
    costSaved: 4,
    details: "Logging vegan quinoa poke bowl salad",
    date: "2026-06-12",
    source: "manual"
  },
  {
    id: "e7",
    category: "energy",
    amountKg: 28.5,
    costSaved: 8,
    details: "Smart Meter: Gas consumption heater pulse",
    date: "2026-06-13",
    source: "smart-meter"
  }
];

export const initialRecommendations: ActionRecommendation[] = [
  {
    id: "r1",
    category: "transport",
    name: "Bike to work 2 days/week",
    impactKg: 800,
    effort: "low",
    coBenefits: [
      "Save $200/year on gasoline fuel",
      "Gain 2.5 hours of low-impact physical cardio",
      "Better mood & clarity, escape city center traffic bottlenecks"
    ],
    timeToImplement: "This week",
    quickStart: "Locate a safe local neighborhood bike lane path map",
    completed: false
  },
  {
    id: "r2",
    category: "food",
    name: "Introduce meatless Monday habits",
    impactKg: 450,
    effort: "low",
    coBenefits: [
      "Save up to $15 per restaurant checkout",
      "Lower cardiovascular pressure and body fat scales",
      "Discover organic food textures and plant protein selections"
    ],
    timeToImplement: "By tomorrow",
    quickStart: "Cook a hearty lentil bolognese or plant burger",
    completed: false
  },
  {
    id: "r3",
    category: "energy",
    name: "Adjust home smart thermostat settings",
    impactKg: 350,
    effort: "low",
    coBenefits: [
      "Recoup ~10% on monthly electric bill meters",
      "Reduces electrical grid load during high peaks",
      "Promotes better indoor air circulation"
    ],
    timeToImplement: "Today (Takes 2 minutes)",
    quickStart: "Lower thermostat by 2°F during winter nights or up in summer",
    completed: true
  },
  {
    id: "r4",
    category: "energy",
    name: "Change 5 outdated general lights to LEDs",
    impactKg: 150,
    effort: "low",
    coBenefits: [
      "LEDs last 25x longer than standard bulbs",
      "Saves up to $80/year on utility power limits"
    ],
    timeToImplement: "This weekend",
    quickStart: "Take note of standard socket types active in your rooms",
    completed: false
  },
  {
    id: "r5",
    category: "consumption",
    name: "Commit to second-hand goods or repairing",
    impactKg: 220,
    effort: "medium",
    coBenefits: [
      "Saves up to 60% compared to new wholesale tags",
      "Keeps electronics and items out of incinerators",
      "Gives authentic vintage character to living styles"
    ],
    timeToImplement: "Next purchase",
    quickStart: "Locate local thrift stores or repair cafes in your vicinity",
    completed: false
  }
];

export const initialVerifiedTrees: VerifiedTree[] = [
  {
    id: "t1",
    species: "Coast Live Oak",
    photoUrl: "https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?auto=format&fit=crop&q=80&w=400",
    co2OffsetKgPrYr: 25,
    heightMeters: 1.2,
    location: { lat: 37.7749, lng: -122.4194 },
    plantedDate: "2026-05-10",
    verificationDetails: "Successfully verified Coast Live Oak sapling! This species is native to California, offering excellent local biodiversity and fire-resistant foliage."
  },
  {
    id: "t2",
    species: "Sugar Maple",
    photoUrl: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&q=80&w=400",
    co2OffsetKgPrYr: 28,
    heightMeters: 0.9,
    location: { lat: 37.7858, lng: -122.4008 },
    plantedDate: "2026-05-24",
    verificationDetails: "Verified Sugar Maple sapling. Sugar maples have gorgeous seasonal colors and provide standard sugars. Future carbon accumulation is highly active."
  }
];

export const initialBadges: Badge[] = [
  {
    id: "b1",
    name: "Carbon Cutter",
    description: "Successfully reduce or log lifestyle carbon offset of total 500 kg CO2 equivalents.",
    category: "carbon",
    iconName: "Scissors",
    progress: 350,
    target: 500,
    unlocked: false
  },
  {
    id: "b2",
    name: "Climate Champion",
    description: "Successfully track 1,000 kg CO2 reduction milestones.",
    category: "carbon",
    iconName: "ShieldAlert",
    progress: 350,
    target: 1000,
    unlocked: false
  },
  {
    id: "b3",
    name: "Seedling Starter",
    description: "Plant and verify your very first tree under Google Eco certification.",
    category: "trees",
    iconName: "Sprout",
    progress: 2,
    target: 1,
    unlocked: true,
    unlockedDate: "2026-05-10"
  },
  {
    id: "b4",
    name: "Forest Creator",
    description: "Verify planting of 25 trees inside the Google Eco portal.",
    category: "trees",
    iconName: "Trees",
    progress: 2,
    target: 25,
    unlocked: false
  },
  {
    id: "b5",
    name: "Week Warrior",
    description: "Log at least 7 days consecutively to establish deep eco awareness habits.",
    category: "consistency",
    iconName: "CalendarDays",
    progress: 5,
    target: 7,
    unlocked: false
  },
  {
    id: "b6",
    name: "Veggie Lover",
    description: "Log 30 organic plant-based vegetarian or vegan diary meals.",
    category: "actions",
    iconName: "Salad",
    progress: 30,
    target: 30,
    unlocked: true,
    unlockedDate: "2026-06-12"
  },
  {
    id: "b7",
    name: "Commute Converter",
    description: "Avoid personal vehicle exhaust for 50 combined public transit or biking commutes.",
    category: "actions",
    iconName: "Bike",
    progress: 18,
    target: 50,
    unlocked: false
  }
];

export const initialChallenges: Challenge[] = [
  {
    id: "c1",
    title: "Meatless May Habit",
    description: "Enjoy vegetarian dishes for at least 20 logged meals this cycle to curb cattle farming impacts.",
    category: "food",
    duration: "May 1 - May 31",
    points: 150,
    participants: 1342,
    userProgress: 20,
    target: 20,
    completed: true,
    teamLeagues: [
      { name: "My Family", score: 18 },
      { name: "Green SF Friends", score: 20 },
      { name: "City Center Office Team", score: 14 }
    ]
  },
  {
    id: "c2",
    title: "Eco Commuting in June",
    description: "Log at least 15 transit commuting sessions (Bicycle, Bus, Train, or Carpool) instead of solo gas driving.",
    category: "transport",
    duration: "June 1 - June 30",
    points: 200,
    participants: 849,
    userProgress: 8,
    target: 15,
    completed: false,
    teamLeagues: [
      { name: "Green SF Friends", score: 11 },
      { name: "My Family", score: 6 },
      { name: "City Center Office Team", score: 14 }
    ]
  },
  {
    id: "c3",
    title: "Thermostat Master Switch",
    description: "Reduce home electric heater/AC peak grid draw for 10 days by locking optimal eco thresholds.",
    category: "energy",
    duration: "June 10 - June 20",
    points: 100,
    participants: 2190,
    userProgress: 4,
    target: 10,
    completed: false
  }
];

export const initialRewards: RewardItem[] = [
  {
    id: "rew1",
    title: "Google Eco Premium Insulated bottle",
    pointsCost: 100,
    description: "Double-walled vacuum sealed stainless flask decorated with sustainable organic ink. Eliminates plastic waste.",
    category: "product",
    redeemed: false
  },
  {
    id: "rew2",
    title: "Hemp Canvas Shopping Bag",
    pointsCost: 75,
    description: "Durable shopping sack woven with 100% natural organic strong hemp strands. Lifetime replacement.",
    category: "product",
    redeemed: false
  },
  {
    id: "rew3",
    title: "Verify & Fund 100kg Carbon Credit Offset",
    pointsCost: 150,
    description: "Retire 100 kg of high-integrity CO2 credits certified under Gold Standard Gold-Mine methane catch grids.",
    category: "offset",
    redeemed: false
  },
  {
    id: "rew4",
    title: "Plant a native tree through ReforestNation",
    pointsCost: 120,
    description: "Google Eco donates a native sapling to vital coastal mangrove networks in Central America on your behalf.",
    category: "donation",
    redeemed: false
  },
  {
    id: "rew5",
    title: "20% Discount Code for Allbirds Eco Footwear",
    pointsCost: 50,
    description: "Enjoy special reward codes printed for sustainably grown sugarcane footwear lines.",
    category: "discount",
    redeemed: false
  }
];

export const initialFriendsActivities: FriendActivity[] = [
  {
    id: "f1",
    name: "Aisha Taylor",
    actionName: "Biked 8 miles to municipal center",
    co2Saved: 3.2,
    timeAgo: "2 hours ago",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150"
  },
  {
    id: "f2",
    name: "David Chen",
    actionName: "Verified custom Coast Live Oak tree",
    co2Saved: 25.0,
    timeAgo: "4 hours ago",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150"
  },
  {
    id: "f3",
    name: "Elena Rostova",
    actionName: "Prepared zero-waste fully Vegan Meal",
    co2Saved: 2.8,
    timeAgo: "Yesterday",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150"
  }
];

export interface ProductCatalogItem {
  barcode: string;
  name: string;
  co2Kg: number;
  rating: number; // 1-5 leaf rating
  category: string;
  description: string;
  alternativeName: string;
  alternativeCO2: number;
  alternativeSavings: number;
}

export const productBarcodeCatalog: ProductCatalogItem[] = [
  {
    barcode: "085002012019",
    name: "Classic Organic Coffee Beans (1 lb)",
    co2Kg: 1.8,
    rating: 4,
    category: "Beverage",
    description: "Farmed under canopy shade protection, avoiding clear-cutting. Shipped using bio-fuel containers.",
    alternativeName: "Certified Bird-Friendly Forest Coffee Bean",
    alternativeCO2: 0.9,
    alternativeSavings: 0.9
  },
  {
    barcode: "4901301002344",
    name: "Wholesale Non-Local White Cotton T-Shirt",
    co2Kg: 8.5,
    rating: 2,
    category: "Clothing",
    description: "Extravagant water foot-print and chemical dyes used. Heavy shipping transit emissions.",
    alternativeName: "Google Eco Reusable Recycled Hemp T-Shirt",
    alternativeCO2: 2.1,
    alternativeSavings: 6.4
  },
  {
    barcode: "011110038312",
    name: "Choice USDA Prime Rib-Eye Beef Burger Patties",
    co2Kg: 14.2,
    rating: 1,
    category: "Food",
    description: "High impact raising feed cattle with extreme methane gas release ratios.",
    alternativeName: "Soy & Beetroot Plant-Based Eco-Patty",
    alternativeCO2: 0.8,
    alternativeSavings: 13.4
  },
  {
    barcode: "070584102602",
    name: "Single-Use Plastic Spring Water Bottle (12-pack)",
    co2Kg: 3.4,
    rating: 1,
    category: "Beverage",
    description: "Plastics refined from crude oil, manufactured with high boiler exhaust rates.",
    alternativeName: "Stainless Insulation Flask refilled from Tap",
    alternativeCO2: 0.05,
    alternativeSavings: 3.35
  },
  {
    barcode: "071160081230",
    name: "Local Backyard Organic Strawberry Basket",
    co2Kg: 0.3,
    rating: 5,
    category: "Food",
    description: "Zero air shipping; hand picked, organic manure fertilizing, packed in compostable paper baskets.",
    alternativeName: "Stay local, product is already top tier!",
    alternativeCO2: 0.3,
    alternativeSavings: 0.0
  }
];
