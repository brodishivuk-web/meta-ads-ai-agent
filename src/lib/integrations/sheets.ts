import type { Campaign, Lead } from "../types";

/**
 * Pushes a lead row to a Google Sheets Apps Script Web App (or any CRM webhook).
 * Without a configured URL this is a no-op so the demo stays fully functional offline.
 */
export async function syncLeadToSheet(
  sheetsWebAppUrl: string | null,
  lead: Lead,
  campaign: Campaign | undefined
): Promise<{ ok: boolean; mode: "live" | "simulated"; error?: string }> {
  if (!sheetsWebAppUrl) return { ok: true, mode: "simulated" };

  try {
    const res = await fetch(sheetsWebAppUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: lead.name,
        phone: lead.phone,
        email: lead.email,
        campaign: campaign?.name ?? "",
        status: lead.status,
        receivedAt: lead.receivedAt,
      }),
    });
    return { ok: res.ok, mode: "live" };
  } catch (err) {
    return { ok: false, mode: "live", error: (err as Error).message };
  }
}

export async function syncLeadToCrm(
  crmWebhookUrl: string | null,
  lead: Lead,
  campaign: Campaign | undefined
): Promise<{ ok: boolean; mode: "live" | "simulated"; error?: string }> {
  if (!crmWebhookUrl) return { ok: true, mode: "simulated" };

  try {
    const res = await fetch(crmWebhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ lead, campaignName: campaign?.name }),
    });
    return { ok: res.ok, mode: "live" };
  } catch (err) {
    return { ok: false, mode: "live", error: (err as Error).message };
  }
}
