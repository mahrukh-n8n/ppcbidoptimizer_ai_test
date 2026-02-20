// Main container component that orchestrates all bid optimization functionality

'use client';

import { useMemo } from 'react';
import { useBidCalculations } from '@/hooks/useBidCalculations';
import { PLACEMENT_COLORS } from '@/constants/bidding';
import type { ChartDataPoint } from '@/types/bid.types';
import { Header } from './Header';
import { Footer } from './Footer';
import { BaseBidInput } from './BaseBidInput';
import { StrategySelector } from './StrategySelector';
import { PlacementTable } from './PlacementTable';
import { BidChart } from './BidChart';

export function BidOptimizer() {
  const {
    baseBid,
    strategy,
    placements,
    updateBaseBid,
    updateStrategy,
    updateModifier,
    updateMaxBid,
    resetToDefaults,
  } = useBidCalculations();

  // Transform placement data to chart data
  const chartData: ChartDataPoint[] = useMemo(
    () =>
      placements.map((placement) => ({
        name: placement.name,
        bid: placement.maxBid,
        fill: PLACEMENT_COLORS[placement.type],
      })),
    [placements]
  );

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Header />

      <main className="flex-1 container mx-auto px-4 py-8 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Column: Inputs */}
          <div className="space-y-6">
            <BaseBidInput value={baseBid} onChange={updateBaseBid} />

            <StrategySelector
              value={strategy}
              onChange={updateStrategy}
              onReset={resetToDefaults}
            />

            <PlacementTable
              placements={placements}
              onModifierChange={updateModifier}
              onMaxBidChange={updateMaxBid}
            />
          </div>

          {/* Right Column: Chart */}
          <div className="lg:sticky lg:top-8 h-fit">
            <BidChart data={chartData} baseBid={baseBid} />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
