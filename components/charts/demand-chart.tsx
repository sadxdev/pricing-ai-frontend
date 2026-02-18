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
import { DemandPoint } from "@/types";

interface Props {
  data: DemandPoint[];
}

export function DemandChart({ data }: Props) {
  return (
    <div className="bg-white rounded-2xl border p-5 h-[300px]">
      <h3 className="text-lg font-semibold mb-4">Demand Trend</h3>

      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="demand" strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
