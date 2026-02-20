// Individual placement row with bidirectional sync between modifier and max bid

'use client';

import { useState, useEffect } from 'react';
import type { PlacementType } from '@/types/bid.types';
import { isValidModifier, isValidBid } from '@/utils/validation';

interface PlacementRowProps {
  type: PlacementType;
  name: string;
  modifier: number;
  maxBid: number;
  onModifierChange: (type: PlacementType, value: number) => void;
  onMaxBidChange: (type: PlacementType, value: number) => void;
}

export function PlacementRow({
  type,
  name,
  modifier,
  maxBid,
  onModifierChange,
  onMaxBidChange,
}: PlacementRowProps) {
  // Local state for display during typing
  const [modifierInput, setModifierInput] = useState(modifier.toFixed(1));
  const [maxBidInput, setMaxBidInput] = useState(maxBid.toFixed(2));

  // Sync with prop changes
  useEffect(() => {
    setModifierInput(modifier.toFixed(1));
  }, [modifier]);

  useEffect(() => {
    setMaxBidInput(maxBid.toFixed(2));
  }, [maxBid]);

  // Handle modifier input change
  const handleModifierChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setModifierInput(newValue);

    // Allow intermediate states like empty string or just minus sign
    if (newValue === '' || newValue === '-') {
      return;
    }

    if (isValidModifier(newValue)) {
      onModifierChange(type, parseFloat(newValue));
    }
  };

  // Handle modifier blur (cleanup)
  const handleModifierBlur = () => {
    if (!isValidModifier(modifierInput) || modifierInput === '' || modifierInput === '-') {
      setModifierInput(modifier.toFixed(1));
    } else {
      setModifierInput(parseFloat(modifierInput).toFixed(1));
    }
  };

  // Handle max bid input change
  const handleMaxBidChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setMaxBidInput(newValue);

    // Allow intermediate states
    if (newValue === '' || newValue === '-') {
      return;
    }

    if (isValidBid(newValue)) {
      onMaxBidChange(type, parseFloat(newValue));
    }
  };

  // Handle max bid blur (cleanup)
  const handleMaxBidBlur = () => {
    if (!isValidBid(maxBidInput) || maxBidInput === '' || maxBidInput === '-') {
      setMaxBidInput(maxBid.toFixed(2));
    } else {
      setMaxBidInput(parseFloat(maxBidInput).toFixed(2));
    }
  };

  return (
    <tr className="border-b border-gray-200 last:border-b-0">
      <td className="py-3 px-4 text-sm font-medium text-gray-800">{name}</td>
      <td className="py-3 px-4">
        <div className="relative">
          <input
            type="text"
            value={modifierInput}
            onChange={handleModifierChange}
            onBlur={handleModifierBlur}
            className="w-full pr-8 pl-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm"
            placeholder="0.0"
          />
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm">
            %
          </span>
        </div>
      </td>
      <td className="py-3 px-4">
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm">
            $
          </span>
          <input
            type="text"
            value={maxBidInput}
            onChange={handleMaxBidChange}
            onBlur={handleMaxBidBlur}
            className="w-full pl-8 pr-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm"
            placeholder="0.00"
          />
        </div>
      </td>
    </tr>
  );
}
