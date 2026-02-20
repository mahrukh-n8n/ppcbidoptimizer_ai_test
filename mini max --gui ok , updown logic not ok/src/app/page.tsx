"use client";

import { useState, useMemo } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ReferenceLine, ResponsiveContainer } from "recharts";
import { Calculator, TrendingUp, TrendingDown, Minus } from "lucide-react";

type Strategy = "fixed" | "down-only" | "up-down";

type Placement = {
  name: string;
  key: "tos" | "ros" | "pp";
  modifier: number;
  maxBid: number;
};

const STRATEGY_MULTIPLIERS: Record<Strategy, Record<string, number>> = {
  "fixed": { tos: 1.0, ros: 1.0, pp: 1.0 },
  "down-only": { tos: 1.0, ros: 1.0, pp: 1.0 },
  "up-down": { tos: 2.0, ros: 1.5, pp: 1.5 },
};

const PLACEMENTS: Placement[] = [
  { name: "Top of Search", key: "tos", modifier: 0, maxBid: 0 },
  { name: "Rest of Search", key: "ros", modifier: 0, maxBid: 0 },
  { name: "Product Pages", key: "pp", modifier: 0, maxBid: 0 },
];

export default function Home() {
  const [baseBid, setBaseBid] = useState<number>(1.0);
  const [strategy, setStrategy] = useState<Strategy>("fixed");
  const [placements, setPlacements] = useState<Placement[]>(PLACEMENTS);

  const strategyMultipliers = useMemo(() => STRATEGY_MULTIPLIERS[strategy], [strategy]);

  const calculateMaxBid = (modifier: number): number => {
    return baseBid * (1 + modifier / 100) * strategyMultipliers.tos;
  };

  const calculateModifier = (maxBid: number): number => {
    if (baseBid === 0 || strategyMultipliers.tos === 0) return 0;
    return ((maxBid / (baseBid * strategyMultipliers.tos)) - 1) * 100;
  };

  const handleModifierChange = (index: number, modifier: number) => {
    const newPlacements = [...placements];
    newPlacements[index].modifier = modifier;
    newPlacements[index].maxBid = calculateMaxBid(modifier);
    setPlacements(newPlacements);
  };

  const handleMaxBidChange = (index: number, maxBid: number) => {
    const newPlacements = [...placements];
    newPlacements[index].maxBid = maxBid;
    newPlacements[index].modifier = calculateModifier(maxBid);
    setPlacements(newPlacements);
  };

  const chartData = placements.map((p) => ({
    name: p.name,
    bid: Number(p.maxBid.toFixed(2)),
    baseBid: Number(baseBid.toFixed(2)),
  }));

  const currentYear = new Date().getFullYear();

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-600 rounded-lg">
              <Calculator className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Amazon PPC BID Optimizer</h1>
              <p className="text-sm text-slate-500">By Consologist.com</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <h2 className="text-lg font-semibold text-slate-900 mb-4">Base Bid</h2>
              <div>
                <label className="block text-sm font-medium text-slate-600 mb-2">
                  Base Bid Amount ($)
                </label>
                <input
                  type="number"
                  value={baseBid}
                  onChange={(e) => setBaseBid(Number(e.target.value) || 0)}
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-lg font-semibold text-slate-900"
                  placeholder="0.00"
                  step="0.01"
                  min="0"
                />
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <h2 className="text-lg font-semibold text-slate-900 mb-4">Bidding Strategy</h2>
              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => setStrategy("fixed")}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium transition-all ${
                    strategy === "fixed"
                      ? "bg-indigo-600 text-white shadow-md"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  <Minus className="w-4 h-4" />
                  Fixed Bids
                </button>
                <button
                  onClick={() => setStrategy("down-only")}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium transition-all ${
                    strategy === "down-only"
                      ? "bg-indigo-600 text-white shadow-md"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  <TrendingDown className="w-4 h-4" />
                  Down Only
                </button>
                <button
                  onClick={() => setStrategy("up-down")}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium transition-all ${
                    strategy === "up-down"
                      ? "bg-indigo-600 text-white shadow-md"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  <TrendingUp className="w-4 h-4" />
                  Up and Down
                </button>
              </div>
              <p className="mt-3 text-sm text-slate-500">
                {strategy === "fixed" && "All placements use base bid (Multiplier: 1.0)"}
                {strategy === "down-only" && "All placements use base bid (Multiplier: 1.0)"}
                {strategy === "up-down" && "TOS: 2.0x, ROS/PP: 1.5x multipliers applied"}
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <h2 className="text-lg font-semibold text-slate-900 mb-4">Placement Modifiers</h2>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-slate-200">
                      <th className="text-left py-3 px-2 text-sm font-medium text-slate-600">Placement</th>
                      <th className="text-left py-3 px-2 text-sm font-medium text-slate-600">Modifier (%)</th>
                      <th className="text-left py-3 px-2 text-sm font-medium text-slate-600">Max Bid ($)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {placements.map((placement, index) => (
                      <tr key={placement.key} className="border-b border-slate-100 last:border-0">
                        <td className="py-3 px-2 font-medium text-slate-900">{placement.name}</td>
                        <td className="py-3 px-2">
                          <input
                            type="number"
                            value={placement.modifier}
                            onChange={(e) => handleModifierChange(index, Number(e.target.value) || 0)}
                            className="w-24 px-3 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-slate-900"
                            step="1"
                          />
                        </td>
                        <td className="py-3 px-2">
                          <input
                            type="number"
                            value={placement.maxBid}
                            onChange={(e) => handleMaxBidChange(index, Number(e.target.value) || 0)}
                            className="w-24 px-3 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-slate-900"
                            step="0.01"
                            min="0"
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <h2 className="text-lg font-semibold text-slate-900 mb-4">Bid Visualization</h2>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} barCategoryGap="20%">
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis 
                    dataKey="name" 
                    tick={{ fill: "#64748b", fontSize: 12 }}
                    tickLine={false}
                  />
                  <YAxis 
                    tick={{ fill: "#64748b", fontSize: 12 }}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(value) => `$${value.toFixed(2)}`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#fff",
                      border: "1px solid #e2e8f0",
                      borderRadius: "8px",
                      boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                    }}
                    formatter={(value) => [`$${Number(value).toFixed(2)}`, "Max Bid"]}
                  />
                  <ReferenceLine
                    y={baseBid}
                    stroke="#ef4444"
                    strokeDasharray="5 5"
                    label={{
                      value: "Base Bid",
                      position: "right",
                      fill: "#ef4444",
                      fontSize: 12,
                    }}
                  />
                  <Bar dataKey="bid" fill="#4f46e5" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 p-4 bg-slate-50 rounded-lg">
              <h3 className="text-sm font-medium text-slate-700 mb-2">Summary</h3>
              <div className="space-y-1 text-sm text-slate-600">
                {placements.map((p) => (
                  <div key={p.key} className="flex justify-between">
                    <span>{p.name}:</span>
                    <span className="font-semibold text-slate-900">${p.maxBid.toFixed(2)}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="bg-white border-t border-slate-200 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <p className="text-center text-sm text-slate-500">
            © {currentYear} consologist.com
          </p>
        </div>
      </footer>
    </div>
  );
}
