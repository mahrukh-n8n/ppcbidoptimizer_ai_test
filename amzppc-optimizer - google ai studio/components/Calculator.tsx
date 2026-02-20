import React, { useState } from 'react';
import { TrendingUp, TrendingDown, Minus, Info } from 'lucide-react';
import { PlacementType, BiddingStrategy, CalculationResult } from '../types';
import { BidChart } from './BidChart';

export const Calculator: React.FC = () => {
  // Core State
  const [baseBid, setBaseBid] = useState<number>(1.00);
  const [strategy, setStrategy] = useState<BiddingStrategy>(BiddingStrategy.DOWN_ONLY);
  const [tosModifier, setTosModifier] = useState<number>(50); // Top of Search %
  const [ppModifier, setPpModifier] = useState<number>(0);   // Product Pages %
  const [rosModifier, setRosModifier] = useState<number>(0);   // Rest of Search %

  // Helper: Get Strategy Multiplier
  const getStrategyMultiplier = (strat: BiddingStrategy, placement: PlacementType) => {
    if (strat !== BiddingStrategy.UP_DOWN) return 1.0;
    // Up & Down: +100% for TOS, +50% for others
    if (placement === PlacementType.TOP_OF_SEARCH) return 2.0;
    return 1.5;
  };

  // Helper: Calculate Max Bid
  const calculateMaxBid = (base: number, percent: number, strat: BiddingStrategy, placement: PlacementType) => {
    const placementMultiplier = 1 + (percent / 100);
    const strategyMultiplier = getStrategyMultiplier(strat, placement);
    return Number((base * placementMultiplier * strategyMultiplier).toFixed(2));
  };

  // Derived Values
  const tosBid = calculateMaxBid(baseBid, tosModifier, strategy, PlacementType.TOP_OF_SEARCH);
  const ppBid = calculateMaxBid(baseBid, ppModifier, strategy, PlacementType.PRODUCT_PAGES);
  const rosBid = calculateMaxBid(baseBid, rosModifier, strategy, PlacementType.REST_OF_SEARCH);

  // Handlers for "Reverse" Calculation (Input $ -> Calculate %)
  const handleTosBidChange = (newBid: number) => {
    const safeBid = Math.max(0, newBid);
    // formula: mod = ((bid / (base * strat)) - 1) * 100
    const stratMult = getStrategyMultiplier(strategy, PlacementType.TOP_OF_SEARCH);
    if (baseBid > 0) {
      const newMod = ((safeBid / (baseBid * stratMult)) - 1) * 100;
      setTosModifier(Math.max(0, Number(newMod.toFixed(1))));
    }
  };

  const handlePpBidChange = (newBid: number) => {
    const safeBid = Math.max(0, newBid);
    const stratMult = getStrategyMultiplier(strategy, PlacementType.PRODUCT_PAGES);
    if (baseBid > 0) {
      const newMod = ((safeBid / (baseBid * stratMult)) - 1) * 100;
      setPpModifier(Math.max(0, Number(newMod.toFixed(1))));
    }
  };

  // Handler for ROS Bid Change -> Updates ROS Modifier
  const handleRosBidChange = (newBid: number) => {
    const safeBid = Math.max(0, newBid);
    const stratMult = getStrategyMultiplier(strategy, PlacementType.REST_OF_SEARCH);
    if (baseBid > 0) {
       const newMod = ((safeBid / (baseBid * stratMult)) - 1) * 100;
       setRosModifier(Math.max(0, Number(newMod.toFixed(1))));
    }
  };

  // Data for Chart
  const result: CalculationResult = {
    baseBid,
    topOfSearchBid: tosBid,
    productPagesBid: ppBid,
    restOfSearchBid: rosBid,
    tosModifier: tosModifier,
    ppModifier: ppModifier,
    rosModifier: rosModifier,
    strategy,
    activePlacement: PlacementType.TOP_OF_SEARCH,
  };

  return (
    <div className="max-w-5xl mx-auto p-4 md:p-8">
      <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
        
        {/* Header Section */}
        <div className="p-6 md:p-8 border-b border-slate-100 bg-slate-50/50">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Amazon PPC BID Optimizer</h1>
              <p className="text-slate-500 text-sm mt-1">By Consologist.com</p>
            </div>
            
            {/* Strategy Selector - Compact Pills */}
            <div className="flex bg-slate-200/60 p-1 rounded-lg">
              {Object.values(BiddingStrategy).map((strat) => {
                const isActive = strategy === strat;
                let Icon = Minus;
                if (strat === BiddingStrategy.DOWN_ONLY) Icon = TrendingDown;
                if (strat === BiddingStrategy.UP_DOWN) Icon = TrendingUp;

                return (
                  <button
                    key={strat}
                    onClick={() => setStrategy(strat)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-md text-xs font-semibold transition-all ${
                      isActive 
                      ? 'bg-white text-indigo-600 shadow-sm ring-1 ring-black/5' 
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
                    }`}
                    title={strat}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">{strat.replace('Dynamic Bids - ', '')}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-slate-100">
          
          {/* Inputs Section (2/3 width) */}
          <div className="lg:col-span-2 p-6 md:p-8 space-y-8">
            
            {/* Base Bid Input */}
            <div className="flex items-center gap-4 bg-indigo-50/50 p-4 rounded-xl border border-indigo-100">
               <div className="flex-1">
                 <label className="block text-xs font-bold text-indigo-900 uppercase tracking-wide mb-1">Base Bid (CPC)</label>
                 <p className="text-xs text-indigo-700/70">The foundation for all placement calculations.</p>
               </div>
               <div className="relative w-40">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                    <span className="text-indigo-600 font-bold">$</span>
                  </div>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={baseBid}
                    onChange={(e) => setBaseBid(Math.max(0, parseFloat(e.target.value) || 0))}
                    className="block w-full rounded-lg border-indigo-200 pl-7 py-3 text-indigo-900 text-xl font-bold focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white shadow-sm"
                  />
               </div>
            </div>

            {/* Placements Data Grid */}
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-slate-800 flex items-center gap-2">
                Placement Modifiers
                {strategy === BiddingStrategy.UP_DOWN && (
                  <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-700 text-[10px] font-medium">
                    Up & Down Active
                  </span>
                )}
              </h3>
              
              <div className="rounded-xl border border-slate-200 overflow-hidden shadow-sm">
                {/* Table Header */}
                <div className="grid grid-cols-12 bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-500 py-3 px-4">
                  <div className="col-span-4">PLACEMENT</div>
                  <div className="col-span-4 text-center">MODIFIER (%)</div>
                  <div className="col-span-4 text-right">MAX BID ($)</div>
                </div>

                {/* Top of Search Row */}
                <div className="grid grid-cols-12 items-center py-4 px-4 border-b border-slate-100 hover:bg-slate-50/50 transition-colors group">
                  <div className="col-span-4 flex items-center gap-3">
                    <div className="w-1.5 h-8 rounded-full bg-indigo-500/20 group-hover:bg-indigo-500 transition-colors"></div>
                    <div>
                      <div className="font-medium text-slate-900 text-sm">{PlacementType.TOP_OF_SEARCH}</div>
                      <div className="text-[10px] text-slate-400">First Page Results</div>
                    </div>
                  </div>
                  <div className="col-span-4 px-2">
                    <div className="relative">
                      <input
                        type="number"
                        min="0"
                        max="900"
                        value={tosModifier}
                        onChange={(e) => setTosModifier(Math.max(0, parseFloat(e.target.value) || 0))}
                        className="block w-full rounded-md border-slate-200 py-2 px-3 text-center text-sm focus:ring-indigo-500 focus:border-indigo-500 bg-slate-50 hover:bg-white transition-colors font-medium"
                      />
                      <span className="absolute right-3 top-2 text-slate-400 text-xs pointer-events-none">%</span>
                    </div>
                  </div>
                  <div className="col-span-4 pl-2">
                     <div className="relative">
                        <span className="absolute left-3 top-2 text-slate-400 text-xs pointer-events-none">$</span>
                        <input
                          type="number"
                          step="0.01"
                          value={tosBid}
                          onChange={(e) => handleTosBidChange(parseFloat(e.target.value) || 0)}
                          className="block w-full rounded-md border-slate-200 py-2 pl-6 pr-3 text-right text-sm font-bold text-slate-900 focus:ring-indigo-500 focus:border-indigo-500 bg-slate-50 hover:bg-white transition-colors"
                        />
                     </div>
                  </div>
                </div>

                {/* Rest of Search Row */}
                <div className="grid grid-cols-12 items-center py-4 px-4 border-b border-slate-100 hover:bg-slate-50/50 transition-colors group">
                  <div className="col-span-4 flex items-center gap-3">
                    <div className="w-1.5 h-8 rounded-full bg-slate-300 group-hover:bg-slate-500 transition-colors"></div>
                    <div>
                      <div className="font-medium text-slate-900 text-sm">Rest of Search</div>
                      <div className="text-[10px] text-slate-400">Other Placements</div>
                    </div>
                  </div>
                  <div className="col-span-4 px-2">
                    <div className="relative">
                      <input
                        type="number"
                        min="0"
                        max="900"
                        value={rosModifier}
                        onChange={(e) => setRosModifier(Math.max(0, parseFloat(e.target.value) || 0))}
                        className="block w-full rounded-md border-slate-200 py-2 px-3 text-center text-sm focus:ring-slate-500 focus:border-slate-500 bg-slate-50 hover:bg-white transition-colors font-medium"
                      />
                      <span className="absolute right-3 top-2 text-slate-400 text-xs pointer-events-none">%</span>
                    </div>
                  </div>
                  <div className="col-span-4 pl-2">
                     <div className="relative">
                        <span className="absolute left-3 top-2 text-slate-400 text-xs pointer-events-none">$</span>
                        <input
                          type="number"
                          step="0.01"
                          value={rosBid}
                          onChange={(e) => handleRosBidChange(parseFloat(e.target.value) || 0)}
                          className="block w-full rounded-md border-slate-200 py-2 pl-6 pr-3 text-right text-sm font-bold text-slate-900 focus:ring-slate-500 focus:border-slate-500 bg-slate-50 hover:bg-white transition-colors"
                        />
                     </div>
                  </div>
                </div>

                {/* Product Pages Row */}
                <div className="grid grid-cols-12 items-center py-4 px-4 hover:bg-slate-50/50 transition-colors group">
                  <div className="col-span-4 flex items-center gap-3">
                    <div className="w-1.5 h-8 rounded-full bg-violet-500/20 group-hover:bg-violet-500 transition-colors"></div>
                    <div>
                      <div className="font-medium text-slate-900 text-sm">{PlacementType.PRODUCT_PAGES}</div>
                      <div className="text-[10px] text-slate-400">Detail Pages</div>
                    </div>
                  </div>
                  <div className="col-span-4 px-2">
                    <div className="relative">
                      <input
                        type="number"
                        min="0"
                        max="900"
                        value={ppModifier}
                        onChange={(e) => setPpModifier(Math.max(0, parseFloat(e.target.value) || 0))}
                        className="block w-full rounded-md border-slate-200 py-2 px-3 text-center text-sm focus:ring-violet-500 focus:border-violet-500 bg-slate-50 hover:bg-white transition-colors font-medium"
                      />
                      <span className="absolute right-3 top-2 text-slate-400 text-xs pointer-events-none">%</span>
                    </div>
                  </div>
                  <div className="col-span-4 pl-2">
                     <div className="relative">
                        <span className="absolute left-3 top-2 text-slate-400 text-xs pointer-events-none">$</span>
                        <input
                          type="number"
                          step="0.01"
                          value={ppBid}
                          onChange={(e) => handlePpBidChange(parseFloat(e.target.value) || 0)}
                          className="block w-full rounded-md border-slate-200 py-2 pl-6 pr-3 text-right text-sm font-bold text-slate-900 focus:ring-violet-500 focus:border-violet-500 bg-slate-50 hover:bg-white transition-colors"
                        />
                     </div>
                  </div>
                </div>
              </div>
            </div>
            
            {strategy === BiddingStrategy.UP_DOWN && (
              <div className="flex gap-2 text-amber-700 bg-amber-50 p-3 rounded-lg text-xs items-start">
                <Info className="w-4 h-4 shrink-0 mt-0.5" />
                <p>
                  <strong>Note:</strong> With "Dynamic Bids - Up and Down", Amazon applies hidden multipliers on top of your placement modifiers (up to +100% for TOS, +50% for others). The "Max Bid" shown above includes these potential increases.
                </p>
              </div>
            )}
          </div>

          {/* Analysis Column (1/3 width) */}
          <div className="lg:col-span-1 bg-slate-50/30 p-6 md:p-8 flex flex-col gap-6">
            <div className="h-full flex flex-col">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Bid Distribution</h4>
              <div className="flex-1 min-h-[300px]">
                <BidChart data={result} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
