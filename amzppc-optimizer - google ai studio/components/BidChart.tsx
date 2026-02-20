import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  ReferenceLine
} from 'recharts';
import { CalculationResult, PlacementType } from '../types';

interface BidChartProps {
  data: CalculationResult;
}

export const BidChart: React.FC<BidChartProps> = ({ data }) => {
  const chartData = [
    {
      name: 'Rest of Search',
      bid: data.restOfSearchBid,
      type: PlacementType.REST_OF_SEARCH,
    },
    {
      name: 'Product Pages',
      bid: data.productPagesBid,
      type: PlacementType.PRODUCT_PAGES,
    },
    {
      name: 'Top of Search',
      bid: data.topOfSearchBid,
      type: PlacementType.TOP_OF_SEARCH,
    },
  ];

  // Colors: TOS (Primary), PP (Secondary), ROS (Neutral)
  const getBarColor = (type: PlacementType) => {
    switch(type) {
      case PlacementType.TOP_OF_SEARCH: return '#4f46e5'; // Indigo-600
      case PlacementType.PRODUCT_PAGES: return '#8b5cf6'; // Violet-500
      case PlacementType.REST_OF_SEARCH: return '#94a3b8'; // Slate-400
      default: return '#cbd5e1';
    }
  };

  return (
    <div className="h-48 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={chartData}
          layout="vertical"
          margin={{ top: 5, right: 30, left: 10, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e2e8f0" />
          <XAxis type="number" tickFormatter={(value) => `$${value}`} stroke="#64748b" fontSize={11} />
          <YAxis 
            type="category" 
            dataKey="name" 
            width={100} 
            stroke="#64748b" 
            fontSize={11}
            tick={{fontSize: 10, fontWeight: 500}}
          />
          <Tooltip 
            cursor={{fill: '#f8fafc'}}
            formatter={(value: number) => [`$${value.toFixed(2)}`, 'Max Potential Bid']}
            contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
          />
          <ReferenceLine x={data.baseBid} stroke="#ef4444" strokeDasharray="3 3" label={{ position: 'top', value: 'Base', fill: '#ef4444', fontSize: 10 }} />
          <Bar dataKey="bid" radius={[0, 4, 4, 0]} barSize={20}>
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={getBarColor(entry.type)} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};
