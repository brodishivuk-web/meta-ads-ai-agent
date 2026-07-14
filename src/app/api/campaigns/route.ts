import { NextResponse } from "next/server";
import { getStore, uid } from "@/lib/store";
import { createMetaCampaign } from "@/lib/integrations/meta";
import { generateAdCopy, generateAdImage, resolveOpenAiKey } from "@/lib/integrations/ai";
import type { Campaign, CampaignObjective } from "@/lib/types";

export async function GET() {
  const { campaigns } = getStore();
  return NextResponse.json({ campaigns });
}

export async function POST(request: Request) {
  const body = await request.json();
  const { name, objective, budgetDaily, audience, productDescription } = body as {
    name: string;
    objective: CampaignObjective;
    budgetDaily: number;
    audience: string;
    productDescription: string;
  };

  if (!name || !objective || !budgetDaily || !audience || !productDescription) {
    return NextResponse.json({ error: "חסרים שדות חובה" }, { status: 400 });
  }

  const store = getStore();

  const metaResult = await createMetaCampaign(store.user.metaApiToken, {
    name,
    objective,
    budgetDaily,
    adAccountId: "demo",
  });

  const campaign: Campaign = {
    id: uid("cmp"),
    name,
    objective,
    budgetDaily,
    status: "DRAFT",
    audience,
    productDescription,
    createdAt: new Date().toISOString(),
    metrics: { spend: 0, impressions: 0, clicks: 0, leads: 0, ctr: 0, cpl: 0 },
  };
  store.campaigns.unshift(campaign);

  const openAiKey = resolveOpenAiKey(store.user.openAiApiKey);
  const copy = await generateAdCopy(openAiKey, { objective, productDescription, audience });
  const image = await generateAdImage(openAiKey, copy.imagePrompt);

  const ad = {
    id: uid("ad"),
    campaignId: campaign.id,
    headline: copy.headline,
    primaryText: copy.primaryText,
    description: copy.description,
    imagePrompt: copy.imagePrompt,
    imageUrl: image.url,
    destinationUrl: "https://example.com/lp",
    performance: { impressions: 0, clicks: 0, spend: 0, leads: 0 },
  };
  store.ads.unshift(ad);

  return NextResponse.json({
    campaign,
    ad,
    meta: metaResult,
    creativeMode: copy.mode,
  });
}
