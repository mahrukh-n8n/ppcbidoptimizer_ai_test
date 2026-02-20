'use client';

import React from 'react';
import { CurrencyUtils } from '@/lib/currency-utils';

interface BaseBidInputProps {
  value: number;
  onChange: (value: number) => void;
  className?: string;
}

export function BaseBidInput({ value, onChange, className = '' }: BaseBidInputProps) {
  const [inputValue, setInputValue] = React.useState(CurrencyUtils.formatCurrency(value));

  React.useEffect(() => {
    setInputValue(CurrencyUtils.formatCurrency(value));
  }, [value]);

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = event.target.value;
    setInputValue(rawValue);

    // Only update parent if it's a valid currency amount
    const parsedValue = CurrencyUtils.parseCurrency(rawValue);
    if (parsedValue >= 0) {
      onChange(parsedValue);
    }
  };

  const handleFocus = (event: React.FocusEvent<HTMLInputElement>) => {
    // On focus, show the raw number for easier editing
    setInputValue(value.toString());
  };

  const handleBlur = () => {
    // On blur, format back to currency
    setInputValue(CurrencyUtils.formatCurrency(value));
  };

  return (
    <div className={`relative ${className}`}>
      <input
        type="text"
        value={inputValue}
        onChange={handleInputChange}
        onFocus={handleFocus}
        onBlur={handleBlur}
        className="w-full px-3 py-2 text-lg font-medium text-center bg-white border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
        placeholder="$0.50"
      />
      <div className="mt-1 text-xs text-gray-500 text-center">
        Base Bid
      </div>
    </div>
  );
}