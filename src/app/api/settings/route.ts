import { NextResponse } from "next/server";
import { getStore } from "@/lib/store";
import { resolveOpenAiKey } from "@/lib/integrations/ai";

export async function GET() {
  const { user } = getStore();
  return NextResponse.json({
    user: {
      ...user,
      metaApiToken: user.metaApiToken ? "•".repeat(12) : null,
      openAiApiKey: user.openAiApiKey ? "•".repeat(12) : null,
    },
    connected: {
      meta: Boolean(user.metaApiToken),
      openAi: Boolean(resolveOpenAiKey(user.openAiApiKey)),
      sheets: Boolean(user.googleSheetsUrl),
      crm: Boolean(user.crmWebhookUrl),
    },
  });
}

export async function POST(request: Request) {
  const body = await request.json();
  const store = getStore();

  if (typeof body.metaApiToken === "string") store.user.metaApiToken = body.metaApiToken || null;
  if (typeof body.openAiApiKey === "string") store.user.openAiApiKey = body.openAiApiKey || null;
  if (typeof body.crmWebhookUrl === "string") store.user.crmWebhookUrl = body.crmWebhookUrl || null;
  if (typeof body.googleSheetsUrl === "string") store.user.googleSheetsUrl = body.googleSheetsUrl || null;
  if (typeof body.notificationEmail === "string") store.user.notificationEmail = body.notificationEmail || null;

  return NextResponse.json({ ok: true });
}
