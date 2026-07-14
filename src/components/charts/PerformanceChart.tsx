"use client";

import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { DailyPoint } from "@/lib/types";

export default function PerformanceChart({ data }: { data: DailyPoint[] }) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <AreaChart data={data} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
        <defs>
          <linearGradient id="spendGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#d4af37" stopOpacity={0.4} />
            <stop offset="100%" stopColor="#d4af37" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="leadsGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#22c55e" stopOpacity={0.4} />
            <stop offset="100%" stopColor="#22c55e" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid stroke="#262626" strokeDasharray="4 4" vertical={false} />
        <XAxis
          dataKey="date"
          stroke="#6b6b6b"
          fontSize={11}
          tickFormatter={(v: string) => v.slice(5)}
          reversed
        />
        <YAxis stroke="#6b6b6b" fontSize={11} width={36} />
        <Tooltip
          contentStyle={{
            background: "#1a1a1a",
            border: "1px solid #3a3a3a",
            borderRadius: 12,
            direction: "rtl",
            fontSize: 12,
          }}
          labelStyle={{ color: "#fff" }}
        />
        <Area type="monotone" dataKey="spend" name="הוצאה (₪)" stroke="#d4af37" fill="url(#spendGradient)" strokeWidth={2} />
        <Area type="monotone" dataKey="leads" name="לידים" stroke="#22c55e" fill="url(#leadsGradient)" strokeWidth={2} />
      </AreaChart>
    </ResponsiveContainer>
  );
}
