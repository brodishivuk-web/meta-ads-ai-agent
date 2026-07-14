import { getStore } from "@/lib/store";

function csvEscape(value: string) {
  if (/[",\n]/.test(value)) return `"${value.replace(/"/g, '""')}"`;
  return value;
}

export async function GET() {
  const { leads, campaigns } = getStore();
  const header = ["שם", "טלפון", "אימייל", "קמפיין", "סטטוס", "תאריך קבלה"];
  const rows = leads.map((l) => [
    l.name,
    l.phone,
    l.email,
    campaigns.find((c) => c.id === l.campaignId)?.name ?? "",
    l.status,
    new Date(l.receivedAt).toLocaleString("he-IL"),
  ]);

  const csv = "﻿" + [header, ...rows].map((row) => row.map(csvEscape).join(",")).join("\n");

  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="leads-${new Date().toISOString().slice(0, 10)}.csv"`,
    },
  });
}
