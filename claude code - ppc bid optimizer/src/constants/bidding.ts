// Configuration constants for the bid optimizer

import type { BiddingStrategy, PlacementType, StrategyMultipliers } from '@/types/bid.types';

// Strategy multipliers for each bidding strategy
export const STRATEGY_MULTIPLIERS: Record<BiddingStrategy, StrategyMultipliers> = {
  FIXED_BIDS: {
    TOS: 1.0,
    ROS: 1.0,
    PP: 1.0,
  },
  DOWN_ONLY: {
    TOS: 1.0,
    ROS: 1.0,
    PP: 1.0,
  },
  UP_AND_DOWN: {
    TOS: 2.0,
    ROS: 1.5,
    PP: 1.5,
  },
};

// Display names for placements
export const PLACEMENT_NAMES: Record<PlacementType, string> = {
  TOS: 'Top of Search',
  ROS: 'Rest of Search',
  PP: 'Product Pages',
};

// Chart colors for each placement
export const PLACEMENT_COLORS: Record<PlacementType, string> = {
  TOS: '#4f46e5',
  ROS: '#6366f1',
  PP: '#818cf8',
};

// Default values
export const DEFAULT_BASE_BID = 1.0;
export const DEFAULT_MODIFIER = 0;
export const DEFAULT_STRATEGY: BiddingStrategy = 'FIXED_BIDS';
