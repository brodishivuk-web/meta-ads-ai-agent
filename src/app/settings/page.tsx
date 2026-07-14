"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, Loader2, Save, XCircle } from "lucide-react";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";

interface SettingsForm {
  metaApiToken: string;
  openAiApiKey: string;
  crmWebhookUrl: string;
  googleSheetsUrl: string;
  notificationEmail: string;
}

export default function SettingsPage() {
  const [form, setForm] = useState<SettingsForm>({
    metaApiToken: "",
    openAiApiKey: "",
    crmWebhookUrl: "",
    googleSheetsUrl: "",
    notificationEmail: "",
  });
  const [connected, setConnected] = useState({ meta: false, openAi: false, sheets: false, crm: false });
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetch("/api/settings")
      .then((res) => res.json())
      .then((json) => {
        setConnected(json.connected);
        setForm((prev) => ({ ...prev, notificationEmail: json.user.notificationEmail ?? "" }));
      });
  }, []);

  async function save() {
    setSaving(true);
    setSaved(false);
    const res = await fetch("/api/settings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const json = await res.json();
    setSaving(false);
    if (json.ok) {
      setSaved(true);
      const statusRes = await fetch("/api/settings");
      const statusJson = await statusRes.json();
      setConnected(statusJson.connected);
    }
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <Card className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold">חיבורי API</h2>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-sm text-text-secondary">Meta Marketing API Token</label>
            <Badge tone={connected.meta ? "success" : "muted"}>
              {connected.meta ? <CheckCircle2 size={12} /> : <XCircle size={12} />}
              {connected.meta ? "מחובר" : "לא מחובר (מצב Demo)"}
            </Badge>
          </div>
          <input
            type="password"
            placeholder="EAAG..."
            className="w-full rounded-lg bg-bg-elevated border border-border-strong px-4 py-2.5 text-sm focus:outline-none focus:border-accent-gold"
            value={form.metaApiToken}
            onChange={(e) => setForm({ ...form, metaApiToken: e.target.value })}
            dir="ltr"
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-sm text-text-secondary">OpenAI API Key (GPT-4o + DALL-E)</label>
            <Badge tone={connected.openAi ? "success" : "muted"}>
              {connected.openAi ? <CheckCircle2 size={12} /> : <XCircle size={12} />}
              {connected.openAi ? "מחובר" : "לא מחובר (מצב Demo)"}
            </Badge>
          </div>
          <input
            type="password"
            placeholder="sk-..."
            className="w-full rounded-lg bg-bg-elevated border border-border-strong px-4 py-2.5 text-sm focus:outline-none focus:border-accent-gold"
            value={form.openAiApiKey}
            onChange={(e) => setForm({ ...form, openAiApiKey: e.target.value })}
            dir="ltr"
          />
        </div>
      </Card>

      <Card className="space-y-4">
        <h2 className="font-semibold">אוטומציות</h2>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-sm text-text-secondary">Google Sheets Web App URL</label>
            <Badge tone={connected.sheets ? "success" : "muted"}>{connected.sheets ? "מחובר" : "לא מוגדר"}</Badge>
          </div>
          <input
            placeholder="https://script.google.com/macros/s/..."
            className="w-full rounded-lg bg-bg-elevated border border-border-strong px-4 py-2.5 text-sm focus:outline-none focus:border-accent-gold"
            value={form.googleSheetsUrl}
            onChange={(e) => setForm({ ...form, googleSheetsUrl: e.target.value })}
            dir="ltr"
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-sm text-text-secondary">CRM Webhook URL</label>
            <Badge tone={connected.crm ? "success" : "muted"}>{connected.crm ? "מחובר" : "לא מוגדר"}</Badge>
          </div>
          <input
            placeholder="https://your-crm.com/webhooks/leads"
            className="w-full rounded-lg bg-bg-elevated border border-border-strong px-4 py-2.5 text-sm focus:outline-none focus:border-accent-gold"
            value={form.crmWebhookUrl}
            onChange={(e) => setForm({ ...form, crmWebhookUrl: e.target.value })}
            dir="ltr"
          />
        </div>

        <div>
          <label className="block text-sm text-text-secondary mb-1.5">אימייל להתראות על לידים חדשים</label>
          <input
            type="email"
            placeholder="you@example.com"
            className="w-full rounded-lg bg-bg-elevated border border-border-strong px-4 py-2.5 text-sm focus:outline-none focus:border-accent-gold"
            value={form.notificationEmail}
            onChange={(e) => setForm({ ...form, notificationEmail: e.target.value })}
            dir="ltr"
          />
          <p className="text-[11px] text-text-muted mt-1">
            שליחה בפועל דורשת RESEND_API_KEY בהגדרות הסביבה של הפרויקט.
          </p>
        </div>
      </Card>

      <div className="flex items-center gap-3 justify-end">
        {saved && <span className="text-xs text-success">נשמר בהצלחה</span>}
        <Button onClick={save} disabled={saving}>
          {saving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
          שמירת הגדרות
        </Button>
      </div>
    </div>
  );
}
