"use client";

import { useState, useMemo, useCallback } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
  Cell,
} from "recharts";
import { TrendingUp, TrendingDown, Minus, DollarSign, Percent } from "lucide-react";

type Strategy = "fixed" | "down" | "updown";
type Placement = "tos" | "ros" | "pp";

interface PlacementData {
  name: string;
  modifier: number;
  maxBid: number;
}

interface PlacementsState {
  tos: PlacementData;
  ros: PlacementData;
  pp: PlacementData;
}

const STRATEGY_MULTIPLIERS: Record<
  Strategy,
  { tos: number; ros: number; pp: number }
> = {
  fixed: { tos: 1.0, ros: 1.0, pp: 1.0 },
  down: { tos: 1.0, ros: 1.0, pp: 1.0 },
  updown: { tos: 2.0, ros: 1.5, pp: 1.5 },
};

const PLACEMENT_LABELS: Record<Placement, string> = {
  tos: "Top of Search",
  ros: "Rest of Search",
  pp: "Product Pages",
};

export default function Home() {
  const [baseBid, setBaseBid] = useState<number>(1.0);
  const [strategy, setStrategy] = useState<Strategy>("fixed");
  const [placements, setPlacements] = useState<PlacementsState>({
    tos: { name: "Top of Search", modifier: 0, maxBid: 1.0 },
    ros: { name: "Rest of Search", modifier: 0, maxBid: 1.0 },
    pp: { name: "Product Pages", modifier: 0, maxBid: 1.0 },
  });

  const multipliers = STRATEGY_MULTIPLIERS[strategy];

  const calculateMaxBid = useCallback(
    (modifier: number, placement: Placement): number => {
      const multiplier = multipliers[placement];
      return baseBid * (1 + modifier / 100) * multiplier;
    },
    [baseBid, multipliers]
  );

  const calculateModifier = useCallback(
    (maxBid: number, placement: Placement): number => {
      const multiplier = multipliers[placement];
      if (baseBid === 0 || multiplier === 0) return 0;
      return (maxBid / (baseBid * multiplier) - 1) * 100;
    },
    [baseBid, multipliers]
  );

  const handleModifierChange = (placement: Placement, value: string) => {
    const modifier = parseFloat(value) || 0;
    const maxBid = calculateMaxBid(modifier, placement);
    setPlacements((prev) => ({
      ...prev,
      [placement]: { ...prev[placement], modifier, maxBid },
    }));
  };

  const handleMaxBidChange = (placement: Placement, value: string) => {
    const maxBid = parseFloat(value) || 0;
    const modifier = calculateModifier(maxBid, placement);
    setPlacements((prev) => ({
      ...prev,
      [placement]: { ...prev[placement], maxBid, modifier },
    }));
  };

  const handleBaseBidChange = (value: string) => {
    const newBaseBid = parseFloat(value) || 0;
    setBaseBid(newBaseBid);
    setPlacements((prev) => {
      const updated = { ...prev };
      (Object.keys(updated) as Placement[]).forEach((key) => {
        updated[key] = {
          ...updated[key],
          maxBid: newBaseBid * (1 + updated[key].modifier / 100) * multipliers[key],
        };
      });
      return updated;
    });
  };

  const chartData = useMemo(
    () => [
      {
        name: "Top of Search",
        bid: placements.tos.maxBid,
        color: "#4f46e5",
      },
      {
        name: "Rest of Search",
        bid: placements.ros.maxBid,
        color: "#06b6d4",
      },
      {
        name: "Product Pages",
        bid: placements.pp.maxBid,
        color: "#10b981",
      },
    ],
    [placements]
  );

  const StrategyButton = ({
    value,
    label,
    icon: Icon,
  }: {
    value: Strategy;
    label: string;
    icon: React.ElementType;
  }) => (
    <button
      onClick={() => setStrategy(value)}
      className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
        strategy === value
          ? "bg-indigo-600 text-white shadow-lg shadow-indigo-200"
          : "bg-white text-slate-600 border border-slate-200 hover:border-indigo-300 hover:bg-indigo-50"
      }`}
    >
      <Icon size={18} />
      {label}
    </button>
  );

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
                Amazon PPC BID Optimizer
              </h1>
              <p className="text-sm text-indigo-600 mt-1 font-medium">
                By Consologist.com
              </p>
            </div>
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Real-time calculations
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Section - Inputs */}
          <div className="space-y-6">
            {/* Base Bid Card */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <label className="block text-sm font-semibold text-slate-700 mb-3">
                Base Bid
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <DollarSign size={18} className="text-slate-400" />
                </div>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={baseBid.toFixed(2)}
                  onChange={(e) => handleBaseBidChange(e.target.value)}
                  className="block w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-lg font-semibold text-slate-900 transition-colors"
                  placeholder="0.00"
                />
              </div>
              <p className="mt-2 text-xs text-slate-500">
                This is your baseline bid that all calculations are derived from
              </p>
            </div>

            {/* Bidding Strategy Card */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <label className="block text-sm font-semibold text-slate-700 mb-3">
                Bidding Strategy
              </label>
              <div className="flex flex-wrap gap-3">
                <StrategyButton value="fixed" label="Fixed Bids" icon={Minus} />
                <StrategyButton value="down" label="Down Only" icon={TrendingDown} />
                <StrategyButton value="updown" label="Up and Down" icon={TrendingUp} />
              </div>
              <p className="mt-3 text-xs text-slate-500">
                {strategy === "fixed" && "Bids remain constant with no adjustments"}
                {strategy === "down" && "Bids can only decrease, never increase"}
                {strategy === "updown" && "Bids can increase up to 2x for TOS, 1.5x for ROS/PP"}
              </p>
            </div>

            {/* Placements Table */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-200 bg-slate-50">
                <h3 className="text-sm font-semibold text-slate-700">
                  Placement Modifiers
                </h3>
              </div>
              <div className="divide-y divide-slate-200">
                {(Object.keys(placements) as Placement[]).map((key) => (
                  <div key={key} className="px-6 py-4">
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-medium text-slate-900">
                        {PLACEMENT_LABELS[key]}
                      </span>
                      <span className="text-xs text-slate-500 bg-slate-100 px-2 py-1 rounded">
                        Multiplier: {multipliers[key]}x
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-slate-500 mb-1">
                          Modifier
                        </label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-2 flex items-center pointer-events-none">
                            <Percent size={14} className="text-slate-400" />
                          </div>
                          <input
                            type="number"
                            step="1"
                            value={Math.round(placements[key].modifier)}
                            onChange={(e) => handleModifierChange(key, e.target.value)}
                            className="block w-full pl-7 pr-2 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-slate-500 mb-1">
                          Max Bid
                        </label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-2 flex items-center pointer-events-none">
                            <DollarSign size={14} className="text-slate-400" />
                          </div>
                          <input
                            type="number"
                            step="0.01"
                            min="0"
                            value={placements[key].maxBid.toFixed(2)}
                            onChange={(e) => handleMaxBidChange(key, e.target.value)}
                            className="block w-full pl-7 pr-2 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Section - Visualization */}
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 h-full min-h-[400px]">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-sm font-semibold text-slate-700">
                  Bid Visualization
                </h3>
                <div className="flex items-center gap-4 text-xs">
                  <div className="flex items-center gap-1">
                    <div className="w-3 h-3 rounded bg-indigo-600" />
                    <span className="text-slate-600">TOS</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-3 h-3 rounded bg-cyan-500" />
                    <span className="text-slate-600">ROS</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-3 h-3 rounded bg-emerald-500" />
                    <span className="text-slate-600">PP</span>
                  </div>
                </div>
              </div>
              <div className="h-[350px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={chartData}
                    margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis
                      dataKey="name"
                      tick={{ fill: "#64748b", fontSize: 12 }}
                      axisLine={{ stroke: "#e2e8f0" }}
                      tickLine={false}
                    />
                    <YAxis
                      tick={{ fill: "#64748b", fontSize: 12 }}
                      axisLine={{ stroke: "#e2e8f0" }}
                      tickLine={false}
                      tickFormatter={(value) => `$${value.toFixed(2)}`}
                    />
                    <Tooltip
                       formatter={(value: number | undefined) => [`$${(value || 0).toFixed(2)}`, "Max Bid"]}
                      contentStyle={{
                        backgroundColor: "#fff",
                        border: "1px solid #e2e8f0",
                        borderRadius: "8px",
                        boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                      }}
                    />
                    <ReferenceLine
                      y={baseBid}
                      stroke="#ef4444"
                      strokeDasharray="5 5"
                      strokeWidth={2}
                      label={{
                        value: `Base: $${baseBid.toFixed(2)}`,
                        fill: "#ef4444",
                        fontSize: 12,
                        position: "right",
                      }}
                    />
                    <Bar dataKey="bid" radius={[4, 4, 0, 0]} maxBarSize={80}>
                      {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-4 p-4 bg-slate-50 rounded-lg">
                <h4 className="text-xs font-semibold text-slate-700 mb-2">
                  Calculation Summary
                </h4>
                <div className="space-y-1 text-xs text-slate-600">
                  <p>
                    Formula: Max Bid = Base Bid × (1 + Modifier/100) × Strategy Multiplier
                  </p>
                  <p className="text-slate-400">
                    Current Strategy: {strategy === "fixed" ? "Fixed Bids" : strategy === "down" ? "Down Only" : "Up and Down"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-slate-500">
              &copy; {new Date().getFullYear()} consologist.com
            </p>
            <p className="text-xs text-slate-400">
              Professional Amazon PPC Management Tools
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
