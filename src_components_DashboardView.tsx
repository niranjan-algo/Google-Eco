/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useMemo } from "react";
import { EmissionItem, UserProfile } from "../types";
import { TrendingUp, TrendingDown, ArrowRight, Wallet, Leaf, Flame, ShieldCheck, Heart } from "lucide-react";
import { SuccessSparkleEffect } from "./GreeneryTransitions";

interface DashboardViewProps {
  userProfile: UserProfile;
  emissions: EmissionItem[];
  onNavigate: (page: string) => void;
  onQuickLog: () => void;
}

export default function DashboardView({ userProfile, emissions, onNavigate, onQuickLog }: DashboardViewProps) {
  // Aggregate carbon emissions with useMemo for performance
  const totalKg = useMemo(() => {
    return emissions.reduce((acc, curr) => acc + curr.amountKg, 0);
  }, [emissions]);

  const totalTonsYearly = useMemo(() => {
    return parseFloat(((totalKg * 12) / 1000).toFixed(1)); // Project monthly total to annual tons
  }, [totalKg]);
  
  // Co-benefit aggregation
  const moneySaved = useMemo(() => {
    return emissions.reduce((acc, curr) => acc + curr.costSaved, 0);
  }, [emissions]);

  // Group emissions by category for our local SVG donut chart
  const categoryTotals = useMemo(() => {
    return emissions.reduce<Record<string, number>>((acc, curr) => {
      acc[curr.category] = (acc[curr.category] || 0) + curr.amountKg;
      return acc;
    }, { transport: 0, food: 0, energy: 0, consumption: 0 });
  }, [emissions]);

  const chartData = useMemo(() => {
    return [
      { name: "Transport", value: categoryTotals.transport, color: "bg-[#2d5016]", stroke: "#2d5016" },
      { name: "Food", value: categoryTotals.food, color: "bg-[#4a7c2f]", stroke: "#4a7c2f" },
      { name: "Energy", value: categoryTotals.energy, color: "bg-[#a8d5ba]", stroke: "#4a7c2f" }, // higher contrast fallback
      { name: "Consumption", value: categoryTotals.consumption, color: "bg-[#d4a574]", stroke: "#d4a574" }
    ];
  }, [categoryTotals]);

  const chartTotal = useMemo(() => {
    return Object.values(categoryTotals).reduce<number>((sum, v) => sum + (v as number), 0) || 1;
  }, [categoryTotals]);

  // Let's create an organic SVG circular Donut representing the exact percentages
  const radius = 50;
  const circumference = 2 * Math.PI * radius;

  // Goal targets
  const reductionTarget = 20; // 20%
  const targetTons = useMemo(() => {
    return parseFloat((userProfile.baselineScore * (1 - reductionTarget / 100)).toFixed(1));
  }, [userProfile.baselineScore]);

  const performancePct = useMemo(() => {
    return Math.max(
      0,
      Math.min(100, Math.round(((userProfile.baselineScore - totalTonsYearly) / (userProfile.baselineScore - targetTons)) * 100))
    );
  }, [userProfile.baselineScore, totalTonsYearly, targetTons]);

  let accumulatedAngle = 0;

  return (
    <div className="space-y-6" role="region" aria-label="Carbon Neutrality Dashboard Overview">
      {/* Top Banner with plants backdrop */}
      <div className="bg-[#2d5016] text-[#fafaf8] p-6 sm:p-8 rounded-3xl relative overflow-hidden shadow-lg border border-[#4a7c2f]/20">
        <div className="absolute right-0 bottom-0 opacity-10 translate-x-10 translate-y-10 scale-150 pointer-events-none">
          <svg width="200" height="200" viewBox="0 0 100 100" fill="currentColor" aria-hidden="true">
            <path d="M70 20C70 40 50 60 50 60C50 60 30 40 30 20C30 20 50 10 70 20Z" />
            <path d="M85 45C85 60 70 75 70 75C70 75 55 60 55 45C55 45 70 35 85 45Z" />
          </svg>
        </div>

        <div className="max-w-xl space-y-3 z-10 relative">
          <div className="inline-flex items-center gap-1.5 bg-[#4a7c2f] px-3 py-1 rounded-full text-xs font-semibold text-[#fafaf8] tracking-wide">
            <Leaf className="w-3.5 h-3.5 animate-pulse" /> Active Offsetting Session
          </div>
          <h1 className="font-sans font-semibold text-2xl sm:text-3xl tracking-tight leading-none text-white">
            Welcome back, {userProfile.name}!
          </h1>
          <p className="text-emerald-100 text-sm sm:text-base pr-4 leading-relaxed">
            You've completed <span className="font-semibold text-white">8 milestones</span> this season, keeping your projection 
            <span className="font-semibold text-white"> {Math.round((1 - totalTonsYearly / userProfile.baselineScore) * 100)}% better</span> than your baseline entry point.
          </p>
          
          <div className="pt-2 flex flex-wrap gap-3">
            <button
              onClick={onQuickLog}
              id="btn-quick-log-hero"
              aria-label="Register or log a new carbon emission entry"
              className="bg-[#4a7c2f] hover:bg-[#5b943e] cursor-pointer text-[#fafaf8] px-5 py-2.5 rounded-full font-semibold text-sm transition-all shadow-md active:scale-95 flex items-center gap-2 outline-none focus:ring-2 focus:ring-white"
            >
              Log New Emission <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onNavigate("actions")}
              id="btn-explore-recom"
              aria-label="View smart AI carbon offset recommendations"
              className="bg-transparent hover:bg-white/10 border border-white/20 text-white px-5 py-2.5 rounded-full font-semibold text-sm transition-all active:scale-95 outline-none focus:ring-2 focus:ring-white"
            >
              Explore AI Recommendations
            </button>
          </div>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* Metric 1: Annualized Projection */}
        <div className="bg-white/85 backdrop-blur-sm border border-emerald-900/10 p-5 rounded-2xl flex flex-col justify-between shadow-md relative hover:shadow-lg transition-all duration-300">
          <div>
            <span className="font-mono text-xs text-gray-600 font-semibold uppercase tracking-wider block">Projected Footprint</span>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-4xl font-bold font-sans text-gray-900 leading-none">{totalTonsYearly}</span>
              <span className="text-sm font-semibold text-gray-600">tons CO₂ / year</span>
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-1.5">
              {totalTonsYearly < userProfile.baselineScore ? (
                <span className="inline-flex items-center text-xs text-[#1e6135] bg-[#2d8f4f]/10 px-2 py-0.5 rounded-full font-semibold">
                  <TrendingDown className="w-3.5 h-3.5 mr-0.5" /> 
                  {Math.round((1 - totalTonsYearly / userProfile.baselineScore) * 100)}% below baseline
                </span>
              ) : (
                <span className="inline-flex items-center text-xs text-[#a02c20] bg-[#c1392b]/10 px-2 py-0.5 rounded-full font-semibold">
                  <TrendingUp className="w-3.5 h-3.5 mr-0.5" /> 
                  At or above baseline limits
                </span>
              )}
              <span className="text-xs text-gray-600 font-sans font-medium">Baseline: {userProfile.baselineScore} tons</span>
            </div>
          </div>
          <div className="mt-4 border-t border-[#e8e8e4] pt-3 flex items-center justify-between text-xs text-gray-600 font-medium">
            <span>Aggregated from {emissions.length} logs</span>
            <button 
              onClick={() => onNavigate("tracking")} 
              aria-label="View extensive tracked emission log history"
              className="text-[#2d5016] font-semibold hover:underline flex items-center cursor-pointer outline-none focus:ring-1 focus:ring-[#2d5016] rounded px-1"
            >
              View History <ArrowRight className="w-3 h-3 ml-0.5" />
            </button>
          </div>
        </div>

        {/* Metric 2: Monthly Trends */}
        <div className="bg-white/85 backdrop-blur-sm border border-emerald-900/10 p-5 rounded-2xl flex flex-col justify-between shadow-md hover:shadow-lg transition-all duration-300">
          <div>
            <span className="font-mono text-xs text-gray-600 font-semibold uppercase tracking-wider block">This Month (June 2026)</span>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-4xl font-bold font-sans text-gray-900 leading-none">{Math.round(totalKg)}</span>
              <span className="text-sm font-semibold text-gray-600">kg CO₂ total</span>
            </div>
            <div className="mt-2">
              <span className="text-xs text-gray-600 font-medium">
                Averages <span className="font-semibold text-gray-900">~{(totalKg / 14).toFixed(1)} kg CO₂ per daily log</span>
              </span>
            </div>
          </div>
          <div className="mt-4 border-t border-[#e8e8e4] pt-3 flex items-center justify-between text-xs text-gray-600 font-semibold">
            <span>Goal: Max 300kg/mo</span>
            <span className="font-bold text-[#1e6135] bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">Great Pace 🌱</span>
          </div>
        </div>

        {/* Metric 3: Co-Benefits (The Positives!) */}
        <div className="bg-white/85 backdrop-blur-sm border-2 border-[#a8d5ba]/80 p-5 rounded-2xl flex flex-col justify-between shadow-md relative overflow-hidden hover:shadow-lg transition-all duration-300">
          <div className="absolute right-2 top-2 text-[#4a7c2f]/10 p-2 pointer-events-none">
            <Wallet className="w-16 h-16" aria-hidden="true" />
          </div>
          <div>
            <span className="font-mono text-xs text-gray-600 font-semibold uppercase tracking-wider block">Wallet Co-Benefit</span>
            <div className="mt-2 flex items-baseline gap-1">
              <span className="text-[#2d5016] text-sm font-bold">$</span>
              <span className="text-4xl font-bold font-sans text-[#2d5016] leading-none">{moneySaved}</span>
              <span className="text-sm font-semibold text-gray-600">saved this pool</span>
            </div>
            <p className="mt-2 text-xs text-gray-600 leading-relaxed pr-6 font-medium">
              Green habits aren't sacrifices—you saved <span className="font-bold text-[#2d5016]">${moneySaved}</span> through cheaper transit, LED lighting, and eating green components!
            </p>
          </div>
          <div className="mt-4 border-t border-[#e8e8e4] pt-3 flex items-center justify-between text-xs text-gray-600 font-semibold">
            <span>Cumulative savings</span>
            <span className="text-xs text-[#2d5016] font-bold flex items-center">
              Eco pays off <Flame className="w-3 h-3 text-[#d4a574] ml-1" />
            </span>
          </div>
        </div>
      </div>

      {/* Main Charts area */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Category Breakdown Custom SVG Chart */}
        <div className="bg-white/90 backdrop-blur-sm border border-emerald-900/10 p-5 rounded-2xl lg:col-span-7 shadow-md">
          <h2 className="font-sans font-semibold text-base text-gray-800">Emission Category Breakdown</h2>
          <p className="text-xs text-gray-600 font-medium mb-4">Percentage distributions based on real carbon metrics</p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
            {/* Custom SVG Donut */}
            <div className="relative flex justify-center py-2" aria-hidden="true">
              <svg width="150" height="150" viewBox="0 0 120 120" className="-rotate-90">
                <circle cx="60" cy="60" r={radius} fill="transparent" stroke="#e8e8e4" strokeWidth="12" />
                {chartTotal > 0 && chartData.map((item, idx) => {
                  const percentage = item.value / chartTotal;
                  if (percentage === 0) return null;
                  const strokeDasharray = `${percentage * circumference} ${circumference}`;
                  const strokeDashoffset = -accumulatedAngle;
                  accumulatedAngle += percentage * circumference;

                  return (
                    <circle
                      key={idx}
                      cx="60"
                      cy="60"
                      r={radius}
                      fill="transparent"
                      stroke={item.stroke}
                      strokeWidth="12"
                      strokeDasharray={strokeDasharray}
                      strokeDashoffset={strokeDashoffset}
                      strokeLinecap="round"
                    />
                  );
                })}
              </svg>
              {/* Abs center labels */}
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-xl font-bold text-gray-800">
                  {chartTotal > 0 ? Math.round(chartTotal) : 0}
                </span>
                <span className="text-[10px] uppercase font-mono text-gray-600 font-bold">Total kg</span>
              </div>
            </div>

            {/* Legend with percentages */}
            <div className="space-y-3" role="list" aria-label="Emission Breakdown Legend">
              {chartData.map((item, i) => {
                const pct = chartTotal ? Math.round((item.value / chartTotal) * 100) : 0;
                return (
                  <div key={i} role="listitem" className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <span className={`w-3 h-3 rounded-full ${item.color}`} />
                      <span className="text-gray-700 font-sans font-medium">{item.name}</span>
                    </div>
                    <div className="text-right">
                      <span className="font-bold text-gray-800">{pct}%</span>
                      <span className="text-xs text-gray-600 font-bold ml-1.5">({Math.round(item.value)}kg)</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Comparison & Benchmarks panel */}
        <div className="bg-white/90 backdrop-blur-sm border border-emerald-900/10 p-5 rounded-2xl lg:col-span-5 shadow-md flex flex-col justify-between">
          <div>
            <h2 className="font-sans font-semibold text-base text-gray-800">Comparison Benchmarks</h2>
            <p className="text-xs text-gray-600 font-medium mb-4">How does your score stack up globally against standard metrics?</p>

            <div className="space-y-4">
              {/* Benchmark 1: SFO City */}
              <div>
                <div className="flex justify-between text-xs font-semibold text-gray-600 mb-1">
                  <span>San Francisco City Average</span>
                  <span className="font-mono font-bold">6.2 Tons / Yr</span>
                </div>
                <div className="w-full bg-[#e8e8e4] h-2.5 rounded-full overflow-hidden flex" aria-hidden="true">
                  <div className="h-full bg-[#4a7c2f]" style={{ width: `${Math.min(100, (totalTonsYearly / 6.2) * 100)}%` }} />
                </div>
                <p className="text-[11px] text-[#1e6135] font-semibold mt-1">
                  ✓ Yay! You're {Math.round(Math.max(0, (1 - totalTonsYearly / 6.2) * 100))}% better than San Francisco averages.
                </p>
              </div>

              {/* Benchmark 2: US Country */}
              <div>
                <div className="flex justify-between text-xs font-semibold text-gray-600 mb-1">
                  <span>USA Country Average</span>
                  <span className="font-mono font-bold">14.1 Tons / Yr</span>
                </div>
                <div className="w-full bg-[#e8e8e4] h-2.5 rounded-full overflow-hidden flex" aria-hidden="true">
                  <div className="h-full bg-[#2d5016]" style={{ width: `${Math.min(100, (totalTonsYearly / 14.1) * 100)}%` }} />
                </div>
                <p className="text-[11px] text-[#1e6135] font-semibold mt-1">
                  ✓ Outstanding! You produce 3x less than the average American.
                </p>
              </div>

              {/* Benchmark 3: Global Target */}
              <div>
                <div className="flex justify-between text-xs font-semibold text-gray-700 mb-1">
                  <span>UN Paris Accord Global Target</span>
                  <span className="font-mono font-bold">2.0 Tons / Yr</span>
                </div>
                <div className="w-full bg-[#e8e8e4] h-2.5 rounded-full overflow-hidden flex" aria-hidden="true">
                  <div className="h-full bg-[#d4a574]" style={{ width: `${Math.min(100, (2.0 / totalTonsYearly) * 100)}%` }} />
                </div>
                <p className="text-[11px] text-gray-600 font-semibold mt-1">
                  You are making superb progress towards the 2.0 ton limit. Keep planting!
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Target Progress Bar / Goals milestones */}
      <div className="bg-white/90 backdrop-blur-sm border border-emerald-900/10 p-5 rounded-2xl shadow-md">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
          <div>
            <h2 className="font-sans font-semibold text-base text-gray-800 flex items-center gap-1.5">
              Annual Reduction Target <Leaf className="w-4 h-4 text-[#4a7c2f]" />
            </h2>
            <p className="text-xs text-gray-600 font-medium">Aim: 20% Carbon Reduction down from {userProfile.baselineScore} Tons</p>
          </div>
          <div className="text-right">
            <span className="text-xs font-bold text-[#fafaf8] bg-[#2d5016] px-2.5 py-0.5 rounded-full">
              {performancePct}% Completed
            </span>
          </div>
        </div>

        <div className="relative pt-1" aria-hidden="true">
          <div className="overflow-hidden h-4 text-xs flex rounded-full bg-[#e8e8e4] border border-[#c4c4bf]/20 relative">
            <div
              style={{ width: `${performancePct}%` }}
              className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-[#4a7c2f] transition-all duration-1000"
            />
            {/* Milestones markers */}
            <div className="absolute left-[33%] top-0 bottom-0 border-l border-white/60 text-[9px] text-white flex items-center pl-1 font-mono font-bold">
              33%
            </div>
            <div className="absolute left-[66%] top-0 bottom-0 border-l border-white/60 text-[9px] text-white flex items-center pl-1 font-mono font-bold">
              66%
            </div>
          </div>
        </div>

        {/* Milestone status cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4" role="list" aria-label="Goal Milestones">
          <div role="listitem" className="bg-white/80 border border-emerald-900/5 p-3 rounded-xl flex items-center gap-2.5">
            <span className="w-7 h-7 rounded-full bg-[#2d8f4f]/10 flex items-center justify-center text-xs font-bold text-[#2d8f4f]" aria-hidden="true">✓</span>
            <div>
              <span className="text-xs font-bold text-gray-800 block">Go vegetarian 2d/wk</span>
              <span className="text-[10px] text-gray-600 font-semibold">Target Met in April</span>
            </div>
          </div>
          <div role="listitem" className="bg-white/80 border border-emerald-900/5 p-3 rounded-xl flex items-center gap-2.5">
            <span className="w-7 h-7 rounded-full bg-[#d4a517]/10 flex items-center justify-center text-xs font-bold text-[#d4a517]" aria-hidden="true">⌛</span>
            <div>
              <span className="text-xs font-bold text-gray-800 block">Switch commuting transit</span>
              <span className="text-[10px] text-gray-650 font-bold">8 of 15 logs tracked</span>
            </div>
          </div>
          <div role="listitem" className="bg-white/80 border border-emerald-900/5 p-3 rounded-xl flex items-center gap-2.5">
            <span className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-600" aria-hidden="true">○</span>
            <div>
              <span className="text-xs font-bold text-gray-500 block">Trim home energy 15%</span>
              <span className="text-[10px] text-gray-650 font-bold font-mono">Targeting Dec 2026</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
