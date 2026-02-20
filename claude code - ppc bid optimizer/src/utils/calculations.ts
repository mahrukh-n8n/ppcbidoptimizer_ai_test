// Pure calculation functions for bid optimization

/**
 * Calculate max bid from base bid, modifier percentage, and strategy multiplier
 * Formula: MaxBid = BaseBid × (1 + Modifier/100) × StrategyMultiplier
 */
export function calculateMaxBidFromModifier(
  baseBid: number,
  modifier: number,
  strategyMultiplier: number
): number {
  const maxBid = baseBid * (1 + modifier / 100) * strategyMultiplier;
  return roundToCents(maxBid);
}

/**
 * Calculate modifier percentage from base bid, max bid, and strategy multiplier (reverse calculation)
 * Formula: Modifier = ((MaxBid / (BaseBid × StrategyMultiplier)) - 1) × 100
 */
export function calculateModifierFromMaxBid(
  baseBid: number,
  maxBid: number,
  strategyMultiplier: number
): number {
  if (baseBid === 0 || strategyMultiplier === 0) {
    return 0;
  }
  const modifier = ((maxBid / (baseBid * strategyMultiplier)) - 1) * 100;
  return roundToOneDecimal(modifier);
}

/**
 * Round a value to 2 decimal places (for currency)
 */
export function roundToCents(value: number): number {
  return Math.round(value * 100) / 100;
}

/**
 * Round a value to 1 decimal place (for percentages)
 */
export function roundToOneDecimal(value: number): number {
  return Math.round(value * 10) / 10;
}
