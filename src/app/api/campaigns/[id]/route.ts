import { NextResponse } from "next/server";
import { getStore } from "@/lib/store";

export async function GET(_request: Request, ctx: RouteContext<"/api/campaigns/[id]">) {
  const { id } = await ctx.params;
  const { campaigns, ads } = getStore();
  const campaign = campaigns.find((c) => c.id === id);
  if (!campaign) return NextResponse.json({ error: "קמפיין לא נמצא" }, { status: 404 });
  const campaignAds = ads.filter((a) => a.campaignId === id);
  return NextResponse.json({ campaign, ads: campaignAds });
}

export async function PATCH(request: Request, ctx: RouteContext<"/api/campaigns/[id]">) {
  const { id } = await ctx.params;
  const body = await request.json();
  const { campaigns } = getStore();
  const campaign = campaigns.find((c) => c.id === id);
  if (!campaign) return NextResponse.json({ error: "קמפיין לא נמצא" }, { status: 404 });

  if (body.status) campaign.status = body.status;
  if (typeof body.budgetDaily === "number") campaign.budgetDaily = body.budgetDaily;

  return NextResponse.json({ campaign });
}
