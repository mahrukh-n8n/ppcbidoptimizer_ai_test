'use client';

import React from 'react';
import { STRATEGIES, type BiddingStrategy } from '@/lib/types';

interface BiddingStrategyProps {
  value: BiddingStrategy;
  onChange: (strategy: BiddingStrategy) => void;
  className?: string;
}

export function BiddingStrategy({ value, onChange, className = '' }: BiddingStrategyProps) {
  return (
    <div className={`space-y-2 ${className}`}>
      <div className="text-sm font-medium text-gray-700 text-center">
        Bidding Strategy
      </div>
      <div className="flex gap-2 justify-center">
        {STRATEGIES.map((strategy) => (
          <button
            key={strategy.key}
            onClick={() => onChange(strategy.key)}
            className={`
              px-4 py-2 text-sm font-medium rounded-lg border transition-all duration-200
              ${
                value === strategy.key
                  ? 'bg-indigo-600 text-white border-indigo-600 shadow-md'
                  : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50 hover:border-gray-400'
              }
            `}
          >
            {strategy.name}
          </button>
        ))}
      </div>
      <div className="text-xs text-gray-500 text-center max-w-sm">
        {STRATEGIES.find(s => s.key === value)?.description}
      </div>
    </div>
  );
}