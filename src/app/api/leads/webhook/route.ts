import { NextResponse } from "next/server";
import { getStore, uid } from "@/lib/store";
import { syncLeadToSheet, syncLeadToCrm } from "@/lib/integrations/sheets";
import { sendLeadNotification } from "@/lib/integrations/email";
import type { Lead } from "@/lib/types";

const DEMO_NAMES = ["רועי שרון", "ליאור כץ", "עדי וייס", "אורי בן חמו", "קרן אלון", "יובל שגיא"];

/**
 * Simulates Meta's lead-ads webhook delivering a new lead in real time.
 * In production Meta calls this endpoint directly (subscribed via the app's webhook config);
 * here it can also be triggered manually from the Leads page for demo purposes.
 */
export async function POST(request: Request) {
  const store = getStore();
  const body = await request.json().catch(() => ({}));

  const campaign =
    store.campaigns.find((c) => c.id === body.campaignId) ??
    store.campaigns.find((c) => c.status === "ACTIVE") ??
    store.campaigns[0];
  const ad = store.ads.find((a) => a.campaignId === campaign.id) ?? store.ads[0];

  const lead: Lead = {
    id: uid("lead"),
    campaignId: campaign.id,
    adId: ad?.id ?? "",
    name: body.name ?? DEMO_NAMES[Math.floor(Math.random() * DEMO_NAMES.length)],
    phone: body.phone ?? `05${Math.floor(Math.random() * 9)}-${Math.floor(1000000 + Math.random() * 8999999)}`,
    email: body.email ?? `lead${Date.now()}@example.com`,
    status: "NEW",
    receivedAt: new Date().toISOString(),
  };
  store.leads.unshift(lead);
  campaign.metrics.leads += 1;

  const [sheet, crm, email] = await Promise.all([
    syncLeadToSheet(store.user.googleSheetsUrl, lead, campaign),
    syncLeadToCrm(store.user.crmWebhookUrl, lead, campaign),
    sendLeadNotification(store.user.notificationEmail, lead, campaign),
  ]);

  return NextResponse.json({
    lead,
    automations: { sheet, crm, email },
  });
}
