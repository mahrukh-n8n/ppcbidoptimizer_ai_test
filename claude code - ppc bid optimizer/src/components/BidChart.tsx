// Recharts bar chart visualization

'use client';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';
import type { ChartDataPoint } from '@/types/bid.types';

interface BidChartProps {
  data: ChartDataPoint[];
  baseBid: number;
}

export function BidChart({ data, baseBid }: BidChartProps) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md h-full">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">Bid Visualization</h2>
      <ResponsiveContainer width="100%" height={400}>
        <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis
            dataKey="name"
            tick={{ fill: '#4b5563', fontSize: 12 }}
            axisLine={{ stroke: '#9ca3af' }}
          />
          <YAxis
            label={{ value: 'Bid ($)', angle: -90, position: 'insideLeft', fill: '#4b5563' }}
            tick={{ fill: '#4b5563', fontSize: 12 }}
            axisLine={{ stroke: '#9ca3af' }}
          />
          <Tooltip
            formatter={(value: number) => `$${value.toFixed(2)}`}
            contentStyle={{
              backgroundColor: '#ffffff',
              border: '1px solid #e5e7eb',
              borderRadius: '0.375rem',
            }}
          />
          <Legend
            wrapperStyle={{ paddingTop: '20px' }}
            iconType="rect"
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
              fontSize: 12,
            }}
          />
          <Bar
            dataKey="bid"
            fill="#8884d8"
            radius={[4, 4, 0, 0]}
            name="Max Bid"
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
