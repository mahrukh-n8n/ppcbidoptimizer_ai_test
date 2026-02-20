"use client";

import React, { useState, useEffect, useCallback } from "react";

export interface BaseBidInputProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  placeholder?: string;
  disabled?: boolean;
}

export function BaseBidInput({
  value,
  onChange,
  min = 0,
  max = 10000,
  step = 0.01,
  placeholder = "1.00",
  disabled = false,
}: BaseBidInputProps): React.ReactElement {
  // Internal state for input value (string to handle intermediate states)
  const [inputValue, setInputValue] = useState<string>("");
  const [isFocused, setIsFocused] = useState<boolean>(false);

  // Sync internal value with prop value
  useEffect(() => {
    if (!isFocused) {
      // Format to 2 decimal places when not focused
      setInputValue(value === 0 ? "" : value.toFixed(2));
    }
  }, [value, isFocused]);

  // Validate and parse input value
  const parseAndValidateValue = useCallback(
    (rawValue: string): number => {
      // Remove any non-numeric characters except decimal point and minus
      const cleaned = rawValue.replace(/[^0-9.-]/g, "");

      // Handle empty string
      if (cleaned === "" || cleaned === ".") {
        return 0;
      }

      // Handle multiple decimal points - keep only first
      const parts = cleaned.split(".");
      const sanitized =
        parts.length > 2 ? parts[0] + "." + parts.slice(1).join("") : cleaned;

      // Parse to float
      let numValue = parseFloat(sanitized);

      // Handle NaN
      if (isNaN(numValue)) {
        return 0;
      }

      // Clamp to min/max
      numValue = Math.max(min, Math.min(max, numValue));

      // Round to step precision (2 decimal places)
      const multiplier = 1 / step;
      numValue = Math.round(numValue * multiplier) / multiplier;

      return numValue;
    },
    [min, max, step]
  );

  // Handle input change
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const rawValue = e.target.value;

    // Allow empty string for user experience
    if (rawValue === "" || rawValue === ".") {
      setInputValue(rawValue);
      onChange(0);
      return;
    }

    // Prevent negative sign
    if (rawValue.includes("-")) {
      return;
    }

    // Update internal state for display
    setInputValue(rawValue);

    // Parse and validate, then call onChange
    const validatedValue = parseAndValidateValue(rawValue);
    onChange(validatedValue);
  };

  // Handle focus
  const handleFocus = (): void => {
    setIsFocused(true);
    // When focusing, show raw value without formatting
    if (value === 0) {
      setInputValue("");
    } else {
      setInputValue(value.toString());
    }
  };

  // Handle blur - format to 2 decimal places
  const handleBlur = (): void => {
    setIsFocused(false);

    // Format to 2 decimal places
    const formatted = value === 0 ? "" : value.toFixed(2);
    setInputValue(formatted);
  };

  // Handle key down to prevent negative sign
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>): void => {
    // Prevent minus key
    if (e.key === "-" || e.key === "Subtract") {
      e.preventDefault();
    }
  };

  // Handle paste - filter out non-numeric characters
  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>): void => {
    e.preventDefault();
    const pastedText = e.clipboardData.getData("text");
    const cleaned = pastedText.replace(/[^0-9.]/g, "");

    if (cleaned) {
      const validatedValue = parseAndValidateValue(cleaned);
      onChange(validatedValue);
      setInputValue(validatedValue === 0 ? "" : validatedValue.toString());
    }
  };

  return (
    <div className="space-y-2">
      <label
        htmlFor="base-bid-input"
        className="block text-sm font-medium text-slate-700"
      >
        Base Bid ($)
      </label>
      <input
        id="base-bid-input"
        type="number"
        min={min}
        max={max}
        step={step}
        value={inputValue}
        onChange={handleChange}
        onFocus={handleFocus}
        onBlur={handleBlur}
        onKeyDown={handleKeyDown}
        onPaste={handlePaste}
        placeholder={placeholder}
        disabled={disabled}
        data-testid="base-bid-input"
        className={`
          w-full px-3 py-2 
          bg-white 
          border border-slate-300 hover:border-slate-400
          rounded-md 
          text-slate-900 
          placeholder:text-slate-400
          transition-colors duration-200
          focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500
          focus:outline-none
          disabled:bg-slate-100 disabled:text-slate-500 disabled:cursor-not-allowed
          ${isFocused ? "ring-2 ring-indigo-500 border-indigo-500" : ""}
        `}
      />
    </div>
  );
}

export default BaseBidInput;
