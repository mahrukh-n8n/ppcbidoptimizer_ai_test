'use client';

import React from 'react';
import { PlacementData, BiddingStrategy, BiddingStrategyInfo } from '@/lib/types';
import { CurrencyUtils, BidCalculator } from '@/lib/currency-utils';

interface PlacementRowProps {
  placement: PlacementData;
  baseBid: number;
  strategy: BiddingStrategy;
  strategies: BiddingStrategyInfo[];
  onPlacementChange: (updatedPlacement: PlacementData) => void;
  className?: string;
}

export function PlacementRow({
  placement,
  baseBid,
  strategy,
  strategies,
  onPlacementChange,
  className = '',
}: PlacementRowProps) {
  const [modifierInput, setModifierInput] = React.useState(
    CurrencyUtils.formatPercentage(placement.modifier)
  );
  const [maxBidInput, setMaxBidInput] = React.useState(
    CurrencyUtils.formatCurrency(placement.maxBid)
  );

  // Update inputs when placement or external values change
  React.useEffect(() => {
    setModifierInput(CurrencyUtils.formatPercentage(placement.modifier));
    setMaxBidInput(CurrencyUtils.formatCurrency(placement.maxBid));
  }, [placement.modifier, placement.maxBid]);

  const handleModifierChange = (rawValue: string) => {
    setModifierInput(rawValue);
    const parsedValue = CurrencyUtils.parsePercentage(rawValue);

    // Calculate corresponding max bid
    const maxBid = BidCalculator.calculateMaxBidFromModifier(
      baseBid,
      parsedValue,
      strategy,
      placement.placement.abbreviation,
      strategies
    );

    // Update parent with both values
    onPlacementChange({
      ...placement,
      modifier: parsedValue,
      maxBid,
    });
  };

  const handleMaxBidChange = (rawValue: string) => {
    setMaxBidInput(rawValue);
    const parsedValue = CurrencyUtils.parseCurrency(rawValue);

    // Calculate corresponding modifier
    const modifier = BidCalculator.calculateModifierFromMaxBid(
      parsedValue,
      baseBid,
      strategy,
      placement.placement.abbreviation,
      strategies
    );

    // Update parent with both values
    onPlacementChange({
      ...placement,
      modifier,
      maxBid: parsedValue,
    });
  };

  const handleModifierFocus = () => {
    setModifierInput(placement.modifier.toString());
  };

  const handleModifierBlur = () => {
    setModifierInput(CurrencyUtils.formatPercentage(placement.modifier));
  };

  const handleMaxBidFocus = () => {
    setMaxBidInput(placement.maxBid.toString());
  };

  const handleMaxBidBlur = () => {
    setMaxBidInput(CurrencyUtils.formatCurrency(placement.maxBid));
  };

  return (
    <div className={`grid grid-cols-3 gap-4 items-center ${className}`}>
      {/* Placement Name */}
      <div className="text-gray-900 font-medium text-left">
        {placement.placement.abbreviation}
      </div>

      {/* Modifier Input */}
      <div className="space-y-1">
        <input
          type="text"
          value={modifierInput}
          onChange={(e) => handleModifierChange(e.target.value)}
          onFocus={handleModifierFocus}
          onBlur={handleModifierBlur}
          className="w-full px-3 py-1.5 text-sm text-center bg-white border border-gray-300 rounded shadow-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500"
          placeholder="+0.0%"
        />
        <div className="text-xs text-gray-500 text-center">
          Modifier
        </div>
      </div>

      {/* Max Bid Input */}
      <div className="space-y-1">
        <input
          type="text"
          value={maxBidInput}
          onChange={(e) => handleMaxBidChange(e.target.value)}
          onFocus={handleMaxBidFocus}
          onBlur={handleMaxBidBlur}
          className="w-full px-3 py-1.5 text-sm text-center bg-white border border-gray-300 rounded shadow-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 font-mono"
          placeholder="$0.50"
        />
        <div className="text-xs text-gray-500 text-center">
          Max Bid
        </div>
      </div>
    </div>
  );
}