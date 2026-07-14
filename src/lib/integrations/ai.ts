import type { CampaignObjective } from "../types";

export interface CreativeBrief {
  objective: CampaignObjective;
  productDescription: string;
  audience: string;
}

export interface GeneratedCreative {
  headline: string;
  primaryText: string;
  description: string;
  imagePrompt: string;
  imageUrl: string;
  mode: "live" | "simulated";
}

/**
 * A user-supplied key (Settings page, in-memory) takes priority; falls back to
 * OPENAI_API_KEY on the server so the key survives serverless cold starts/redeploys.
 */
export function resolveOpenAiKey(userKey: string | null): string | null {
  return userKey || process.env.OPENAI_API_KEY || null;
}

const OBJECTIVE_HOOK: Record<CampaignObjective, string> = {
  LEAD_GENERATION: "השאירו פרטים עכשיו וקבלו",
  TRAFFIC: "גלו עוד על",
  CONVERSIONS: "הזמינו עכשיו ותתחילו ליהנות מ",
  BRAND_AWARENESS: "היכרו את",
  ENGAGEMENT: "ספרו לנו מה דעתכם על",
};

function mockCreative(brief: CreativeBrief): GeneratedCreative {
  const hook = OBJECTIVE_HOOK[brief.objective];
  return {
    headline: `${brief.productDescription} - הפתרון שקהל ${brief.audience.split(",")[0]} מחכה לו`,
    primaryText: `${hook} ${brief.productDescription}. מותאם במיוחד עבור ${brief.audience}. לזמן מוגבל.`,
    description: "לחצו כדי לגלות עוד ולהשאיר פרטים",
    imagePrompt: `Premium dark SaaS-style advertisement visual for: ${brief.productDescription}, targeting ${brief.audience}, gold accent lighting, photorealistic, 4k`,
    imageUrl: "",
    mode: "simulated",
  };
}

/**
 * Generates ad copy with GPT-4o when OPENAI_API_KEY is available, otherwise
 * falls back to a template-based Hebrew copywriter so the flow stays demoable.
 */
export async function generateAdCopy(
  apiKey: string | null,
  brief: CreativeBrief
): Promise<GeneratedCreative> {
  if (!apiKey) return mockCreative(brief);

  try {
    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-4o",
        response_format: { type: "json_object" },
        messages: [
          {
            role: "system",
            content:
              "אתה קופירייטר שיווקי מומחה למודעות Facebook/Meta Ads בעברית. החזר JSON בלבד עם המפתחות: headline, primaryText, description, imagePrompt (imagePrompt באנגלית, לשימוש ביצירת תמונה).",
          },
          {
            role: "user",
            content: `כתוב מודעת Meta Ads עבור: מטרה=${brief.objective}, מוצר/שירות=${brief.productDescription}, קהל יעד=${brief.audience}`,
          },
        ],
      }),
    });

    if (!res.ok) return mockCreative(brief);
    const json = await res.json();
    const content = JSON.parse(json.choices[0].message.content);
    return {
      headline: content.headline,
      primaryText: content.primaryText,
      description: content.description,
      imagePrompt: content.imagePrompt,
      imageUrl: "",
      mode: "live",
    };
  } catch {
    return mockCreative(brief);
  }
}

/**
 * Generates the creative image via DALL-E when OPENAI_API_KEY is available.
 * Returns an empty imageUrl in simulated mode; the UI renders a gradient placeholder instead.
 */
export async function generateAdImage(apiKey: string | null, prompt: string): Promise<{ url: string; mode: "live" | "simulated" }> {
  if (!apiKey) return { url: "", mode: "simulated" };

  try {
    const res = await fetch("https://api.openai.com/v1/images/generations", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "dall-e-3",
        prompt,
        n: 1,
        size: "1024x1024",
      }),
    });
    if (!res.ok) return { url: "", mode: "simulated" };
    const json = await res.json();
    return { url: json.data?.[0]?.url ?? "", mode: "live" };
  } catch {
    return { url: "", mode: "simulated" };
  }
}
