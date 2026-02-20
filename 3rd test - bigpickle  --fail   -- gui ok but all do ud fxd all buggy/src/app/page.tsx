'use client'

import { useState, useMemo } from 'react'
import { Search, List, LayoutGrid, TrendingDown, TrendingUp, Equal } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, Cell } from 'recharts'

type Strategy = 'fixed' | 'down-only' | 'up-down'

interface Placement {
  id: string
  name: string
  icon: React.ReactNode
  modifier: number
  maxBid: number
  multiplier: number
}

const STRATEGY_MULTIPLIERS: Record<Strategy, { tos: number; ros: number; pp: number }> = {
  'fixed': { tos: 1.0, ros: 1.0, pp: 1.0 },
  'down-only': { tos: 1.0, ros: 1.0, pp: 1.0 },
  'up-down': { tos: 2.0, ros: 1.5, pp: 1.5 },
}

export default function Home() {
  const [baseBid, setBaseBid] = useState<number>(1.0)
  const [strategy, setStrategy] = useState<Strategy>('fixed')
  const [placements, setPlacements] = useState<Placement[]>([
    { id: 'tos', name: 'Top of Search', icon: <Search className="w-4 h-4" />, modifier: 0, maxBid: 1.0, multiplier: 1.0 },
    { id: 'ros', name: 'Rest of Search', icon: <List className="w-4 h-4" />, modifier: 0, maxBid: 1.0, multiplier: 1.0 },
    { id: 'pp', name: 'Product Pages', icon: <LayoutGrid className="w-4 h-4" />, modifier: 0, maxBid: 1.0, multiplier: 1.0 },
  ])

  const multipliers = useMemo(() => STRATEGY_MULTIPLIERS[strategy], [strategy])

  const updatePlacementsFromBaseBid = (newBaseBid: number) => {
    const effectiveBase = newBaseBid || 0.01
    setPlacements(prev => prev.map(p => {
      const multiplier = multipliers[p.id as keyof typeof multipliers]
      const maxBid = Number((effectiveBase * (1 + p.modifier / 100) * multiplier).toFixed(2))
      return { ...p, maxBid, multiplier }
    }))
  }

  const updatePlacementsFromStrategy = () => {
    const effectiveBase = baseBid || 0.01
    setPlacements(prev => prev.map(p => {
      const multiplier = multipliers[p.id as keyof typeof multipliers]
      const maxBid = Number((effectiveBase * (1 + p.modifier / 100) * multiplier).toFixed(2))
      return { ...p, maxBid, multiplier }
    }))
  }

  const handleBaseBidChange = (value: string) => {
    const newBaseBid = Math.max(0.01, parseFloat(value) || 0.01)
    setBaseBid(newBaseBid)
    updatePlacementsFromBaseBid(newBaseBid)
  }

  const handleStrategyChange = (newStrategy: Strategy) => {
    setStrategy(newStrategy)
    setTimeout(() => updatePlacementsFromStrategy(), 0)
  }

  const handleModifierChange = (id: string, value: string) => {
    const modifier = parseFloat(value) || 0
    const effectiveBase = baseBid || 0.01
    const placement = placements.find(p => p.id === id)
    if (!placement) return
    
    const multiplier = multipliers[id as keyof typeof multipliers]
    const maxBid = Number((effectiveBase * (1 + modifier / 100) * multiplier).toFixed(2))
    
    setPlacements(prev => prev.map(p => 
      p.id === id ? { ...p, modifier, maxBid, multiplier } : p
    ))
  }

  const handleMaxBidChange = (id: string, value: string) => {
    const maxBid = Math.max(0, parseFloat(value) || 0)
    const effectiveBase = baseBid || 0.01
    const placement = placements.find(p => p.id === id)
    if (!placement) return
    
    const multiplier = multipliers[id as keyof typeof multipliers]
    const modifier = Number((((maxBid / (effectiveBase * multiplier)) - 1) * 100).toFixed(2))
    
    setPlacements(prev => prev.map(p => 
      p.id === id ? { ...p, modifier, maxBid, multiplier } : p
    ))
  }

  const chartData = placements.map(p => ({
    name: p.name.replace(' of ', ' ').replace(' Pages', ''),
    fullName: p.name,
    bid: p.maxBid,
    fill: p.id === 'tos' ? '#4f46e5' : p.id === 'ros' ? '#818cf8' : '#a5b4fc',
  }))

  const strategyButtons: { key: Strategy; label: string; icon: React.ReactNode }[] = [
    { key: 'fixed', label: 'Fixed Bids', icon: <Equal className="w-4 h-4" /> },
    { key: 'down-only', label: 'Down Only', icon: <TrendingDown className="w-4 h-4" /> },
    { key: 'up-down', label: 'Up and Down', icon: <TrendingUp className="w-4 h-4" /> },
  ]

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-3xl font-bold text-slate-900">Amazon PPC BID Optimizer</h1>
          <p className="text-sm font-medium text-slate-500 mt-1">By Consologist.com</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Base Bid Anchor ($)
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">$</span>
                <input
                  type="number"
                  step="0.01"
                  min="0.01"
                  value={baseBid}
                  onChange={(e) => handleBaseBidChange(e.target.value)}
                  className="w-full pl-8 pr-4 py-3 text-lg font-semibold text-slate-900 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                />
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
              <label className="block text-sm font-semibold text-slate-700 mb-4">
                Bidding Strategy
              </label>
              <div className="flex flex-wrap gap-2">
                {strategyButtons.map(({ key, label, icon }) => (
                  <button
                    key={key}
                    onClick={() => handleStrategyChange(key)}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium text-sm transition-all ${
                      strategy === key
                        ? 'bg-indigo-600 text-white shadow-md'
                        : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {icon}
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
              <label className="block text-sm font-semibold text-slate-700 mb-4">
                Placements
              </label>
              <div className="space-y-4">
                {placements.map((placement) => (
                  <div
                    key={placement.id}
                    className="grid grid-cols-[1fr_auto_1fr] gap-3 items-center p-4 bg-slate-50 rounded-lg"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-indigo-100 text-indigo-600 flex items-center justify-center">
                        {placement.icon}
                      </div>
                      <span className="text-sm font-medium text-slate-700">{placement.name}</span>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <div className="w-20">
                        <label className="block text-xs font-medium text-slate-500 mb-1">Modifier %</label>
                        <input
                          type="number"
                          value={placement.modifier}
                          onChange={(e) => handleModifierChange(placement.id, e.target.value)}
                          className="w-full px-2 py-1.5 text-sm text-center bg-white border border-slate-200 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                      </div>
                      <div className="w-24">
                        <label className="block text-xs font-medium text-slate-500 mb-1">Max Bid $</label>
                        <input
                          type="number"
                          step="0.01"
                          value={placement.maxBid}
                          onChange={(e) => handleMaxBidChange(placement.id, e.target.value)}
                          className="w-full px-2 py-1.5 text-sm text-center bg-white border border-slate-200 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className="text-xs font-medium text-slate-500 mb-1">Final Bid</div>
                      <div className="text-lg font-bold text-indigo-600">${placement.maxBid.toFixed(2)}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
            <h2 className="text-lg font-semibold text-slate-800 mb-6">Bid Visualization</h2>
            <div className="h-[400px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis 
                    dataKey="name" 
                    tick={{ fill: '#64748b', fontSize: 12 }}
                    axisLine={{ stroke: '#e2e8f0' }}
                  />
                  <YAxis 
                    tick={{ fill: '#64748b', fontSize: 12 }}
                    axisLine={{ stroke: '#e2e8f0' }}
                    tickFormatter={(value) => `$${value}`}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#fff', 
                      border: '1px solid #e2e8f0', 
                      borderRadius: '8px',
                      boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                    }}
                    formatter={(value, name, props) => [
                      `$${(value as number).toFixed(2)}`,
                      (props as { payload: { fullName: string } }).payload.fullName
                    ]}
                  />
                  <ReferenceLine 
                    y={baseBid} 
                    stroke="#ef4444" 
                    strokeDasharray="5 5" 
                    strokeWidth={2}
                    label={{ 
                      value: 'Base Bid', 
                      position: 'right', 
                      fill: '#ef4444',
                      fontSize: 12
                    }}
                  />
                  <Bar dataKey="bid" radius={[4, 4, 0, 0]} animationDuration={300}>
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <footer className="mt-12 text-center">
          <p className="text-xs text-slate-400">© 2026 consologist.com</p>
        </footer>
      </div>
    </div>
  )
}
