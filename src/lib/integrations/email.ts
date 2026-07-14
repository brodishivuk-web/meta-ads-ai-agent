import type { Campaign, Lead } from "../types";

/**
 * Sends a "new lead" email alert via Resend when RESEND_API_KEY is configured.
 * Without it, the notification is simply recorded as simulated so the UI can
 * still show the automation firing end-to-end.
 */
export async function sendLeadNotification(
  notificationEmail: string | null,
  lead: Lead,
  campaign: Campaign | undefined
): Promise<{ ok: boolean; mode: "live" | "simulated"; error?: string }> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey || !notificationEmail) return { ok: true, mode: "simulated" };

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        from: "leads@meta-ads-ai-agent.dev",
        to: notificationEmail,
        subject: `ליד חדש: ${lead.name} (${campaign?.name ?? "קמפיין"})`,
        html: `<p>התקבל ליד חדש מהקמפיין <strong>${campaign?.name ?? ""}</strong></p>
               <p>שם: ${lead.name}<br/>טלפון: ${lead.phone}<br/>אימייל: ${lead.email}</p>`,
      }),
    });
    return { ok: res.ok, mode: "live" };
  } catch (err) {
    return { ok: false, mode: "live", error: (err as Error).message };
  }
}
