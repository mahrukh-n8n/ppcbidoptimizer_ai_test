"use client";

import React, { useState, useEffect } from "react";

export interface PlacementRowProps {
  placement: "Top of Search" | "Rest of Search" | "Product Pages";
  abbreviation: "TOS" | "ROS" | "PP";
  modifier: number;
  maxBid: number;
  baseBid: number;
  onModifierChange: (value: number) => void;
  onMaxBidChange: (value: number) => void;
}

// Abbreviation badge colors
const abbreviationColors: Record<string, string> = {
  TOS: "bg-indigo-100 text-indigo-700",
  ROS: "bg-blue-100 text-blue-700",
  PP: "bg-emerald-100 text-emerald-700",
};

export function PlacementRow({
  placement,
  abbreviation,
  modifier,
  maxBid,
  baseBid,
  onModifierChange,
  onMaxBidChange,
}: PlacementRowProps): React.ReactElement {
  // Internal state for modifier input (string to handle intermediate states)
  const [modifierValue, setModifierValue] = useState<string>("");
  const [maxBidValue, setMaxBidValue] = useState<string>("");
  const [modifierFocused, setModifierFocused] = useState<boolean>(false);
  const [maxBidFocused, setMaxBidFocused] = useState<boolean>(false);
  const [modifierError, setModifierError] = useState<string>("");
  const [maxBidError, setMaxBidError] = useState<string>("");

  // Sync modifier internal value with prop
  useEffect(() => {
    if (!modifierFocused) {
      setModifierValue(modifier === 0 ? "" : modifier.toString());
    }
  }, [modifier, modifierFocused]);

  // Sync maxBid internal value with prop
  useEffect(() => {
    if (!maxBidFocused) {
      setMaxBidValue(maxBid === 0 ? "" : maxBid.toFixed(2));
    }
  }, [maxBid, maxBidFocused]);

  // Validate and parse modifier value
  const parseModifierValue = (rawValue: string): number => {
    const cleaned = rawValue.replace(/[^0-9.-]/g, "");

    if (cleaned === "" || cleaned === "-") {
      return 0;
    }

    let numValue = parseFloat(cleaned);

    if (isNaN(numValue)) {
      return 0;
    }

    // Clamp to 0-1000 range
    numValue = Math.max(0, Math.min(1000, numValue));

    // Round to whole number (no decimals for percentage)
    return Math.round(numValue);
  };

  // Validate and parse max bid value
  const parseMaxBidValue = (rawValue: string): number => {
    const cleaned = rawValue.replace(/[^0-9.-]/g, "");

    if (cleaned === "" || cleaned === ".") {
      return 0;
    }

    // Handle multiple decimal points
    const parts = cleaned.split(".");
    const sanitized =
      parts.length > 2 ? parts[0] + "." + parts.slice(1).join("") : cleaned;

    let numValue = parseFloat(sanitized);

    if (isNaN(numValue)) {
      return 0;
    }

    // Clamp to 0 minimum
    numValue = Math.max(0, numValue);

    // Round to 2 decimal places
    numValue = Math.round(numValue * 100) / 100;

    return numValue;
  };

  // Handle modifier change
  const handleModifierChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ): void => {
    const rawValue = e.target.value;

    // Allow empty string
    if (rawValue === "" || rawValue === "-") {
      setModifierValue(rawValue);
      onModifierChange(0);
      return;
    }

    // Prevent negative sign
    if (rawValue.includes("-")) {
      return;
    }

    setModifierValue(rawValue);

    const validatedValue = parseModifierValue(rawValue);
    onModifierChange(validatedValue);

    // Validate range
    if (validatedValue > 1000) {
      setModifierError("Maximum is 1000%");
    } else {
      setModifierError("");
    }
  };

  // Handle max bid change
  const handleMaxBidChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const rawValue = e.target.value;

    // Allow empty string
    if (rawValue === "" || rawValue === ".") {
      setMaxBidValue(rawValue);
      onMaxBidChange(0);
      return;
    }

    // Prevent negative sign
    if (rawValue.includes("-")) {
      return;
    }

    setMaxBidValue(rawValue);

    const validatedValue = parseMaxBidValue(rawValue);
    onMaxBidChange(validatedValue);

    // Validate negative
    if (validatedValue < 0) {
      setMaxBidError("Cannot be negative");
    } else {
      setMaxBidError("");
    }
  };

  // Handle modifier blur
  const handleModifierBlur = (): void => {
    setModifierFocused(false);
    const validatedValue = parseModifierValue(modifierValue);
    setModifierValue(validatedValue === 0 ? "" : validatedValue.toString());
  };

  // Handle max bid blur
  const handleMaxBidBlur = (): void => {
    setMaxBidFocused(false);
    const validatedValue = parseMaxBidValue(maxBidValue);
    setMaxBidValue(validatedValue === 0 ? "" : validatedValue.toFixed(2));
  };

  // Handle modifier focus
  const handleModifierFocus = (): void => {
    setModifierFocused(true);
    setModifierValue(modifier === 0 ? "" : modifier.toString());
  };

  // Handle max bid focus
  const handleMaxBidFocus = (): void => {
    setMaxBidFocused(true);
    setMaxBidValue(maxBid === 0 ? "" : maxBid.toString());
  };

  // Handle modifier key down
  const handleModifierKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>
  ): void => {
    if (e.key === "-" || e.key === "Subtract" || e.key === "+") {
      e.preventDefault();
    }
  };

  // Handle max bid key down
  const handleMaxBidKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>
  ): void => {
    if (e.key === "-" || e.key === "Subtract" || e.key === "+") {
      e.preventDefault();
    }
  };

  // Handle modifier paste
  const handleModifierPaste = (e: React.ClipboardEvent<HTMLInputElement>): void => {
    e.preventDefault();
    const pastedText = e.clipboardData.getData("text");
    const cleaned = pastedText.replace(/[^0-9.]/g, "");

    if (cleaned) {
      const validatedValue = parseModifierValue(cleaned);
      onModifierChange(validatedValue);
      setModifierValue(validatedValue === 0 ? "" : validatedValue.toString());
    }
  };

  // Handle max bid paste
  const handleMaxBidPaste = (e: React.ClipboardEvent<HTMLInputElement>): void => {
    e.preventDefault();
    const pastedText = e.clipboardData.getData("text");
    const cleaned = pastedText.replace(/[^0-9.]/g, "");

    if (cleaned) {
      const validatedValue = parseMaxBidValue(cleaned);
      onMaxBidChange(validatedValue);
      setMaxBidValue(validatedValue === 0 ? "" : validatedValue.toString());
    }
  };

  const badgeColor = abbreviationColors[abbreviation] || "bg-slate-100 text-slate-700";

  return (
    <div
      className="bg-white rounded-lg p-4 shadow-sm border border-slate-200"
      data-testid="placement-row"
      data-placement={abbreviation}
    >
      {/* Placement Name and Abbreviation */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <span className="font-semibold text-slate-900">{placement}</span>
          <span
            className={`px-2 py-0.5 text-xs font-medium rounded-full ${badgeColor}`}
          >
            {abbreviation}
          </span>
        </div>
      </div>

      {/* Modifier and Max Bid Inputs */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Modifier % Input */}
        <div>
          <label
            htmlFor={`modifier-${abbreviation}`}
            className="block text-xs font-medium text-slate-500 uppercase tracking-wide mb-1"
          >
            Modifier (%)
          </label>
          <div className="relative">
            <input
              id={`modifier-${abbreviation}`}
              type="number"
              min={0}
              max={1000}
              step={1}
              value={modifierValue}
              onChange={handleModifierChange}
              onFocus={handleModifierFocus}
              onBlur={handleModifierBlur}
              onKeyDown={handleModifierKeyDown}
              onPaste={handleModifierPaste}
              placeholder="0"
              aria-invalid={!!modifierError || modifier < 0 || modifier > 1000}
              aria-describedby={`modifier-error-${abbreviation}`}
              className={`
                w-full px-3 py-2 pr-8
                bg-white 
                border rounded-md 
                text-slate-900 
                placeholder:text-slate-400
                transition-colors duration-200
                focus:outline-none
                ${modifierError || (modifier < 0 || modifier > 1000)
                  ? "border-red-500 focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  : "border-slate-300 hover:border-slate-400 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                }
              `}
              data-testid={`modifier-${abbreviation}`}
            />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">
              %
            </span>
          </div>
          {modifierError && (
            <p id={`modifier-error-${abbreviation}`} className="text-xs text-red-600 mt-1" role="alert">
              {modifierError}
            </p>
          )}
          <p className="text-xs text-slate-400 mt-1">0-1000%</p>
        </div>

        {/* Max Bid $ Input */}
        <div>
          <label
            htmlFor={`maxbid-${abbreviation}`}
            className="block text-xs font-medium text-slate-500 uppercase tracking-wide mb-1"
          >
            Max Bid ($)
          </label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">
              $
            </span>
            <input
              id={`maxbid-${abbreviation}`}
              type="number"
              min={0}
              step={0.01}
              value={maxBidValue}
              onChange={handleMaxBidChange}
              onFocus={handleMaxBidFocus}
              onBlur={handleMaxBidBlur}
              onKeyDown={handleMaxBidKeyDown}
              onPaste={handleMaxBidPaste}
              placeholder="1.00"
              aria-invalid={!!maxBidError || maxBid < 0}
              aria-describedby={`maxbid-error-${abbreviation}`}
              className={`
                w-full px-3 py-2 pl-6
                bg-white 
                border rounded-md 
                text-slate-900 
                placeholder:text-slate-400
                transition-colors duration-200
                focus:outline-none
                ${maxBidError || maxBid < 0
                  ? "border-red-500 focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  : "border-slate-300 hover:border-slate-400 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                }
              `}
              data-testid={`maxbid-${abbreviation}`}
            />
          </div>
          {maxBidError && (
            <p id={`maxbid-error-${abbreviation}`} className="text-xs text-red-600 mt-1" role="alert">
              {maxBidError}
            </p>
          )}
          <p className="text-xs text-slate-400 mt-1">Max bid for this placement</p>
        </div>
      </div>
    </div>
  );
}

export default PlacementRow;
