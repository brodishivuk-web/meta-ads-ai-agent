"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

const STATUS_LABELS: Record<string, string> = {
  NEW: "חדש",
  CONTACTED: "יצרנו קשר",
  QUALIFIED: "כשיר",
  WON: "נסגר בהצלחה",
  LOST: "אבד",
};

const STATUS_COLORS: Record<string, string> = {
  NEW: "#3b82f6",
  CONTACTED: "#f59e0b",
  QUALIFIED: "#d4af37",
  WON: "#22c55e",
  LOST: "#ef4444",
};

export default function LeadsDonut({ data }: { data: Record<string, number> }) {
  const chartData = Object.entries(data).map(([status, value]) => ({
    name: STATUS_LABELS[status] ?? status,
    value,
    color: STATUS_COLORS[status] ?? "#6b6b6b",
  }));

  return (
    <div className="flex flex-col md:flex-row items-center gap-4">
      <ResponsiveContainer width="100%" height={220} className="max-w-[220px]">
        <PieChart>
          <Pie data={chartData} dataKey="value" nameKey="name" innerRadius={55} outerRadius={90} paddingAngle={3}>
            {chartData.map((entry) => (
              <Cell key={entry.name} fill={entry.color} stroke="#0a0a0a" strokeWidth={2} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{ background: "#1a1a1a", border: "1px solid #3a3a3a", borderRadius: 12, fontSize: 12 }}
          />
        </PieChart>
      </ResponsiveContainer>
      <div className="flex flex-col gap-2 w-full">
        {chartData.map((entry) => (
          <div key={entry.name} className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full" style={{ background: entry.color }} />
              <span className="text-text-secondary">{entry.name}</span>
            </div>
            <span className="font-semibold">{entry.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
