export enum PlacementType {
  TOP_OF_SEARCH = 'Top of Search (First Page)',
  PRODUCT_PAGES = 'Product Pages',
  REST_OF_SEARCH = 'Rest of Search',
}

export enum BiddingStrategy {
  DOWN_ONLY = 'Dynamic Bids - Down Only',
  UP_DOWN = 'Dynamic Bids - Up and Down',
  FIXED = 'Fixed Bids',
}

export interface BidScenario {
  baseBid: number;
  strategy: BiddingStrategy;
  tosModifier: number;
  ppModifier: number;
  rosModifier: number;
  tosBid: number;
  ppBid: number;
  rosBid: number;
}

export interface CalculationResult {
  baseBid: number;
  topOfSearchBid: number;
  productPagesBid: number;
  restOfSearchBid: number;
  tosModifier: number;
  ppModifier: number;
  rosModifier: number;
  strategy: BiddingStrategy;
  activePlacement?: PlacementType;
}
