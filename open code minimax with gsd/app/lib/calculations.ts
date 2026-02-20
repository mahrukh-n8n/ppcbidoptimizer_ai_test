/**
 * Bid Calculation Utilities
 * 
 * Provides functions for bidirectional calculation between Modifier % and Max Bid $
 */

// Maximum reasonable bid value to prevent overflow
const MAX_BID = 10000;
const MAX_MODIFIER = 1000;

/**
 * Calculate Max Bid from Base Bid and Modifier percentage
 * Formula: Max Bid = Base Bid × (Modifier / 100)
 * 
 * @param baseBid - The base bid amount
 * @param modifier - The modifier percentage (e.g., 50 for 50%)
 * @returns The calculated max bid, capped at MAX_BID
 */
export function calculateMaxBid(baseBid: number, modifier: number): number {
  if (baseBid === 0 || !isFinite(baseBid)) {
    return 0;
  }
  
  if (!isFinite(modifier) || modifier < 0) {
    return 0;
  }
  
  const maxBid = baseBid * (modifier / 100);
  return Math.min(Math.max(0, maxBid), MAX_BID);
}

/**
 * Calculate Max Bid with strategy multiplier
 * Formula: baseBid × (1 + modifier/100) × multiplier
 * 
 * @param baseBid - The base bid amount
 * @param modifier - The modifier percentage
 * @param multiplier - The strategy multiplier
 * @returns The calculated max bid with multiplier applied
 */
export function calculateMaxBidWithMultiplier(
  baseBid: number, 
  modifier: number, 
  multiplier: number
): number {
  if (baseBid === 0 || !isFinite(baseBid)) {
    return 0;
  }
  
  if (!isFinite(modifier) || modifier < 0) {
    return 0;
  }
  
  if (!isFinite(multiplier) || multiplier < 0) {
    return 0;
  }
  
  // Formula: baseBid × (1 + modifier/100) × multiplier
  const calculatedBid = baseBid * (1 + modifier / 100) * multiplier;
  return Math.min(Math.max(0, Math.round(calculatedBid * 100) / 100), MAX_BID);
}

/**
 * Calculate Modifier percentage from Base Bid and Max Bid
 * Reverse Formula: Modifier = (Max Bid / Base Bid) × 100
 * 
 * @param baseBid - The base bid amount
 * @param maxBid - The max bid amount
 * @returns The calculated modifier percentage, capped at MAX_MODIFIER
 */
export function calculateModifier(baseBid: number, maxBid: number): number {
  if (baseBid === 0 || !isFinite(baseBid)) {
    return 0;
  }
  
  if (!isFinite(maxBid) || maxBid < 0) {
    return 0;
  }
  
  const modifier = (maxBid / baseBid) * 100;
  return Math.min(Math.max(0, modifier), MAX_MODIFIER);
}

/**
 * Calculate Modifier from maxBid with strategy multiplier
 * Reverse: modifier = ((maxBid / multiplier) / baseBid - 1) × 100
 * 
 * @param baseBid - The base bid amount
 * @param maxBid - The max bid amount
 * @param multiplier - The strategy multiplier
 * @returns The calculated modifier percentage
 */
export function calculateModifierFromMaxBid(
  baseBid: number, 
  maxBid: number, 
  multiplier: number
): number {
  if (baseBid === 0 || !isFinite(baseBid)) {
    return 0;
  }
  
  if (!isFinite(maxBid) || maxBid < 0) {
    return 0;
  }
  
  if (!isFinite(multiplier) || multiplier <= 0) {
    return 0;
  }
  
  // Reverse formula: ((maxBid / multiplier) / baseBid - 1) × 100
  const adjustedMaxBid = maxBid / multiplier;
  const modifier = ((adjustedMaxBid / baseBid) - 1) * 100;
  return Math.min(Math.max(0, modifier), MAX_MODIFIER);
}

/**
 * Format a number to 2 decimal places for currency display
 * Uses rounding to avoid floating-point drift
 * 
 * @param value - The number to format
 * @returns Formatted string with 2 decimal places
 */
export function formatCurrency(value: number): string {
  if (!isFinite(value) || isNaN(value)) {
    return "0.00";
  }
  // Use Math.round to avoid floating-point precision issues
  return (Math.round(value * 100) / 100).toFixed(2);
}

/**
 * Parse a string input to a valid number, handling edge cases
 * 
 * @param input - The string input to parse
 * @returns The parsed number, or 0 if invalid
 */
export function parseNumberInput(input: string): number {
  if (!input || input.trim() === "") {
    return 0;
  }
  
  const parsed = parseFloat(input);
  
  if (isNaN(parsed) || !isFinite(parsed)) {
    return 0;
  }
  
  return Math.max(0, parsed);
}

/**
 * Validate that a modifier is within acceptable 
 * @param range
 * modifier - The modifier value to validate
 * @returns True if valid, false otherwise
 */
export function isValidModifier(modifier: number): boolean {
  return isFinite(modifier) && modifier >= 0 && modifier <= MAX_MODIFIER;
}

/**
 * Validate that a bid is within acceptable range
 * 
 * @param bid - The bid value to validate
 * @returns True if valid, false otherwise
 */
export function isValidBid(bid: number): boolean {
  return isFinite(bid) && bid >= 0 && bid <= MAX_BID;
}
