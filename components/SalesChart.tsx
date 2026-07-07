"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

type SalesData = {
  year: string;
  sales: number;
};

type SalesChartProps = {
  data: SalesData[];
};

export default function SalesChart({ data }: SalesChartProps) {
  return (
    <div className="bg-white rounded-xl shadow p-5">
      <h2 className="text-2xl font-bold mb-4">Sales Chart</h2>

      <ResponsiveContainer width="100%" height={350}>
        <BarChart data={data}>
          <XAxis dataKey="year" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="sales" fill="#2563eb" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}