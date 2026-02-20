import React, { useState, useEffect } from 'react';
import { Sparkles, Loader2 } from 'lucide-react';
import { getBidStrategy } from '../services/geminiService';
import { BidScenario } from '../types';

interface StrategyAdvisorProps {
  scenario: BidScenario;
}

export const StrategyAdvisor: React.FC<StrategyAdvisorProps> = ({ scenario }) => {
  const [advice, setAdvice] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Reset advice when scenario changes significantly
  useEffect(() => {
    setAdvice(null);
  }, [
    scenario.baseBid, 
    scenario.strategy, 
    scenario.tosModifier, 
    scenario.ppModifier
  ]);

  const handleGetAdvice = async () => {
    setLoading(true);
    setAdvice(null);
    try {
      const result = await getBidStrategy(scenario);
      setAdvice(result);
    } catch (e) {
      setAdvice("Could not retrieve advice. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-5 border border-indigo-100 shadow-sm h-full">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-base font-semibold text-indigo-900 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-indigo-600" />
          AI Strategy Insight
        </h3>
        {!advice && !loading && (
          <button
            onClick={handleGetAdvice}
            className="text-xs px-3 py-1.5 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors font-medium"
          >
            Analyze Setup
          </button>
        )}
      </div>

      {loading && (
        <div className="flex items-center justify-center py-4 text-indigo-600">
          <Loader2 className="w-5 h-5 animate-spin mr-2" />
          <span className="text-xs font-medium">Analyzing strategy...</span>
        </div>
      )}

      {advice && (
        <div className="animate-fadeIn">
          <p className="text-sm text-indigo-900 leading-relaxed bg-white/60 p-3 rounded-lg border border-indigo-100">
            {advice}
          </p>
          <div className="mt-2 text-right">
            <button 
              onClick={handleGetAdvice}
              className="text-[10px] uppercase tracking-wider font-bold text-indigo-400 hover:text-indigo-600 transition-colors"
            >
              Refresh
            </button>
          </div>
        </div>
      )}
      
      {!advice && !loading && (
        <p className="text-xs text-indigo-600/70 italic">
          Get Gemini's take on your current placement mix and strategy.
        </p>
      )}
    </div>
  );
};
