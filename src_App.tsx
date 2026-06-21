/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Sprout,
  LayoutDashboard,
  CalendarDays,
  CheckSquare,
  Trees,
  Award,
  Globe,
  Settings,
  ShoppingCart,
  Menu,
  X
} from "lucide-react";

// Components
import DashboardView from "./components/DashboardView";
import TrackingView from "./components/TrackingView";
import ActionsView from "./components/ActionsView";
import TreeHubView from "./components/TreeHubView";
import GamificationView from "./components/GamificationView";
import CommunityView from "./components/CommunityView";
import SettingsView from "./components/SettingsView";
import ShoppingScanner from "./components/ShoppingScanner";
import OnboardingCarousel from "./components/OnboardingCarousel";
import ChatbotAssistant from "./components/ChatbotAssistant";
import GoogleSignIn from "./components/GoogleSignIn";

// Types
import {
  EmissionItem,
  VerifiedTree,
  RewardItem,
  FriendActivity
} from "./types";

// Mock Data Models
import {
  initialUserProfile,
  initialEmissions,
  initialRecommendations,
  initialVerifiedTrees,
  initialBadges,
  initialChallenges,
  initialRewards,
  initialFriendsActivities,
} from "./data/mockData";

export default function App() {
  // Navigation
  const [activeTab, setActiveTab] = useState<
    "dashboard" | "tracking" | "actions" | "trees" | "rewards" | "community" | "settings" | "shopping"
  >("dashboard");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Login Gate State and Google Chrome Sync
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    const saved = localStorage.getItem("google_eco_logged_in");
    return saved === "true";
  });

  // Global Carbon States
  const [isOnboarded, setIsOnboarded] = useState(() => {
    const saved = localStorage.getItem("ecostride_onboarded");
    return saved === "true";
  });
  
  const [userProfile, setUserProfile] = useState(() => {
    const saved = localStorage.getItem("ecostride_profile");
    return saved ? JSON.parse(saved) : initialUserProfile;
  });

  const [emissions, setEmissions] = useState<EmissionItem[]>(() => {
    const saved = localStorage.getItem("ecostride_emissions");
    return saved ? JSON.parse(saved) : initialEmissions;
  });

  const [verifiedTrees, setVerifiedTrees] = useState<VerifiedTree[]>(() => {
    const saved = localStorage.getItem("ecostride_trees");
    return saved ? JSON.parse(saved) : initialVerifiedTrees;
  });

  const [recommendations, setRecommendations] = useState(() => {
    const saved = localStorage.getItem("ecostride_recommendations");
    return saved ? JSON.parse(saved) : initialRecommendations;
  });

  const [badges, setBadges] = useState(() => {
    const saved = localStorage.getItem("ecostride_badges");
    return saved ? JSON.parse(saved) : initialBadges;
  });

  const [challenges, setChallenges] = useState(() => {
    const saved = localStorage.getItem("ecostride_challenges");
    return saved ? JSON.parse(saved) : initialChallenges;
  });

  const [rewards, setRewards] = useState(() => {
    const saved = localStorage.getItem("ecostride_rewards");
    return saved ? JSON.parse(saved) : initialRewards;
  });

  const [friendActivities, setFriendActivities] = useState<FriendActivity[]>(() => {
    const saved = localStorage.getItem("ecostride_friends");
    return saved ? JSON.parse(saved) : initialFriendsActivities;
  });

  const [userPoints, setUserPoints] = useState(() => {
    const saved = localStorage.getItem("ecostride_points");
    return saved ? parseInt(saved, 10) : 350; // starts with onboarding + extra points
  });

  // Local storage synchronization effects
  useEffect(() => {
    localStorage.setItem("google_eco_logged_in", String(isLoggedIn));
    localStorage.setItem("ecostride_onboarded", String(isOnboarded));
    localStorage.setItem("ecostride_profile", JSON.stringify(userProfile));
    localStorage.setItem("ecostride_emissions", JSON.stringify(emissions));
    localStorage.setItem("ecostride_trees", JSON.stringify(verifiedTrees));
    localStorage.setItem("ecostride_recommendations", JSON.stringify(recommendations));
    localStorage.setItem("ecostride_badges", JSON.stringify(badges));
    localStorage.setItem("ecostride_challenges", JSON.stringify(challenges));
    localStorage.setItem("ecostride_rewards", JSON.stringify(rewards));
    localStorage.setItem("ecostride_friends", JSON.stringify(friendActivities));
    localStorage.setItem("ecostride_points", String(userPoints));
  }, [
    isLoggedIn,
    isOnboarded,
    userProfile,
    emissions,
    verifiedTrees,
    recommendations,
    badges,
    challenges,
    rewards,
    friendActivities,
    userPoints
  ]);

  // Handle Onboarding Baseline Finish
  const handleCompleteOnboarding = (baselineScore: number, biggestSource: "transport" | "food" | "energy" | "consumption") => {
    setUserProfile((prev) => ({
      ...prev,
      baselineTonsPerYear: baselineScore,
      targetTonsPerYear: parseFloat((baselineScore * 0.7).toFixed(1)) // default to 30% reduction target!
    }));
    setIsOnboarded(true);
    setUserPoints((prev) => prev + 150); // bonus 150 points for baseline setup!
  };

  // State manipulation triggers
  const handleAddEmission = (item: EmissionItem) => {
    setEmissions((prev) => [...prev, item]);
    
    // Earn small points for logging
    setUserPoints((prev) => prev + 10);

    // Update challenge progress if applicable
    setChallenges((prev) =>
      prev.map((ch) => {
        if (ch.category === item.category && ch.userProgress < ch.target) {
          const nextProgress = ch.userProgress + 1;
          const completed = nextProgress >= ch.target;
          if (completed && !ch.completed) {
            setUserPoints((p) => p + 100); // 100 points challenge completion!
          }
          return { ...ch, userProgress: nextProgress, completed };
        }
        return ch;
      })
    );

    // Update badge logs
    setBadges((prev) =>
      prev.map((b) => {
        if (b.id === "b1" && !b.unlocked) { // seedling starter badge
          return { ...b, progress: b.progress + 1, unlocked: b.progress + 1 >= b.target };
        }
        return b;
      })
    );
  };

  const handleDeleteEmission = (id: string) => {
    setEmissions((prev) => prev.filter((item) => item.id !== id));
  };

  const handleAddTree = (tree: VerifiedTree) => {
    setVerifiedTrees((prev) => [...prev, tree]);
    
    // Auto-badge trigger (green thumb)
    setBadges((prev) =>
      prev.map((b) => {
        if (b.id === "b3" && !b.unlocked) {
          return { ...b, progress: b.progress + 1, unlocked: b.progress + 1 >= b.target };
        }
        return b;
      })
    );
  };

  const handleCompleteAction = (id: string, co2Saved: number, pointsEarned: number) => {
    setRecommendations((prev) =>
      prev.map((act) => (act.id === id ? { ...act, completed: true } : act))
    );
    setUserPoints((prev) => prev + pointsEarned);

    // Log a manual item for completed behavior
    const loggedAction: EmissionItem = {
      id: "completed-action-" + Date.now(),
      category: "transport",
      amountKg: parseFloat((-co2Saved).toFixed(1)),
      costSaved: 15,
      details: `Optimized: Took eco-checked steps`,
      date: new Date().toISOString().split("T")[0],
      source: "manual"
    };
    handleAddEmission(loggedAction);
  };

  const handleRedeemReward = (id: string, cost: number) => {
    setRewards((prev) =>
      prev.map((rew) => (rew.id === id ? { ...rew, redeemed: true } : rew))
    );
    setUserPoints((prev) => prev - cost);
  };

  const handleResetApp = () => {
    if (window.confirm("Are you sure you want to reset all Google Eco logs & parameters?")) {
      localStorage.clear();
      setIsLoggedIn(false);
      setIsOnboarded(false);
      setUserProfile(initialUserProfile);
      setEmissions(initialEmissions);
      setVerifiedTrees(initialVerifiedTrees);
      setRecommendations(initialRecommendations);
      setBadges(initialBadges);
      setChallenges(initialChallenges);
      setRewards(initialRewards);
      setFriendActivities(initialFriendsActivities);
      setUserPoints(350);
      setActiveTab("dashboard");
    }
  };

  // Handle Chrome style sign-in completion
  const handleSignInSuccess = (email: string, userName: string) => {
    setUserProfile((prev) => ({
      ...prev,
      name: userName
    }));
    setIsLoggedIn(true);
  };

  // Nav categories meta
  const navigationItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "tracking", label: "Footprint Logs", icon: CalendarDays },
    { id: "shopping", label: "Barcode Check", icon: ShoppingCart },
    { id: "actions", label: "Smart Actions", icon: CheckSquare },
    { id: "trees", label: "Tree Hub", icon: Trees },
    { id: "rewards", label: "Gamified Shop", icon: Award },
    { id: "community", label: "Social Guild", icon: Globe },
    { id: "settings", label: "Configurations", icon: Settings },
  ] as const;

  // Google Sign-In Gate
  if (!isLoggedIn) {
    return <GoogleSignIn onSignInSuccess={handleSignInSuccess} />;
  }

  // Onboarding wizard gate
  if (!isOnboarded) {
    return <OnboardingCarousel onCompleteOnboarding={handleCompleteOnboarding} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f0f5f0] via-[#fafaf8] to-[#e1efe1] text-gray-850 flex flex-col md:flex-row antialiased font-sans relative overflow-x-hidden selection:bg-[#c2e7ff]">
      
      {/* Dynamic Botanical Wallpaper - Real Lively Greenery Background elements */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden opacity-[0.45]">
        {/* Top-right soft leafy green glow */}
        <div className="absolute -top-[10%] right-[5%] w-[500px] h-[500px] rounded-full bg-[radial-gradient(circle,rgba(45,80,22,0.12),transparent_70%)] animate-pulse duration-10000" />
        
        {/* Bottom-left soft gold sunrise glow */}
        <div className="absolute bottom-[10%] left-[5%] w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle,rgba(251,191,36,0.08),transparent_70%)]" />

        {/* Artistic SVG Leaf designs mimicking high-end organic wallpaper */}
        <svg className="absolute top-[12%] right-[10%] w-72 h-72 text-emerald-950/10 opacity-70" viewBox="0 0 120 120" fill="currentColor">
          <path d="M60 10C60 10 95 40 95 80C95 99.3 79.3 115 60 115C40.7 115 25 99.3 25 80C25 40 60 10 60 10Z" />
        </svg>

        <svg className="absolute bottom-[5%] left-[18%] w-96 h-96 text-emerald-800/10 opacity-60 rotate-[130deg]" viewBox="0 0 120 120" fill="currentColor">
          <path d="M60 10C60 10 100 45 100 85C100 104.3 84.3 120 65 120C45.7 120 30 104.3 30 85C30 45 65 10 65 10Z" />
        </svg>

        <svg className="absolute top-[45%] left-[-5%] w-64 h-64 text-emerald-950/5 opacity-50 -scale-x-100 rotate-12" viewBox="0 0 120 120" fill="currentColor">
          <path d="M60 10C60 10 95 40 95 80C95 99.3 79.3 115 60 115C40.7 115 25 99.3 25 80C25 40 60 10 60 10Z" />
        </svg>
      </div>

      {/* Drawer / Sidebar Nav layout (Desktop) */}
      <aside className="hidden md:flex md:w-64 bg-white/90 backdrop-blur-md border-r border-[#e8e8e4] flex-col justify-between shrink-0 h-screen sticky top-0 relative overflow-hidden z-10 shadow-sm">
        
        {/* Subtle top flora watermark banner */}
        <div className="absolute right-0 top-0 w-24 h-24 bg-gradient-to-bl from-emerald-500/10 to-transparent pointer-events-none rounded-bl-full" />

        <div className="p-6 space-y-6">
          {/* Google Eco branding logo */}
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#2d5016] to-[#4a7c2f] flex items-center justify-center text-white shadow-md shadow-emerald-950/20">
              <Sprout className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h1 className="font-sans font-black text-base text-gray-800 tracking-tight leading-none mb-0.5">Google Eco</h1>
              <span className="text-[10px] text-emerald-600 font-bold uppercase tracking-widest font-mono">Carbon Free</span>
            </div>
          </div>

          {/* Nav Links Stack */}
          <nav className="space-y-1" role="tablist" aria-label="Main Navigation Workspaces">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-link-${item.id}`}
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Navigate to ${item.label}`}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold cursor-pointer transition-all border ${
                    isActive
                      ? "bg-[#2d5016] text-[#fafaf8] border-transparent shadow shadow-emerald-900/10 font-bold scale-[1.02]"
                      : "text-gray-600 border-transparent hover:bg-gray-100 hover:text-gray-800"
                  }`}
                >
                  <Icon className={`w-4 h-4 shrink-0 ${isActive ? "text-[#a8d5ba]" : "text-gray-400"}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* User context footer */}
        <div className="p-4 border-t border-gray-100 space-y-3 bg-gray-50/50">
          <div className="flex items-center gap-2.5 text-xs">
            <div className="w-8 h-8 rounded-full bg-emerald-100 text-[#2d5016] font-extrabold flex items-center justify-center border border-emerald-300/30">
              {userProfile.name[0]}
            </div>
            <div className="min-w-0">
              <span className="font-bold text-gray-800 block truncate">{userProfile.name}</span>
              <span className="text-[10px] text-gray-400 block truncate font-mono">{userProfile.location}</span>
            </div>
          </div>
          <button
            onClick={handleResetApp}
            className="w-full text-center text-[10px] text-rose-500 hover:text-rose-700 hover:underline block pt-1 font-semibold"
          >
            Reset Google Eco Database
          </button>
        </div>
      </aside>

      {/* Mobile Top Header */}
      <header className="md:hidden bg-white border-b border-[#e8e8e4] p-4 flex items-center justify-between sticky top-0 z-40">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-[#2d5016] flex items-center justify-center text-white">
            <Sprout className="w-4.5 h-4.5" />
          </div>
          <span className="font-black text-sm text-gray-800">Google Eco</span>
        </div>
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-expanded={mobileMenuOpen}
          aria-label="Toggle navigation menu"
          className="p-1 text-gray-500 hover:bg-gray-100 rounded-lg cursor-pointer"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </header>

      {/* Mobile Menu Slide-down links panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-[#e8e8e4] sticky top-[61px] z-30 overflow-hidden"
          >
            <div className="p-4 space-y-1">
              {navigationItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    id={`mobile-nav-link-${item.id}`}
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Navigate to ${item.label}`}
                    onClick={() => {
                      setActiveTab(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-lg text-xs font-semibold cursor-pointer ${
                      isActive ? "bg-[#2d5016] text-[#fafaf8]" : "text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    <Icon className="w-4.5 h-4.5 text-gray-400" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
              <div className="border-t border-gray-100 pt-3 flex items-center justify-between">
                <span className="text-xs text-gray-400 font-mono">Location: {userProfile.location}</span>
                <button onClick={handleResetApp} className="text-xs text-rose-500 font-bold hover:underline">
                  Reset Data
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Major Scrollable View Workspace container */}
      <main className="relative z-10 flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 space-y-8 max-w-7xl mx-auto w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="space-y-6"
          >
            {activeTab === "dashboard" && (
              <DashboardView
                emissions={emissions}
                userProfile={userProfile}
                onNavigate={setActiveTab}
                onQuickLog={() => setActiveTab("tracking")}
              />
            )}
            {activeTab === "tracking" && (
              <TrackingView
                emissions={emissions}
                onAddEmission={handleAddEmission}
                onDeleteEmission={handleDeleteEmission}
              />
            )}
            {activeTab === "shopping" && (
              <ShoppingScanner
                onAddEmission={handleAddEmission}
                onAddPoints={setUserPoints}
              />
            )}
            {activeTab === "actions" && (
              <ActionsView
                recommendations={recommendations}
                onCompleteAction={handleCompleteAction}
              />
            )}
            {activeTab === "trees" && (
              <TreeHubView
                verifiedTrees={verifiedTrees}
                onAddTree={handleAddTree}
                userPoints={userPoints}
                onAddPoints={setUserPoints}
              />
            )}
            {activeTab === "rewards" && (
              <GamificationView
                badges={badges}
                challenges={challenges}
                rewards={rewards}
                userPoints={userPoints}
                onRedeemReward={handleRedeemReward}
                onAddPoints={setUserPoints}
              />
            )}
            {activeTab === "community" && (
              <CommunityView
                friendActivities={friendActivities}
                userPoints={userPoints}
                onAddFriendActivity={(f) => setFriendActivities((prev) => [...prev, f])}
              />
            )}
            {activeTab === "settings" && (
              <SettingsView
                userProfile={userProfile}
                onChangeProfile={setUserProfile}
                emissions={emissions}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Floating Google Eco AI Companion Assistant */}
      <ChatbotAssistant />
    </div>
  );
}
