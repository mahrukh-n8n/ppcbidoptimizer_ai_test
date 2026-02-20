"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import { BaseBidInput } from "./BaseBidInput";
import { PlacementRow } from "./PlacementRow";
import { BidChart } from "./BidChart";
import { calculateMaxBidWithMultiplier, calculateModifierFromMaxBid } from "../lib/calculations";
import { Strategy, STRATEGIES } from "../lib/strategies";

// Map internal strategy IDs to config keys
const STRATEGY_MAP: Record<string, Strategy> = {
  fixed: "fixed",
  downOnly: "down_only",
  upAndDown: "up_and_down",
};

// Button rendering config
const STRATEGY_BUTTONS: { id: keyof typeof STRATEGY_MAP; label: string }[] = [
  { id: "fixed", label: "Fixed Bids" },
  { id: "downOnly", label: "Down Only" },
  { id: "upAndDown", label: "Up and Down" },
];

type StrategyId = keyof typeof STRATEGY_MAP;

interface PlacementState {
  modifier: number;
  maxBid: number;
}

export function BidCalculator(): React.ReactElement {
  const [baseBid, setBaseBid] = useState<number>(1.00);
  const [strategyId, setStrategyId] = useState<StrategyId>("fixed");
  const [placements, setPlacements] = useState<{
    TOS: PlacementState;
    ROS: PlacementState;
    PP: PlacementState;
  }>({
    TOS: { modifier: 0, maxBid: 1.00 },
    ROS: { modifier: 0, maxBid: 1.00 },
    PP: { modifier: 0, maxBid: 1.00 },
  });

  // Get the current strategy config
  const currentStrategy = useMemo(() => 
    STRATEGIES[STRATEGY_MAP[strategyId]], 
    [strategyId]
  );

  // Get current multipliers
  const currentMultipliers = currentStrategy.multipliers;

  // Recalculate all max bids when strategy or baseBid changes
  // Keep modifiers unchanged, apply new multipliers
  const recalculateMaxBidWithMultipliers = useCallback(() => {
    const placementKeys: Array<keyof typeof placements> = ['TOS', 'ROS', 'PP'];
    
    setPlacements(prev => {
      const newPlacements = { ...prev };
      
      placementKeys.forEach(key => {
        const multiplier = currentMultipliers[key];
        const { modifier } = prev[key];
        const newMaxBid = calculateMaxBidWithMultiplier(baseBid, modifier, multiplier);
        newPlacements[key] = { ...prev[key], maxBid: newMaxBid };
      });
      
      return newPlacements;
    });
  }, [baseBid, currentMultipliers]);

  // Recalculate when strategy changes
  useEffect(() => {
    recalculateMaxBidWithMultipliers();
  }, [strategyId, recalculateMaxBidWithMultipliers]);

  // Also recalculate when baseBid changes
  useEffect(() => {
    recalculateMaxBidWithMultipliers();
  }, [baseBid, recalculateMaxBidWithMultipliers]);

  const handleModifierChange = (placementKey: string, value: number): void => {
    setPlacements((prev) => {
      const newPlacements = {
        ...prev,
        [placementKey]: { ...prev[placementKey as keyof typeof prev], modifier: value },
      };
      
      // Recalculate maxBid for this placement
      const placement = placementKey as keyof typeof currentMultipliers;
      const multiplier = currentMultipliers[placement];
      const newMaxBid = calculateMaxBidWithMultiplier(baseBid, value, multiplier);
      newPlacements[placementKey as keyof typeof newPlacements].maxBid = newMaxBid;
      
      return newPlacements;
    });
  };

  const handleMaxBidChange = (placementKey: string, value: number): void => {
    setPlacements((prev) => {
      const placement = placementKey as keyof typeof currentMultipliers;
      const multiplier = currentMultipliers[placement];
      
      // Calculate the new modifier from the new maxBid value (reverse calculation)
      const newModifier = calculateModifierFromMaxBid(baseBid, value, multiplier);
      
      return {
        ...prev,
        [placementKey]: { 
          ...prev[placementKey as keyof typeof prev], 
          maxBid: value,
          modifier: newModifier,
        },
      };
    });
  };

  const handleStrategyChange = (newStrategy: StrategyId): void => {
    setStrategyId(newStrategy);
  };

  return (
    <div className="w-full h-full">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 min-h-0">
        {/* Left Column - Inputs */}
        <div className="flex flex-col min-h-0 space-y-4">
          {/* Base Bid Section */}
          <div className="bg-white rounded-lg shadow-md p-5">
            <h2 className="text-lg font-semibold text-slate-900 mb-4">
              Base Bid
            </h2>
            <BaseBidInput
              value={baseBid}
              onChange={setBaseBid}
              placeholder="1.00"
            />
            {/* Debug display for verification */}
            <div className="mt-3 text-sm text-slate-500">
              Current: ${baseBid.toFixed(2)}
            </div>
          </div>

          {/* Strategy Toggle Section */}
          <div className="bg-white rounded-lg shadow-md p-5">
            <h2 className="text-lg font-semibold text-slate-900 mb-4">
              Bid Strategy
            </h2>
            <div className="grid grid-cols-3 gap-2">
              {STRATEGY_BUTTONS.map((btn) => (
                <button
                  key={btn.id}
                  onClick={() => handleStrategyChange(btn.id)}
                  className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                    strategyId === btn.id
                      ? "bg-indigo-600 text-white"
                      : "bg-white text-slate-700 border border-slate-300 hover:bg-slate-50 hover:border-indigo-300 hover:text-indigo-600"
                  }`}
                >
                  {btn.label}
                </button>
              ))}
            </div>
            {/* Strategy Description */}
            <div className="mt-3 text-sm text-slate-600">
              {currentStrategy.description}
            </div>
            {/* Multiplier Display */}
            <div className="mt-2 text-xs text-slate-500 flex gap-4">
              <span>TOS: {currentMultipliers.TOS}x</span>
              <span>ROS: {currentMultipliers.ROS}x</span>
              <span>PP: {currentMultipliers.PP}x</span>
            </div>
          </div>

          {/* Placement Rows Section */}
          <div className="bg-white rounded-lg shadow-md p-5">
            <h2 className="text-lg font-semibold text-slate-900 mb-2">
              Placement Modifiers
            </h2>
            <p className="text-sm text-slate-600 mb-4">
              Set modifiers and max bids for each placement
            </p>
            <div className="space-y-4">
              <PlacementRow
                placement="Top of Search"
                abbreviation="TOS"
                modifier={placements.TOS.modifier}
                maxBid={placements.TOS.maxBid}
                baseBid={baseBid}
                onModifierChange={(v) => handleModifierChange("TOS", v)}
                onMaxBidChange={(v) => handleMaxBidChange("TOS", v)}
              />
              <PlacementRow
                placement="Rest of Search"
                abbreviation="ROS"
                modifier={placements.ROS.modifier}
                maxBid={placements.ROS.maxBid}
                baseBid={baseBid}
                onModifierChange={(v) => handleModifierChange("ROS", v)}
                onMaxBidChange={(v) => handleMaxBidChange("ROS", v)}
              />
              <PlacementRow
                placement="Product Pages"
                abbreviation="PP"
                modifier={placements.PP.modifier}
                maxBid={placements.PP.maxBid}
                baseBid={baseBid}
                onModifierChange={(v) => handleModifierChange("PP", v)}
                onMaxBidChange={(v) => handleMaxBidChange("PP", v)}
              />
            </div>
          </div>
        </div>

        {/* Right Column - Chart */}
        <div className="flex flex-col min-h-0">
          <div className="bg-white rounded-lg shadow-md p-5 h-full min-h-[350px] flex-1">
            <h2 className="text-lg font-semibold text-slate-900 mb-4">
              Bid Visualization
            </h2>
            <BidChart
              baseBid={baseBid}
              placements={{
                TOS: { maxBid: placements.TOS.maxBid },
                ROS: { maxBid: placements.ROS.maxBid },
                PP: { maxBid: placements.PP.maxBid },
              }}
            />

            {/* Base Bid Reference Line Indicator - removed, now shown in chart */}
          </div>
        </div>
      </div>
    </div>
  );
}

export default BidCalculator;
