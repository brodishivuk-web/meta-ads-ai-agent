import { NextResponse } from "next/server";
import { getStore } from "@/lib/store";

export async function GET() {
  const { leads, campaigns } = getStore();
  const enriched = leads
    .slice()
    .sort((a, b) => +new Date(b.receivedAt) - +new Date(a.receivedAt))
    .map((lead) => ({
      ...lead,
      campaignName: campaigns.find((c) => c.id === lead.campaignId)?.name ?? "-",
    }));
  return NextResponse.json({ leads: enriched });
}
