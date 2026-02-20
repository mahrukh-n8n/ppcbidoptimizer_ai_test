import { useState, useMemo } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";
import {
  ShoppingCart2,
  ShoppingBag,
  Percent,
  ArrowUp,
  ArrowDown,
  ArrowUpDown,
  ChevronDown,
} from "lucide-react";

const placements = [
  { name: "Top of Search", id: "topOfSearch" },
  { name: "Rest of Search", id: "restOfSearch" },
  { name: "Product Pages", id: "productPages" },
];

const strategies = [
  { label: "Fixed Bids", id: "fixed", multiplier: 1.0 },
  { label: "Down Only", id: "down", multiplier: 1.0 },
  { label: "Up and Down", id: "upDown", multiplier: 2.0 },
];

const strategyMultipliers = {
  topOfSearch: 2.0,
  restOfSearch: 1.5,
  productPages: 1.5,
};

export default function BidOptimizer() {
  const [baseBid, setBaseBid] = useState("");
  const [modifiers, setModifiers] = useState({
    topOfSearch: "",
    restOfSearch: "",
    productPages: "",
  });
  const [maxBids, setMaxBids] = useState({
    topOfSearch: "",
    restOfSearch: "",
    productPages: "",
  });
  const [selectedStrategy, setSelectedStrategy] = useState("fixed");

  const baseBidValue = parseFloat(baseBid) || 0;
  const placementValues = useMemo(() => {
    return placements.map((placement) => {
      const modifierValue = parseFloat(modifiers[placement.id]) || 0;
      const strategyMultiplier = selectedStrategy === "upDown" ? strategyMultipliers[placement.id] : 1.0;
      const calculatedMaxBid = baseBidValue * (1 + modifierValue / 100) * strategyMultiplier;
      const currentMaxBid = parseFloat(maxBids[placement.id]) || 0;

      return {
        ...placement,
        modifier: modifierValue,
        calculatedMaxBid: calculatedMaxBid,
        maxBid: currentMaxBid || calculatedMaxBid,
      };
    });
  }, [baseBid, modifiers, maxBids, selectedStrategy]);

  const handleModifierChange = (placementId: string, value: string) => {
    const modifierValue = parseFloat(value) || 0;
    const placement = placements.find((p) => p.id === placementId);
    if (!placement) return;

    const strategyMultiplier = selectedStrategy === "upDown" ? strategyMultipliers[placementId] : 1.0;
    const calculatedMaxBid = baseBidValue * (1 + modifierValue / 100) * strategyMultiplier;

    setModifiers((prev) => ({ ...prev, [placementId]: value }));
    setMaxBids((prev) => ({ ...prev, [placementId]: calculatedMaxBid.toString() }));
  };

  const handleMaxBidChange = (placementId: string, value: string) => {
    const maxBidValue = parseFloat(value) || 0;
    const placement = placements.find((p) => p.id === placementId);
    if (!placement) return;

    const strategyMultiplier = selectedStrategy === "upDown" ? strategyMultipliers[placementId] : 1.0;
    const modifier = ((maxBidValue / (baseBidValue * strategyMultiplier)) - 1) * 100;

    setModifiers((prev) => ({ ...prev, [placementId]: modifier.toString() }));
    setMaxBids((prev) => ({ ...prev, [placementId]: value }));
  };

  const handleStrategyChange = (strategyId: string) => {
    setSelectedStrategy(strategyId);

    const updatedModifiers = { ...modifiers };
    const updatedMaxBids = { ...maxBids };

    placements.forEach((placement) => {
      const strategyMultiplier = strategyId === "upDown" ? strategyMultipliers[placement.id] : 1.0;
      const currentModifier = parseFloat(modifiers[placement.id]) || 0;
      const calculatedMaxBid = baseBidValue * (1 + currentModifier / 100) * strategyMultiplier;

      updatedMaxBids[placement.id] = calculatedMaxBid.toString();
    });

    setMaxBids(updatedMaxBids);
  };

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <header className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          Amazon PPC BID Optimizer
        </h1>
        <p className="text-lg text-gray-600">
          By Consologist.com
        </p>
      </header>

      <main className="max-w-6xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <section className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Base Bid ($)
                  <span className="text-sm text-gray-500">(Anchor for calculations)</span>
                </label>
                <input
                  type="number"
                  value={baseBid}
                  onChange={(e) => setBaseBid(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  placeholder="Enter base bid"
                />
              </div>

              <div className="space-y-4">
                {placements.map((placement) => (
                  <div key={placement.id} className="border-t pt-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-2">
                        <span className="text-sm font-medium text-gray-900">
                          {placement.name}
                        </span>
                        <span className="text-xs text-gray-500">
                          {placement.name === "Top of Search" && "⚡"}
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                      <div className="col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Modifier (%)
                          <span className="text-xs text-gray-500">(Increase/Decrease)</span>
                        </label>
                        <input
                          type="number"
                          value={modifiers[placement.id]}
                          onChange={(e) => handleModifierChange(placement.id, e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                          placeholder="0"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Max Bid ($)
                          <span className="text-xs text-gray-500">(Final bid)</span>
                        </label>
                        <input
                          type="number"
                          value={maxBids[placement.id]}
                          onChange={(e) => handleMaxBidChange(placement.id, e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                          placeholder="0"
                        </input>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-4 border-t">
                <div className="flex items-center space-x-3 mb-4">
                  <span className="text-sm font-medium text-gray-700">
                    Bidding Strategy:
                  </span>
                  <div className="flex space-x-2">
                    {strategies.map((strategy) => (
                      <button
                        key={strategy.id}
                        onClick={() => handleStrategyChange(strategy.id)}
                        className={`px-4 py-2 rounded-lg border transition-colors ${
                          selectedStrategy === strategy.id
                            ? "bg-indigo-600 text-white border-indigo-600"
                            : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
                        }`}
                      >
                        {strategy.label}
                      </button>
                    ))}
                  </div>
                </div>
              </u003c/div>
            </div>
          </section>

          <section className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-lg p-6 h-full">
              <div className="mb-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-3">
                  Bid Visualization
                </h2>
                <p className="text-sm text-gray-600 mb-4">
                  Visual representation of potential bids across placements
                </p>
                <div className="relative h-64">
                  {baseBidValue > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={placementValues.map((p) => ({
                          name: p.name,
                          bid: p.maxBid,
                        }))}
                        margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                      >
                        <CartesianGrid strokeDasharray="3 3" ></CartesianGrid>
                        <XAxis dataKey="name" ></XAxis>
                        <YAxis ></YAxis>
                        <Tooltip ></Tooltip>
                        <ReferenceLine y={baseBidValue} stroke="red" strokeDasharray="5 5" label={{ value: `Base Bid: $${baseBidValue}`, position: "top", fill: "red" }} ></ReferenceLine>
                        <Bar dataKey="bid" fill="#4f46e5" ></Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="flex items-center justify-center h-full text-gray-400 text-center">
                      <div>
                        <p className="text-sm mb-2">
                          Enter a base bid to see the visualization
                        </p>
                        <div className="flex items-center justify-center">
                          <ShoppingCart2 className="w-8 h-8 text-gray-200" />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                {placementValues.map((placement) => (
                  <div key={placement.id} className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-900">
                        {placement.name}
                      </span>
                      <span className="text-xs text-gray-500">
                        {placement.name === "Top of Search" && "⚡"}
                      </span>
                    </div>
                    <div className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Modifier:</span>
                        <span className="font-medium text-gray-900">
                          {placement.modifier.toFixed(2)}%
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Max Bid:</span>
                        <span className="font-medium text-indigo-600">
                          ${placement.maxBid.toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      </main>

      <footer className="mt-12 py-8 text-center text-gray-500">
        <p className="text-sm">
          © {new Date().getFullYear()} consologist.com
        </p>
      </footer>
    </div>
  );
}