// Table container with 3 placement rows

'use client';

import type { PlacementData, PlacementType } from '@/types/bid.types';
import { PlacementRow } from './PlacementRow';

interface PlacementTableProps {
  placements: PlacementData[];
  onModifierChange: (type: PlacementType, value: number) => void;
  onMaxBidChange: (type: PlacementType, value: number) => void;
}

export function PlacementTable({
  placements,
  onModifierChange,
  onMaxBidChange,
}: PlacementTableProps) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">Placement Bids</h2>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b-2 border-gray-300">
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                Placement
              </th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                Modifier (%)
              </th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                Max Bid ($)
              </th>
            </tr>
          </thead>
          <tbody>
            {placements.map((placement) => (
              <PlacementRow
                key={placement.type}
                type={placement.type}
                name={placement.name}
                modifier={placement.modifier}
                maxBid={placement.maxBid}
                onModifierChange={onModifierChange}
                onMaxBidChange={onMaxBidChange}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
