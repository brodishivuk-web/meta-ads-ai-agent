import { NextResponse } from "next/server";
import { getStore } from "@/lib/store";
import { fetchMetaInsights, suggestBudgetOptimization } from "@/lib/integrations/meta";

export async function POST(_request: Request, ctx: RouteContext<"/api/campaigns/[id]/optimize">) {
  const { id } = await ctx.params;
  const store = getStore();
  const campaign = store.campaigns.find((c) => c.id === id);
  if (!campaign) return NextResponse.json({ error: "קמפיין לא נמצא" }, { status: 404 });

  const insights = await fetchMetaInsights(store.user.metaApiToken, campaign.id, campaign.metrics);
  campaign.metrics = insights.data;

  const suggestions = suggestBudgetOptimization(store.campaigns);
  return NextResponse.json({ campaign, suggestions, mode: insights.mode });
}
