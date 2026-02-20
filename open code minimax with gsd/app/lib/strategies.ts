/**
 * Strategy configuration for bid multipliers
 * 
 * Each strategy applies different multipliers to the calculated Max Bid values
 * based on the placement type (TOS, ROS, PP).
 */

export type Strategy = 'fixed' | 'down_only' | 'up_and_down';

export interface StrategyConfig {
  label: string;
  description: string;
  multipliers: {
    TOS: number;
    ROS: number;
    PP: number;
  };
}

export const STRATEGIES: Record<Strategy, StrategyConfig> = {
  fixed: {
    label: 'Fixed Bids',
    description: 'Apply same bid across all placements',
    multipliers: { TOS: 1.0, ROS: 1.0, PP: 1.0 }
  },
  down_only: {
    label: 'Down Only',
    description: 'Conservative bidding, only when likely to convert',
    multipliers: { TOS: 1.0, ROS: 1.0, PP: 1.0 }
  },
  up_and_down: {
    label: 'Up and Down',
    description: 'Aggressive top-of-search bidding',
    multipliers: { TOS: 2.0, ROS: 1.5, PP: 1.5 }
  }
};

/**
 * Calculate max bid with strategy multiplier applied
 * Formula: baseBid × (modifier/100) × multiplier
 * 
 * @param baseBid - The base bid value
 * @param modifier - The modifier percentage (e.g., 0 for no change, 100 for 100% increase)
 * @param multiplier - The strategy multiplier
 * @returns The calculated max bid
 */
export function calculateMaxBid(
  baseBid: number, 
  modifier: number, 
  multiplier: number
): number {
  // Formula: baseBid × (1 + modifier/100) × multiplier
  // If modifier is 0, the bid stays at baseBid × multiplier
  const calculatedBid = baseBid * (1 + modifier / 100) * multiplier;
  // Round to 2 decimal places
  return Math.round(calculatedBid * 100) / 100;
}

/**
 * Get the strategy config by ID
 */
export function getStrategyConfig(strategy: Strategy): StrategyConfig {
  return STRATEGIES[strategy];
}
