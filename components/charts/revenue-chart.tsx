"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import { RevenuePoint } from "@/types";

interface Props {
  data: RevenuePoint[];
}

export function RevenueChart({ data }: Props) {
  return (
    <div className="bg-white rounded-2xl border p-5 h-[300px]">
      <h3 className="text-lg font-semibold mb-4">Revenue Trend</h3>

      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="revenue" strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
