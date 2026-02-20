'use client';

import React from 'react';
import { PlacementData, BiddingStrategy, BiddingStrategyInfo } from '@/lib/types';
import { PlacementRow } from './PlacementRow';

interface ModifierTableProps {
  placements: PlacementData[];
  baseBid: number;
  strategy: BiddingStrategy;
  strategies: BiddingStrategyInfo[];
  onPlacementChange: (index: number, updatedPlacement: PlacementData) => void;
  className?: string;
}

export function ModifierTable({
  placements,
  baseBid,
  strategy,
  strategies,
  onPlacementChange,
  className = '',
}: ModifierTableProps) {
  return (
    <div className={`bg-white rounded-lg shadow-sm border border-gray-200 p-6 ${className}`}>
      <h3 className="text-lg font-semibold text-gray-900 mb-6 text-center">
        Placement Modifiers
      </h3>

      <div className="space-y-4">
        {/* Header Row */}
        <div className="grid grid-cols-3 gap-4 text-sm font-medium text-gray-500 pb-2 border-b border-gray-200">
          <div>Placement</div>
          <div className="text-center">Bid Adjustment</div>
          <div className="text-center">Calculated Bid</div>
        </div>

        {/* Placement Rows */}
        {placements.map((placement, index) => (
          <PlacementRow
            key={placement.placement.id}
            placement={placement}
            baseBid={baseBid}
            strategy={strategy}
            strategies={strategies}
            onPlacementChange={(updatedPlacement) =>
              onPlacementChange(index, updatedPlacement)
            }
          />
        ))}

        {/* Footer Note */}
        <div className="mt-6 text-xs text-gray-500 text-center border-t border-gray-100 pt-4">
          Adjust modifiers to fine-tune bidding across Amazon placements
        </div>
      </div>
    </div>
  );
}