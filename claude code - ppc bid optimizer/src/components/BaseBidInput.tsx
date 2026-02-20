// Base bid input component

'use client';

import { useState, useEffect } from 'react';
import { isValidBid } from '@/utils/validation';

interface BaseBidInputProps {
  value: number;
  onChange: (value: number) => void;
}

export function BaseBidInput({ value, onChange }: BaseBidInputProps) {
  const [inputValue, setInputValue] = useState(value.toFixed(2));

  // Sync with prop changes
  useEffect(() => {
    setInputValue(value.toFixed(2));
  }, [value]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setInputValue(newValue);

    if (isValidBid(newValue) && newValue !== '') {
      onChange(parseFloat(newValue));
    }
  };

  const handleBlur = () => {
    if (!isValidBid(inputValue) || inputValue === '') {
      setInputValue(value.toFixed(2));
    } else {
      setInputValue(parseFloat(inputValue).toFixed(2));
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <label htmlFor="base-bid" className="block text-sm font-medium text-gray-700 mb-2">
        Base Bid
      </label>
      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">$</span>
        <input
          id="base-bid"
          type="text"
          value={inputValue}
          onChange={handleChange}
          onBlur={handleBlur}
          className="w-full pl-8 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-base"
          placeholder="0.00"
        />
      </div>
      <p className="mt-2 text-sm text-gray-500">Primary bid serving as calculation baseline</p>
    </div>
  );
}
