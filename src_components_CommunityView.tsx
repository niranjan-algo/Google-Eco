/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { FriendActivity } from "../types";
import { MapPin, Users, Send, Share2, Sparkles, Check, HelpCircle, Trophy, Home } from "lucide-react";
import { SuccessSparkleEffect } from "./GreeneryTransitions";

interface CommunityViewProps {
  friendActivities: FriendActivity[];
  userPoints: number;
  onAddFriendActivity: (act: FriendActivity) => void;
}

export default function CommunityView({ friendActivities, userPoints, onAddFriendActivity }: CommunityViewProps) {
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteSuccess, setInviteSuccess] = useState(false);
  const [activePin, setActivePin] = useState<{ name: string; species: string; location: string } | null>(null);

  // Community Map Pins
  const mapPins = [
    { id: "map1", x: 30, y: 40, name: "Aisha Taylor", species: "Poplar Sapling", location: "San Francisco, CA" },
    { id: "map2", x: 55, y: 30, name: "David Chen", species: "Coast Live Oak", location: "Golden Gate Nursery" },
    { id: "map3", x: 75, y: 60, name: "Elena Rostova", species: "Sugar Maple", location: "Oakland Foothills" },
    { id: "map4", x: 40, y: 75, name: "Marcus Brody", species: "Pine Cone Seedling", location: "San Jose Creek" },
  ];

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteEmail.trim()) return;
    setInviteSuccess(true);
    setTimeout(() => {
      setInviteSuccess(false);
      setInviteEmail("");
    }, 2500);
  };

  return (
    <div className="space-y-6">
      {/* Overview Card */}
      <div className="bg-[#fafaf8] border border-[#e8e8e4] p-5 rounded-2xl shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold text-gray-800">Google Eco Community</h2>
          <p className="text-xs text-gray-500">Track milestones with neighbors, challenge household members, and visualize global tree planting efforts.</p>
        </div>
        <div className="flex gap-2 shrink-0">
          <span className="text-xs font-semibold px-3 py-1.5 bg-[#2d5016]/10 text-[#2d5016] rounded-xl border border-[#2d5016]/15 flex items-center gap-1">
            <Users className="w-3.5 h-3.5" /> 92% of friends active
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left column: Feed of Friends activities & Invite widgets */}
        <div className="lg:col-span-4 space-y-6">
          {/* Feed listing */}
          <div className="bg-[#fafaf8] border border-[#e8e8e4] p-5 rounded-2xl shadow-sm space-y-4">
            <h3 className="font-sans font-semibold text-base text-gray-800 flex items-center gap-2">
              <Trophy className="w-4 h-4 text-[#d4a574]" /> Friend Activities
            </h3>

            <div className="space-y-3.5 max-h-[350px] overflow-y-auto pr-1">
              {friendActivities.map((friend) => (
                <div key={friend.id} className="bg-white p-3.5 rounded-xl border border-gray-100 flex items-start gap-3">
                  <img
                    src={friend.avatar}
                    alt={friend.name}
                    className="w-9 h-9 rounded-full object-cover shrink-0"
                  />
                  <div className="text-xs flex-1 space-y-0.5">
                    <span className="font-bold text-gray-800 block">{friend.name}</span>
                    <p className="text-gray-500 leading-normal">{friend.actionName}</p>
                    <div className="flex items-center gap-1.5 pt-1 text-gray-400">
                      <span className="font-semibold text-[#2d5016] bg-green-50 px-1 py-0.2 rounded">
                        -{friend.co2Saved} kg CO₂
                      </span>
                      <span>•</span>
                      <span className="font-mono">{friend.timeAgo}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Social Invitation block */}
          <div className="bg-gradient-to-tr from-[#fafaf8] to-emerald-50/20 border border-[#a8d5ba] p-5 rounded-2xl shadow-sm space-y-3">
            <h4 className="font-sans font-bold text-sm text-gray-800">Invite new companions</h4>
            <p className="text-xs text-gray-500">
              Living sustainably is a group sport! Invite neighbors or household partners and earn <span className="font-semibold text-green-700">50 points</span> when they establish baseline parameters.
            </p>
            <form onSubmit={handleInvite} className="flex gap-2">
              <input
                type="email"
                required
                value={inviteEmail}
                onChange={(e) => setInviteEmail(e.target.value)}
                placeholder="friend@email.com"
                className="w-full bg-white border border-[#e8e8e4] rounded-xl px-3 py-2 text-xs focus:outline-none"
              />
              <button
                type="submit"
                id="btn-send-social-invite"
                className="bg-[#2d5016] hover:bg-[#345c1a] text-white px-3.5 py-2 rounded-xl transition-all shadow cursor-pointer active:scale-95 flex items-center shrink-0"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
            {inviteSuccess && (
              <div className="p-2.5 bg-green-50 text-[#2d8f4f] text-[11px] font-semibold rounded-lg flex items-center gap-1.5 border border-green-150">
                <Check className="w-3.5 h-3.5" /> Invite dispatched successfully!
              </div>
            )}
          </div>
        </div>

        {/* Right column: Global Interactive Tree Mapper */}
        <div className="lg:col-span-8">
          <div className="bg-[#fafaf8] border border-[#e8e8e4] p-5 rounded-2xl shadow-sm flex flex-col justify-between h-full space-y-4">
            <div className="space-y-1">
              <h3 className="font-sans font-semibold text-base text-gray-800 flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-emerald-600" /> Interactive Tree Plantation map
              </h3>
              <p className="text-xs text-gray-400">Click any green pin to review where members planted seedlings globally:</p>
            </div>

            {/* Simulated Map Workspace using layered decorative SVGs */}
            <div className="relative w-full h-[320px] rounded-2xl bg-[#e8e8e4] border border-[#c4c4bf]/60 overflow-hidden flex items-center justify-center shadow-inner">
              
              {/* Organic world grid contours backdrop */}
              <svg className="absolute inset-0 w-full h-full text-white opacity-40" fill="currentColor" viewBox="0 0 100 100" preserveAspectRatio="none">
                <circle cx="20" cy="30" r="15" />
                <circle cx="80" cy="20" r="12" />
                <circle cx="50" cy="50" r="25" fillOpacity="0.8" />
                <circle cx="70" cy="80" r="14" />
                <path d="M10 80 Q30 50 40 80 Z" />
              </svg>

              {/* Pins layer */}
              {mapPins.map((pin) => (
                <button
                  key={pin.id}
                  onClick={() => setActivePin(pin)}
                  className="absolute p-1 text-[#2d5016] bg-white border border-[#a8d5ba] rounded-full hover:scale-125 hover:bg-emerald-50 transition-all cursor-pointer shadow-md focus:outline-none flex animate-bounce"
                  style={{ left: `${pin.x}%`, top: `${pin.y}%`, animationDelay: `${Math.random() * 2}s`, animationDuration: "3s" }}
                >
                  <MapPin className="w-5 h-5 fill-[#4a7c2f] text-white" />
                </button>
              ))}

              {/* Pin context popup window inside map */}
              {activePin ? (
                <div className="absolute bottom-4 left-4 right-4 bg-[#fafaf8] border-2 border-[#a8d5ba] p-3.5 rounded-xl shadow-xl space-y-1.5 animate-in slide-in-from-bottom duration-150">
                  <div className="flex justify-between items-start">
                    <span className="text-[10px] uppercase font-bold tracking-wider text-emerald-600 font-mono">Planting Location Logged</span>
                    <button onClick={() => setActivePin(null)} className="text-xs text-gray-400 font-bold hover:text-gray-700">✕</button>
                  </div>
                  <div className="text-xs space-y-1">
                    <span className="block font-bold text-gray-800 text-sm">Planted by: {activePin.name}</span>
                    <p className="text-gray-500 block leading-tight">
                      Species: <strong className="text-gray-800">{activePin.species}</strong> at site nursery <strong>{activePin.location}</strong>.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="absolute top-4 right-4 bg-[#2d5016]/90 text-white p-2.5 rounded-xl shadow text-xs">
                  🏙️ SF active zone (4 active hubs)
                </div>
              )}
            </div>

            {/* Neighborhood Rankings block */}
            <div className="space-y-3">
              <h3 className="font-sans font-semibold text-sm text-gray-800 flex items-center gap-1.5">
                <Home className="w-4 h-4 text-[#d4a574]" /> Neighborhood household Standings
              </h3>
              
              <div className="space-y-2">
                <div className="p-3 bg-white border border-green-200 rounded-xl flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-green-700">#1</span>
                    <span className="text-gray-800">Your Household ( Ravi Residence )</span>
                  </div>
                  <strong className="text-[#2d5016]">4.6 Tons CO₂ / yr Average</strong>
                </div>

                <div className="p-3 bg-white border border-gray-100 rounded-xl flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-gray-400">#2</span>
                    <span className="text-gray-800">Chen Residence</span>
                  </div>
                  <strong className="text-gray-700">5.2 Tons CO₂ / yr Average</strong>
                </div>

                <div className="p-3 bg-white border border-gray-100 rounded-xl flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-gray-400">#3</span>
                    <span className="text-gray-800">Mission District Block G</span>
                  </div>
                  <strong className="text-gray-700">5.8 Tons CO₂ / yr Average</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
