'use client';

import { useMemo, useState } from 'react';
import { PLACEMENTS, STRATEGIES, type PlacementData, type BiddingStrategy } from '@/lib/types';
import { BidCalculator } from '@/lib/currency-utils';
import { BaseBidInput } from '@/app/components/BaseBidInput';
import { BiddingStrategy as BiddingStrategyComponent } from '@/app/components/BiddingStrategy';
import { ModifierTable } from '@/app/components/ModifierTable';
import { BidChart } from '@/app/components/BidChart';

export default function Home() {
  // State management
  const [baseBid, setBaseBid] = useState(0.75);
  const [strategy, setStrategy] = useState<BiddingStrategy>('up-and-down');

  // Initialize placement data
  const [placements, setPlacements] = useState<PlacementData[]>(() =>
    PLACEMENTS.map(placement => ({
      placement,
      modifier: 0,
      maxBid: BidCalculator.calculateMaxBidFromModifier(
        baseBid,
        0,
        strategy,
        placement.abbreviation,
        STRATEGIES
      ),
    }))
  );

  // Memoized calculations - recalculate bids when baseBid, strategy, or modifiers change
  const calculatedPlacements = useMemo(() => {
    return placements.map(placement => ({
      ...placement,
      maxBid: BidCalculator.calculateMaxBidFromModifier(
        baseBid,
        placement.modifier,
        strategy,
        placement.placement.abbreviation,
        STRATEGIES
      ),
    }));
  }, [placements, baseBid, strategy]);

  // Handle placement changes (bidirectional sync)
  const handlePlacementChange = (index: number, updatedPlacement: PlacementData) => {
    const newPlacements = [...placements];
    newPlacements[index] = {
      ...updatedPlacement,
      maxBid: BidCalculator.calculateMaxBidFromModifier(
        baseBid,
        updatedPlacement.modifier,
        strategy,
        updatedPlacement.placement.abbreviation,
        STRATEGIES
      ),
    };
    setPlacements(newPlacements);
  };

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Amazon PPC Bid Optimizer
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Optimize your Amazon advertising bids with placement-specific strategies.
            Adjust modifiers to control bidding across Top of Search, Rest of Search, and Product Pages.
          </p>
        </div>

        {/* Base Bid and Strategy Controls */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="space-y-6">
            <BaseBidInput
              value={baseBid}
              onChange={setBaseBid}
            />
            <BiddingStrategyComponent
              value={strategy}
              onChange={setStrategy}
            />
          </div>
          <div className="flex items-center justify-center">
            <div className="text-center space-y-2">
              <div className="text-2xl font-bold text-indigo-600">
                ${baseBid.toFixed(2)}
              </div>
              <div className="text-sm text-gray-500">
                Current Base Bid
              </div>
              <div className="text-sm text-gray-700 font-medium">
                {STRATEGIES.find(s => s.key === strategy)?.name}
              </div>
            </div>
          </div>
        </div>

        {/* Mobile: Inputs above chart */}
        <div className="block md:hidden space-y-8">
          <ModifierTable
            placements={calculatedPlacements}
            baseBid={baseBid}
            strategy={strategy}
            strategies={STRATEGIES}
            onPlacementChange={handlePlacementChange}
          />
          <BidChart
            placements={calculatedPlacements}
            baseBid={baseBid}
          />
        </div>

        {/* Desktop: Side by side */}
        <div className="hidden md:grid md:grid-cols-2 gap-8">
          <ModifierTable
            placements={calculatedPlacements}
            baseBid={baseBid}
            strategy={strategy}
            strategies={STRATEGIES}
            onPlacementChange={handlePlacementChange}
          />
          <BidChart
            placements={calculatedPlacements}
            baseBid={baseBid}
          />
        </div>

        {/* Usage Instructions */}
        <div className="mt-12 bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-blue-900 mb-4">
            How to Use
          </h3>
          <div className="grid md:grid-cols-3 gap-6 text-sm text-blue-800">
            <div>
              <strong className="block text-blue-900">1. Set Base Bid</strong>
              Enter your baseline bid that will be used for calculations across all placements.
            </div>
            <div>
              <strong className="block text-blue-900">2. Choose Strategy</strong>
              Select from Fixed Bids, Down Only, or Up and Down strategies based on your campaign goals.
            </div>
            <div>
              <strong className="block text-blue-900">3. Adjust Modifiers</strong>
              Fine-tune each placement by adjusting the modifier percentage to optimize performance.
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}