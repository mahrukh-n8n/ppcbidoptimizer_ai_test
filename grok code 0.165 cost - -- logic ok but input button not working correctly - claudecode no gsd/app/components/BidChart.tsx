'use client';

import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  ReferenceLine,
  Tooltip,
  Cell,
} from 'recharts';
import { PlacementData } from '@/lib/types';
import { CurrencyUtils } from '@/lib/currency-utils';

interface BidChartProps {
  placements: PlacementData[];
  baseBid: number;
  className?: string;
}

export function BidChart({ placements, baseBid, className = '' }: BidChartProps) {
  // Prepare data for the chart
  const chartData = placements.map((placement) => ({
    name: placement.placement.abbreviation,
    bid: placement.maxBid,
    fullName: placement.placement.name,
  }));

  // Custom tooltip component
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white p-3 border border-gray-300 rounded shadow-lg">
          <p className="font-medium text-gray-900">{data.fullName}</p>
          <p className="text-indigo-600">
            {CurrencyUtils.formatCurrency(data.bid)}
          </p>
        </div>
      );
    }
    return null;
  };

  // Define colors for bars
  const barColors = [
    'rgb(99, 102, 241)', // indigo-600
    'rgb(147, 51, 234)', // violet-600
    'rgb(236, 72, 153)', // pink-500
  ];

  // Calculate Y-axis domain to show 0 to max bid with some padding
  const maxBid = Math.max(...placements.map(p => p.maxBid), baseBid);
  const yMax = Math.ceil(maxBid * 1.2 / 0.25) * 0.25; // Round up to nearest $0.25

  return (
    <div className={`bg-white rounded-lg shadow-sm border border-gray-200 p-6 ${className}`}>
      <h3 className="text-lg font-semibold text-gray-900 mb-6 text-center">
        Bid Optimization Visualization
      </h3>

      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={chartData}
            margin={{
              top: 20,
              right: 30,
              left: 20,
              bottom: 5,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
            <XAxis
              dataKey="name"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#6b7280', fontSize: 12 }}
            />
            <YAxis
              domain={[0, yMax]}
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#6b7280', fontSize: 12 }}
              tickFormatter={(value) => `$${value.toFixed(2)}`}
            />
            <Tooltip content={<CustomTooltip />} />
            {/* Reference line for base bid */}
            <ReferenceLine
              y={baseBid}
              stroke="#dc2626"
              strokeDasharray="5 5"
              label={{
                value: `Base: ${CurrencyUtils.formatCurrency(baseBid)}`,
                position: 'top',
                fill: '#dc2626',
                fontSize: 12,
              }}
            />
            <Bar
              dataKey="bid"
              radius={[4, 4, 0, 0]}
              fill="currentColor"
            >
              {chartData.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={barColors[index % barColors.length]}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 flex items-center justify-center">
        <div className="flex items-center space-x-6 text-xs text-gray-500">
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-indigo-600 rounded"></div>
            <span>TOS</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-violet-600 rounded"></div>
            <span>ROS</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-pink-500 rounded"></div>
            <span>PP</span>
          </div>
          <div className="flex items-center space-x-4 ml-4">
            <div className="flex items-center space-x-2">
              <div className="w-4 h-0.5 bg-red-600 opacity-50"></div>
              <span>Base Bid</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}