"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

interface ChartLine {
  key: string;
  color: string;
}

interface CustomLineChartProps {
  data: any[];
  lines: ChartLine[];
  height?: number;
  formatTime: (timestamp: string) => string;
  title?: string;
}

export function CustomLineChart({
  data,
  lines,
  height = 300, // slightly taller for better visuals
  formatTime,
  title,
}: CustomLineChartProps) {
  return (
    <div className="w-full">
      {title && (
        <h3 className="text-lg font-semibold mb-4 text-gray-700">{title}</h3>
      )}

      <ResponsiveContainer width="100%" height={height}>
        <LineChart
          data={data}
          margin={{ top: 10, right: 20, left: 0, bottom: 10 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />

          <XAxis
            dataKey="timestamp"
            tickFormatter={formatTime}
            stroke="#6B7280"
            tick={{ fontSize: 12 }}
            minTickGap={15} // prevent overlapping ticks
          />

          <YAxis
            stroke="#6B7280"
            tick={{ fontSize: 12 }}
            width={50} // space for larger numbers
          />

          <Tooltip
            contentStyle={{
              backgroundColor: "#ffffff",
              border: "1px solid #E5E7EB",
              borderRadius: "8px",
              padding: "8px 12px",
            }}
            labelFormatter={formatTime}
          />

          <Legend
            verticalAlign="top"
            height={36}
            wrapperStyle={{ fontSize: "12px" }}
          />

          {lines.map((line) => (
            <Line
              key={line.key}
              type="monotone"
              dataKey={line.key}
              stroke={line.color}
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4 }}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
