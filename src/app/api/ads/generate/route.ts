import { NextResponse } from "next/server";
import { getStore, uid } from "@/lib/store";
import { generateAdCopy, generateAdImage, resolveOpenAiKey } from "@/lib/integrations/ai";

export async function POST(request: Request) {
  const body = await request.json();
  const { campaignId } = body as { campaignId: string };
  const store = getStore();
  const campaign = store.campaigns.find((c) => c.id === campaignId);
  if (!campaign) return NextResponse.json({ error: "קמפיין לא נמצא" }, { status: 404 });

  const openAiKey = resolveOpenAiKey(store.user.openAiApiKey);
  const copy = await generateAdCopy(openAiKey, {
    objective: campaign.objective,
    productDescription: campaign.productDescription,
    audience: campaign.audience,
  });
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

  return NextResponse.json({ ad, mode: copy.mode });
}
