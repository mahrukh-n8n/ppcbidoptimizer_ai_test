// Strategy selector component with toggle buttons and reset functionality

'use client';

import { RotateCcw } from 'lucide-react';
import type { BiddingStrategy } from '@/types/bid.types';

interface StrategySelectorProps {
  value: BiddingStrategy;
  onChange: (value: BiddingStrategy) => void;
  onReset: () => void;
}

const strategies: { value: BiddingStrategy; label: string }[] = [
  { value: 'FIXED_BIDS', label: 'Fixed Bids' },
  { value: 'DOWN_ONLY', label: 'Down Only' },
  { value: 'UP_AND_DOWN', label: 'Up and Down' },
];

export function StrategySelector({ value, onChange, onReset }: StrategySelectorProps) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <div className="flex justify-between items-center mb-3">
        <label className="block text-sm font-medium text-gray-700">
          Bidding Strategy
        </label>
        <button
          onClick={onReset}
          className="flex items-center gap-2 px-3 py-1.5 text-sm bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors"
          title="Reset to defaults"
        >
          <RotateCcw size={16} />
          Reset
        </button>
      </div>
      <div className="flex flex-col sm:flex-row gap-2">
        {strategies.map((strategy) => (
          <button
            key={strategy.value}
            onClick={() => onChange(strategy.value)}
            className={`flex-1 px-4 py-2 text-sm font-medium rounded-md transition-colors ${
              value === strategy.value
                ? 'bg-indigo-600 text-white'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            {strategy.label}
          </button>
        ))}
      </div>
    </div>
  );
}
