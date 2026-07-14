import { NextResponse } from "next/server";
import { getStore } from "@/lib/store";

export async function GET() {
  const { campaigns, leads, history } = getStore();

  const totals = campaigns.reduce(
    (acc, c) => {
      acc.spend += c.metrics.spend;
      acc.impressions += c.metrics.impressions;
      acc.clicks += c.metrics.clicks;
      acc.leads += c.metrics.leads;
      return acc;
    },
    { spend: 0, impressions: 0, clicks: 0, leads: 0 }
  );

  const avgCtr = totals.impressions ? (totals.clicks / totals.impressions) * 100 : 0;
  const avgCpl = totals.leads ? totals.spend / totals.leads : 0;

  const leadsByStatus = leads.reduce<Record<string, number>>((acc, l) => {
    acc[l.status] = (acc[l.status] ?? 0) + 1;
    return acc;
  }, {});

  const activeCampaigns = campaigns.filter((c) => c.status === "ACTIVE").length;

  return NextResponse.json({
    totals: { ...totals, ctr: Number(avgCtr.toFixed(2)), cpl: Number(avgCpl.toFixed(2)) },
    activeCampaigns,
    totalCampaigns: campaigns.length,
    totalLeads: leads.length,
    leadsByStatus,
    history,
  });
}
