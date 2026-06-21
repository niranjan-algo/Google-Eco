/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Badge, Challenge, RewardItem } from "../types";
import { Gift, Calendar, Award, CheckCircle, ChevronRight, Lock, Sparkles, ShoppingBag, CreditCard, Star } from "lucide-react";
import { SuccessSparkleEffect } from "./GreeneryTransitions";

interface GamificationViewProps {
  badges: Badge[];
  challenges: Challenge[];
  rewards: RewardItem[];
  userPoints: number;
  onRedeemReward: (id: string, cost: number) => void;
  onAddPoints: (pts: number) => void;
}

export default function GamificationView({ badges, challenges, rewards, userPoints, onRedeemReward, onAddPoints }: GamificationViewProps) {
  const [activeTab, setActiveTab] = useState<"challenges" | "badges" | "rewards">("challenges");
  
  // Redeem state
  const [redeemSuccessCode, setRedeemSuccessCode] = useState<string | null>(null);
  const [triggerSparkles, setTriggerSparkles] = useState(0);

  const handleRedeem = (reward: RewardItem) => {
    if (userPoints >= reward.pointsCost && !reward.redeemed) {
      onRedeemReward(reward.id, reward.pointsCost);
      const code = "ECO-" + Math.floor(1000 + Math.random() * 9000);
      setRedeemSuccessCode(code);
      setTriggerSparkles(prev => prev + 1);
    }
  };

  return (
    <div className="space-y-6 relative">
      <SuccessSparkleEffect trigger={triggerSparkles} />

      {/* Gamification Hub point score board */}
      <div className="bg-[#fafaf8] border border-[#e8e8e4] p-5 rounded-2xl shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold text-gray-800">Google Eco Rewards & Gamification</h2>
          <p className="text-xs text-gray-500">Collect green credits, master regional challenges, and unlock sustainable gifts.</p>
        </div>
        <div className="flex bg-emerald-600 text-white px-5 py-3 rounded-2xl shadow-sm items-center gap-3">
          <Star className="w-5 h-5 text-yellow-300 fill-yellow-300 animate-spin" style={{ animationDuration: "3s" }} />
          <div>
            <span className="text-[10px] uppercase font-mono tracking-wider text-emerald-100 block">Your Green Credits Balance</span>
            <span className="font-sans font-bold text-lg">{userPoints} credits</span>
          </div>
        </div>
      </div>

      {/* Grid tab selectors */}
      <div className="flex border-b border-[#e8e8e4]">
        <button
          onClick={() => setActiveTab("challenges")}
          className={`px-5 py-3 text-sm font-semibold border-b-2 cursor-pointer transition-all ${
            activeTab === "challenges" ? "border-[#2d5016] text-[#2d5016]" : "border-transparent text-gray-500 hover:text-gray-800"
          }`}
        >
          Active Challenges ({challenges.length})
        </button>
        <button
          onClick={() => setActiveTab("badges")}
          className={`px-5 py-3 text-sm font-semibold border-b-2 cursor-pointer transition-all ${
            activeTab === "badges" ? "border-[#2d5016] text-[#2d5016]" : "border-transparent text-gray-500 hover:text-gray-800"
          }`}
        >
          Badges & Achievements ({badges.filter(b => b.unlocked).length}/{badges.length})
        </button>
        <button
          onClick={() => setActiveTab("rewards")}
          className={`px-5 py-3 text-sm font-semibold border-b-2 cursor-pointer transition-all ${
            activeTab === "rewards" ? "border-[#2d5016] text-[#2d5016]" : "border-transparent text-gray-500 hover:text-gray-800"
          }`}
        >
          Eco-Store Rewards ({rewards.length})
        </button>
      </div>

      {/* Tab Area 1: Challenges & Leaderboards */}
      {activeTab === "challenges" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 space-y-4">
            {challenges.map((challenge) => {
              const isCompleted = challenge.completed;
              const progressPct = Math.round((challenge.userProgress / challenge.target) * 100);
              return (
                <div key={challenge.id} className="bg-white border border-[#e8e8e4] p-5 rounded-2xl shadow-sm space-y-3.5 relative overflow-hidden">
                  {isCompleted && (
                    <div className="absolute top-4 right-4 bg-[#2d5016]/10 text-[#2d5016] text-[10px] font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1">
                      <CheckCircle className="w-3 h-3" /> Completed
                    </div>
                  )}

                  <div className="space-y-1">
                    <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider font-mono">
                      {challenge.duration} • Category: {challenge.category}
                    </span>
                    <h3 className="font-bold text-[#2d5016] text-base">{challenge.title}</h3>
                    <p className="text-xs text-gray-600 max-w-2xl">{challenge.description}</p>
                  </div>

                  {/* Progress tracker */}
                  <div className="space-y-1.5 pt-1">
                    <div className="flex justify-between text-xs font-semibold text-gray-500">
                      <span>Personal tracking: {challenge.userProgress} of {challenge.target} logged</span>
                      <span>{progressPct}% Done</span>
                    </div>
                    <div className="w-full bg-[#e8e8e4] h-2 rounded-full overflow-hidden flex">
                      <div className="h-full bg-[#4a7c2f]" style={{ width: `${progressPct}%` }} />
                    </div>
                  </div>

                  {challenge.teamLeagues && challenge.teamLeagues.length > 0 && (
                    <div className="border-t border-gray-100 pt-3">
                      <span className="text-[10px] text-gray-400 font-semibold uppercase block mb-1">Friends & Familia league standings</span>
                      <div className="grid grid-cols-3 gap-2 text-center text-xs text-gray-600 bg-gray-50 p-2.5 rounded-xl border border-gray-100">
                        {challenge.teamLeagues.map((team, tIdx) => (
                          <div key={tIdx} className="border-r border-gray-200 last:border-0">
                            <span className="block font-medium truncate">{team.name}</span>
                            <strong className="block text-[#2d5016] mt-0.5">{team.score} entries</strong>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Sidebar parameters */}
          <div className="lg:col-span-4 bg-[#fafaf8] border border-[#e8e8e4] p-5 rounded-2xl shadow-sm text-xs leading-relaxed space-y-4">
            <h3 className="font-sans font-bold text-sm text-gray-800 flex items-center gap-1.5">
              <Gift className="w-4 h-4 text-[#4a7c2f]" /> Challenge Standards
            </h3>
            <p className="text-gray-600">
              Active challenges promote positive habits across travel, diet, and electricity use. Completing a seasonal challenge earns premium green credits redeemable in the shop!
            </p>
            <div className="p-3 bg-white border border-gray-100 rounded-xl flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-800 font-bold">10</div>
              <div>
                <span className="font-bold text-gray-800 block">Weekly Streak active</span>
                <span className="text-[10px] text-gray-400">Streak boosts points logs by 10%</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab Area 2: Badge Grid Collection */}
      {activeTab === "badges" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {badges.map((badge) => {
            const isUnlocked = badge.unlocked;
            const progressRatio = isUnlocked ? 100 : Math.round((badge.progress / badge.target) * 100);
            return (
              <div
                key={badge.id}
                className={`p-4 rounded-2xl border text-center relative overflow-hidden flex flex-col justify-between ${
                  isUnlocked 
                    ? "bg-gradient-to-tr from-[#fafaf8] to-emerald-50/20 border-emerald-500/30" 
                    : "bg-white border-gray-100 opacity-65"
                }`}
              >
                {!isUnlocked && (
                  <div className="absolute top-2 right-2 text-gray-400" title="Locked Badge">
                    <Lock className="w-3.5 h-3.5" />
                  </div>
                )}

                <div className="space-y-2 flex flex-col items-center">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center text-xl shadow-inner ${
                    isUnlocked ? "bg-emerald-100 text-emerald-800 border border-emerald-500/20" : "bg-gray-100 text-gray-400"
                  }`}>
                    {badge.iconName === "Sprout" ? "🌱" : badge.iconName === "Salad" ? "🥗" : badge.iconName === "Bike" ? "🚴" : badge.iconName === "CalendarDays" ? "📅" : "🛡️"}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800 text-sm">{badge.name}</h4>
                    <p className="text-[11px] text-gray-400 leading-normal px-2 mt-1">{badge.description}</p>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-gray-100 space-y-1">
                  <div className="flex justify-between text-[10px] font-semibold text-gray-500">
                    <span>Progress</span>
                    <span>{isUnlocked ? "✓ Unlocked" : `${progressRatio}%`}</span>
                  </div>
                  <div className="w-full bg-[#e8e8e4] h-1.5 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-600" style={{ width: `${progressRatio}%` }} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Tab Area 3: Eco Redeem Store */}
      {activeTab === "rewards" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {rewards.map((reward) => {
              const isLocked = userPoints < reward.pointsCost;
              const isRedeemed = reward.redeemed;
              return (
                <div key={reward.id} className="bg-white border border-[#e8e8e4] p-5 rounded-2xl shadow-sm flex flex-col justify-between space-y-4">
                  <div className="space-y-1.5">
                    <span className="text-[10px] bg-amber-50 text-amber-800 p-1 rounded uppercase font-bold tracking-wider font-mono">
                      {reward.category} • Cost: {reward.pointsCost} pts
                    </span>
                    <h4 className="font-bold text-gray-800 mt-2 text-sm sm:text-base pr-8">{reward.title}</h4>
                    <p className="text-xs text-gray-500 leading-relaxed">{reward.description}</p>
                  </div>

                  <button
                    onClick={() => handleRedeem(reward)}
                    disabled={isLocked || isRedeemed}
                    id={`btn-redeem-${reward.id}`}
                    className={`w-full font-medium py-2 px-4 rounded-xl text-xs transition-all flex items-center justify-center gap-1.5 ${
                      isRedeemed
                        ? "bg-gray-100 text-[#2d8f4f] cursor-default font-semibold"
                        : isLocked
                        ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                        : "bg-[#2d5016] hover:bg-[#39631f] text-white cursor-pointer active:scale-95"
                    }`}
                  >
                    {isRedeemed ? (
                      <>✓ Claimed successfully</>
                    ) : isLocked ? (
                      <>Unavailable ({reward.pointsCost - userPoints} points more)</>
                    ) : (
                      <>Redeem for {reward.pointsCost} Credits</>
                    )}
                  </button>
                </div>
              );
            })}
          </div>

          {/* Redeem code popup modal side panel */}
          <div className="lg:col-span-4 bg-[#fafaf8] border border-[#e8e8e4] p-5 rounded-2xl shadow-sm space-y-4 h-full flex flex-col justify-between">
            <div>
              <h3 className="font-sans font-bold text-sm text-gray-800 flex items-center gap-1.5">
                <CreditCard className="w-4 h-4 text-[#4a7c2f]" /> active vouchers
              </h3>
              <p className="text-xs text-gray-500 mt-1">Redeemed coupon codes will persist here for offline brand checkout claims.</p>
              
              {redeemSuccessCode ? (
                <div className="p-4 bg-green-50 border border-green-100 rounded-xl space-y-2 mt-4 text-center">
                  <span className="text-[10px] text-gray-400 font-mono uppercase block">Your Claim Code</span>
                  <span className="text-xl font-mono font-black text-[#2d5016] tracking-widest">{redeemSuccessCode}</span>
                  <p className="text-[10px] text-[#2d8f4f] leading-normal pt-1">Provide this voucher code at checkout with Allbirds or partnering environmental networks.</p>
                </div>
              ) : (
                <div className="text-center py-10 text-gray-400 text-xs border border-dashed border-[#c4c4bf]/60 rounded-xl bg-white mt-4">
                  <ShoppingBag className="w-8 h-8 opacity-35 mx-auto mb-2" />
                  <span>No redeemed active vouchers today</span>
                </div>
              )}
            </div>

            <div className="bg-[#2d5016]/5 p-3 rounded-xl border border-[#2d5016]/10 text-[11px] text-gray-500 mt-4 leading-normal">
              <h4>✓ Integrity Guarantee</h4>
              <p className="mt-0.5">Physical accessories (reusable flasks, canvas bags) are designed and distributed by Carbon-Neutral delivery services with zero packaging plastic weight layers.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
