// Type definitions for the Amazon PPC Bid Optimizer

export type PlacementType = 'TOS' | 'ROS' | 'PP';

export type BiddingStrategy = 'FIXED_BIDS' | 'DOWN_ONLY' | 'UP_AND_DOWN';

export interface PlacementData {
  type: PlacementType;
  name: string;
  modifier: number;
  maxBid: number;
}

export interface StrategyMultipliers {
  TOS: number;
  ROS: number;
  PP: number;
}

export interface BidState {
  baseBid: number;
  strategy: BiddingStrategy;
  placements: PlacementData[];
}

export interface ChartDataPoint {
  name: string;
  bid: number;
  fill: string;
}
