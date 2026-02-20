// Custom hook for managing bid calculation state and logic

import { useState, useCallback, useMemo } from 'react';
import type { BiddingStrategy, PlacementData, PlacementType, StrategyMultipliers } from '@/types/bid.types';
import {
  STRATEGY_MULTIPLIERS,
  PLACEMENT_NAMES,
  DEFAULT_BASE_BID,
  DEFAULT_MODIFIER,
  DEFAULT_STRATEGY,
} from '@/constants/bidding';
import { calculateMaxBidFromModifier, calculateModifierFromMaxBid } from '@/utils/calculations';

export function useBidCalculations() {
  const [baseBid, setBaseBid] = useState<number>(DEFAULT_BASE_BID);
  const [strategy, setStrategy] = useState<BiddingStrategy>(DEFAULT_STRATEGY);
  const [placements, setPlacements] = useState<PlacementData[]>([
    {
      type: 'TOS',
      name: PLACEMENT_NAMES.TOS,
      modifier: DEFAULT_MODIFIER,
      maxBid: DEFAULT_BASE_BID,
    },
    {
      type: 'ROS',
      name: PLACEMENT_NAMES.ROS,
      modifier: DEFAULT_MODIFIER,
      maxBid: DEFAULT_BASE_BID,
    },
    {
      type: 'PP',
      name: PLACEMENT_NAMES.PP,
      modifier: DEFAULT_MODIFIER,
      maxBid: DEFAULT_BASE_BID,
    },
  ]);

  // Get current strategy multipliers
  const multipliers: StrategyMultipliers = useMemo(
    () => STRATEGY_MULTIPLIERS[strategy],
    [strategy]
  );

  /**
   * Update base bid and recalculate all max bids based on current modifiers
   */
  const updateBaseBid = useCallback(
    (newBaseBid: number) => {
      setBaseBid(newBaseBid);
      setPlacements((prev) =>
        prev.map((placement) => ({
          ...placement,
          maxBid: calculateMaxBidFromModifier(
            newBaseBid,
            placement.modifier,
            multipliers[placement.type]
          ),
        }))
      );
    },
    [multipliers]
  );

  /**
   * Update strategy and recalculate all max bids based on new multipliers
   */
  const updateStrategy = useCallback(
    (newStrategy: BiddingStrategy) => {
      setStrategy(newStrategy);
      const newMultipliers = STRATEGY_MULTIPLIERS[newStrategy];
      setPlacements((prev) =>
        prev.map((placement) => ({
          ...placement,
          maxBid: calculateMaxBidFromModifier(
            baseBid,
            placement.modifier,
            newMultipliers[placement.type]
          ),
        }))
      );
    },
    [baseBid]
  );

  /**
   * Update modifier for a specific placement and recalculate its max bid
   * This prevents infinite loops by only updating the dependent value (maxBid)
   */
  const updateModifier = useCallback(
    (placementType: PlacementType, newModifier: number) => {
      setPlacements((prev) =>
        prev.map((placement) => {
          if (placement.type === placementType) {
            const newMaxBid = calculateMaxBidFromModifier(
              baseBid,
              newModifier,
              multipliers[placement.type]
            );
            return {
              ...placement,
              modifier: newModifier,
              maxBid: newMaxBid,
            };
          }
          return placement;
        })
      );
    },
    [baseBid, multipliers]
  );

  /**
   * Update max bid for a specific placement and recalculate its modifier (reverse calculation)
   * This prevents infinite loops by only updating the dependent value (modifier)
   */
  const updateMaxBid = useCallback(
    (placementType: PlacementType, newMaxBid: number) => {
      setPlacements((prev) =>
        prev.map((placement) => {
          if (placement.type === placementType) {
            const newModifier = calculateModifierFromMaxBid(
              baseBid,
              newMaxBid,
              multipliers[placement.type]
            );
            return {
              ...placement,
              modifier: newModifier,
              maxBid: newMaxBid,
            };
          }
          return placement;
        })
      );
    },
    [baseBid, multipliers]
  );

  /**
   * Reset all values to defaults
   */
  const resetToDefaults = useCallback(() => {
    setBaseBid(DEFAULT_BASE_BID);
    setStrategy(DEFAULT_STRATEGY);
    setPlacements([
      {
        type: 'TOS',
        name: PLACEMENT_NAMES.TOS,
        modifier: DEFAULT_MODIFIER,
        maxBid: DEFAULT_BASE_BID,
      },
      {
        type: 'ROS',
        name: PLACEMENT_NAMES.ROS,
        modifier: DEFAULT_MODIFIER,
        maxBid: DEFAULT_BASE_BID,
      },
      {
        type: 'PP',
        name: PLACEMENT_NAMES.PP,
        modifier: DEFAULT_MODIFIER,
        maxBid: DEFAULT_BASE_BID,
      },
    ]);
  }, []);

  return {
    baseBid,
    strategy,
    placements,
    multipliers,
    updateBaseBid,
    updateStrategy,
    updateModifier,
    updateMaxBid,
    resetToDefaults,
  };
}
