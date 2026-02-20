"use client";

import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";

interface PlacementData {
  maxBid: number;
}

interface BidChartProps {
  baseBid: number;
  placements: {
    TOS: PlacementData;
    ROS: PlacementData;
    PP: PlacementData;
  };
}

interface ChartDataItem {
  name: string;
  bid: number;
  fullName: string;
}

export function BidChart({ baseBid, placements }: BidChartProps): React.ReactElement {
  // Create chart data array
  const data: ChartDataItem[] = [
    { name: "TOS", bid: placements.TOS.maxBid, fullName: "Top of Search" },
    { name: "ROS", bid: placements.ROS.maxBid, fullName: "Rest of Search" },
    { name: "PP", bid: placements.PP.maxBid, fullName: "Product Pages" },
  ];

  // Currency formatter for axis and tooltip
  const formatCurrency = (value: number): string => {
    return `$${value.toFixed(2)}`;
  };

  // Custom tooltip component
  const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number }>; label?: string }) => {
    if (active && payload && payload.length) {
      const bidValue = payload[0].value;
      // Get full name based on label
      const fullName = label === "TOS" ? "Top of Search" : label === "ROS" ? "Rest of Search" : "Product Pages";
      return (
        <div className="bg-white border border-slate-200 rounded-lg shadow-lg p-3">
          <p className="text-sm font-medium text-slate-700">{fullName}</p>
          <p className="text-lg font-semibold text-indigo-600">
            {formatCurrency(bidValue)}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="w-full h-full min-h-[300px] flex-1">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          margin={{
            top: 15,
            right: 30,
            left: 20,
            bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis
            dataKey="fullName"
            tick={{ fontSize: 12, fill: "#64748b" }}
            tickLine={{ stroke: "#cbd5e1" }}
            axisLine={{ stroke: "#cbd5e1" }}
          />
          <YAxis
            tickFormatter={formatCurrency}
            tick={{ fontSize: 12, fill: "#64748b" }}
            tickLine={{ stroke: "#cbd5e1" }}
            axisLine={{ stroke: "#cbd5e1" }}
            label={{
              value: "Max Bid ($)",
              angle: -90,
              position: "insideLeft",
              style: { textAnchor: "middle", fontSize: 12, fill: "#64748b" },
            }}
          />
          <Tooltip content={<CustomTooltip />} formatter={(value) => [formatCurrency(Number(value)), "Max Bid"]} />
          <ReferenceLine
            x={baseBid}
            stroke="red"
            strokeDasharray="5 5"
            label={{
              value: "Base Bid",
              position: "insideTopRight",
              fill: "#dc2626",
              fontSize: 11,
            }}
          />
          <Bar
            dataKey="bid"
            fill="#4f46e5"
            radius={[4, 4, 0, 0]}
            name="Max Bid"
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default BidChart;
