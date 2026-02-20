// Amazon PPC Bid Optimizer - Bid Calculation Utilities

import { BiddingStrategy, PlacementData, BiddingStrategyInfo } from './types';

export class CurrencyUtils {
  /**
   * Format a number as currency
   */
  static formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
    }).format(amount);
  }

  /**
   * Format a number as percentage
   */
  static formatPercentage(value: number): string {
    return `${value >= 0 ? '+' : ''}${value.toFixed(1)}%`;
  }

  /**
   * Parse a currency string to a number
   */
  static parseCurrency(currencyString: string): number {
    const cleaned = currencyString.replace(/[^\d.-]/g, '');
    const parsed = parseFloat(cleaned);
    return isNaN(parsed) ? 0 : parsed;
  }

  /**
   * Parse a percentage string to a number
   */
  static parsePercentage(percentageString: string): number {
    const cleaned = percentageString.replace(/[^\d.-]/g, '');
    const parsed = parseFloat(cleaned);
    return isNaN(parsed) ? 0 : parsed;
  }
}

export class BidCalculator {
  /**
   * Calculate max bid from base bid, modifier percentage, and strategy multiplier
   *
   * Formula: Max Bid = Base Bid × (1 + Modifier%) × Strategy Multiplier
   */
  static calculateMaxBid(
    baseBid: number,
    modifier: number,
    strategyMultiplier: number
  ): number {
    if (baseBid <= 0) return 0;
    return baseBid * (1 + modifier / 100) * strategyMultiplier;
  }

  /**
   * Calculate modifier percentage from max bid, base bid, and strategy multiplier
   *
   * Formula: Modifier% = ((Max Bid ÷ (Base Bid × Strategy Multiplier)) - 1) × 100
   */
  static calculateModifier(
    maxBid: number,
    baseBid: number,
    strategyMultiplier: number
  ): number {
    if (baseBid <= 0 || strategyMultiplier <= 0) return 0;
    return ((maxBid / (baseBid * strategyMultiplier)) - 1) * 100;
  }

  /**
   * Get strategy multiplier for a placement
   */
  static getStrategyMultiplier(
    strategy: BiddingStrategy,
    placementAbbr: string,
    strategies: BiddingStrategyInfo[]
  ): number {
    const strategyInfo = strategies.find(s => s.key === strategy);
    if (!strategyInfo) return 1.0;

    switch (placementAbbr) {
      case 'TOS':
        return strategyInfo.multipliers.TOS;
      case 'ROS':
        return strategyInfo.multipliers.ROS;
      case 'PP':
        return strategyInfo.multipliers.PP;
      default:
        return 1.0;
    }
  }

  /**
   * Calculate all placement max bids given base bid and strategy
   */
  static calculateAllPlacements(
    baseBid: number,
    strategy: BiddingStrategy,
    placements: PlacementData[],
    strategies: BiddingStrategyInfo[]
  ): PlacementData[] {
    return placements.map(placement => {
      const multiplier = this.getStrategyMultiplier(
        strategy,
        placement.placement.abbreviation,
        strategies
      );
      const maxBid = this.calculateMaxBid(baseBid, placement.modifier, multiplier);

      return {
        ...placement,
        maxBid,
      };
    });
  }

  /**
   * Update modifier when max bid changes (bidirectional sync)
   */
  static calculateModifierFromMaxBid(
    maxBid: number,
    baseBid: number,
    strategy: BiddingStrategy,
    placementAbbr: string,
    strategies: BiddingStrategyInfo[]
  ): number {
    const multiplier = this.getStrategyMultiplier(strategy, placementAbbr, strategies);
    return this.calculateModifier(maxBid, baseBid, multiplier);
  }

  /**
   * Update max bid when modifier changes (bidirectional sync)
   */
  static calculateMaxBidFromModifier(
    baseBid: number,
    modifier: number,
    strategy: BiddingStrategy,
    placementAbbr: string,
    strategies: BiddingStrategyInfo[]
  ): number {
    const multiplier = this.getStrategyMultiplier(strategy, placementAbbr, strategies);
    return this.calculateMaxBid(baseBid, modifier, multiplier);
  }
}