import type { Campaign, CampaignObjective } from "../types";

const GRAPH_API_BASE = "https://graph.facebook.com/v21.0";

const OBJECTIVE_MAP: Record<CampaignObjective, string> = {
  LEAD_GENERATION: "OUTCOME_LEADS",
  TRAFFIC: "OUTCOME_TRAFFIC",
  CONVERSIONS: "OUTCOME_SALES",
  BRAND_AWARENESS: "OUTCOME_AWARENESS",
  ENGAGEMENT: "OUTCOME_ENGAGEMENT",
};

export interface MetaCampaignPayload {
  name: string;
  objective: CampaignObjective;
  budgetDaily: number;
  adAccountId: string;
}

interface MetaApiResult<T> {
  ok: boolean;
  mode: "live" | "simulated";
  data: T;
  error?: string;
}

/**
 * Creates a campaign on Meta Marketing API when a real token is supplied.
 * Falls back to a simulated response so the product is fully demoable without credentials.
 */
export async function createMetaCampaign(
  token: string | null,
  payload: MetaCampaignPayload
): Promise<MetaApiResult<{ id: string }>> {
  if (!token) {
    return {
      ok: true,
      mode: "simulated",
      data: { id: `sim_${Date.now()}` },
    };
  }

  try {
    const res = await fetch(`${GRAPH_API_BASE}/act_${payload.adAccountId}/campaigns`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: payload.name,
        objective: OBJECTIVE_MAP[payload.objective],
        status: "PAUSED",
        special_ad_categories: [],
        daily_budget: Math.round(payload.budgetDaily * 100),
        access_token: token,
      }),
    });

    const json = await res.json();
    if (!res.ok) {
      return { ok: false, mode: "live", data: { id: "" }, error: json?.error?.message ?? "Meta API error" };
    }
    return { ok: true, mode: "live", data: { id: json.id } };
  } catch (err) {
    return { ok: false, mode: "live", data: { id: "" }, error: (err as Error).message };
  }
}

/**
 * Fetches insights (performance metrics) for a campaign.
 * Real mode calls the Graph API `insights` edge; simulated mode nudges existing metrics
 * so the dashboard feels alive when no token is configured.
 */
export async function fetchMetaInsights(
  token: string | null,
  metaCampaignId: string,
  current: Campaign["metrics"]
): Promise<MetaApiResult<Campaign["metrics"]>> {
  if (!token || metaCampaignId.startsWith("sim_")) {
    const jitter = (n: number, pct: number) => Math.max(0, Math.round(n * (1 + (Math.random() * 2 - 1) * pct)));
    const impressions = current.impressions + jitter(2000, 0.4);
    const clicks = current.clicks + jitter(60, 0.4);
    const spend = Number((current.spend + jitter(35, 0.3)).toFixed(2));
    const leads = current.leads + (Math.random() > 0.6 ? 1 : 0);
    const ctr = impressions ? Number(((clicks / impressions) * 100).toFixed(2)) : 0;
    const cpl = leads ? Number((spend / leads).toFixed(2)) : 0;
    return { ok: true, mode: "simulated", data: { impressions, clicks, spend, leads, ctr, cpl } };
  }

  try {
    const res = await fetch(
      `${GRAPH_API_BASE}/${metaCampaignId}/insights?fields=impressions,clicks,spend,ctr&access_token=${token}`
    );
    const json = await res.json();
    if (!res.ok) {
      return { ok: false, mode: "live", data: current, error: json?.error?.message ?? "Meta API error" };
    }
    const row = json?.data?.[0];
    if (!row) return { ok: true, mode: "live", data: current };
    return {
      ok: true,
      mode: "live",
      data: {
        ...current,
        impressions: Number(row.impressions ?? current.impressions),
        clicks: Number(row.clicks ?? current.clicks),
        spend: Number(row.spend ?? current.spend),
        ctr: Number(row.ctr ?? current.ctr),
      },
    };
  } catch (err) {
    return { ok: false, mode: "live", data: current, error: (err as Error).message };
  }
}

/**
 * Suggests a daily budget reallocation based on cost-per-lead across active campaigns.
 * This is the "optimization" step referenced in the spec: cheaper CPL campaigns get more budget.
 */
export function suggestBudgetOptimization(campaigns: Campaign[]) {
  const active = campaigns.filter((c) => c.status === "ACTIVE" && c.metrics.leads > 0);
  if (active.length < 2) return [];

  const avgCpl = active.reduce((sum, c) => sum + c.metrics.cpl, 0) / active.length;

  return active.map((c) => {
    const efficiency = avgCpl / (c.metrics.cpl || avgCpl);
    const suggestedBudget = Math.round(c.budgetDaily * Math.min(1.5, Math.max(0.6, efficiency)));
    return {
      campaignId: c.id,
      currentBudget: c.budgetDaily,
      suggestedBudget,
      reason:
        efficiency > 1.05
          ? "עלות-ליד נמוכה מהממוצע - מומלץ להגדיל תקציב"
          : efficiency < 0.95
          ? "עלות-ליד גבוהה מהממוצע - מומלץ להקטין תקציב"
          : "ביצועים תקינים - תקציב נשאר ללא שינוי",
    };
  });
}
