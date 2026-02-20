// Amazon PPC Bid Optimizer - TypeScript Interfaces and Types

export type BiddingStrategy = 'fixed' | 'down-only' | 'up-and-down';

export interface Placement {
  id: string;
  name: string;
  abbreviation: string; // TOS, ROS, PP
}

export interface PlacementData {
  placement: Placement;
  modifier: number; // Percentage from -100 to +∞
  maxBid: number;   // Calculated max bid in dollars
}

export interface BiddingStrategyInfo {
  key: BiddingStrategy;
  name: string;
  description: string;
  multipliers: {
    TOS: number; // Top of Search
    ROS: number; // Rest of Search
    PP: number;  // Product Pages
  };
}

export interface BidCalculation {
  baseBid: number;
  strategy: BiddingStrategy;
  placements: PlacementData[];
}

// Predefined placements based on Amazon PPC structure
export const PLACEMENTS: Placement[] = [
  { id: 'top-of-search', name: 'Top of Search', abbreviation: 'TOS' },
  { id: 'rest-of-search', name: 'Rest of Search', abbreviation: 'ROS' },
  { id: 'product-pages', name: 'Product Pages', abbreviation: 'PP' },
];

// Strategy definitions with multipliers
export const STRATEGIES: BiddingStrategyInfo[] = [
  {
    key: 'fixed',
    name: 'Fixed Bids',
    description: 'Maintain the same bid for all placements',
    multipliers: {
      TOS: 1.0,
      ROS: 1.0,
      PP: 1.0,
    },
  },
  {
    key: 'down-only',
    name: 'Down Only',
    description: 'Allow bids to decrease but not increase',
    multipliers: {
      TOS: 1.0,
      ROS: 1.0,
      PP: 1.0,
    },
  },
  {
    key: 'up-and-down',
    name: 'Up and Down',
    description: 'TOS gets aggressive bidding, others moderate',
    multipliers: {
      TOS: 2.0,
      ROS: 1.5,
      PP: 1.5,
    },
  },
];