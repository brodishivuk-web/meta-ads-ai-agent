"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Download, Loader2, RefreshCcw, Zap } from "lucide-react";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import type { Lead, LeadStatus } from "@/lib/types";

type LeadRow = Lead & { campaignName: string };

const STATUS_LABELS: Record<LeadStatus, string> = {
  NEW: "חדש",
  CONTACTED: "יצרנו קשר",
  QUALIFIED: "כשיר",
  WON: "נסגר בהצלחה",
  LOST: "אבד",
};

const STATUS_TONE: Record<LeadStatus, "info" | "warning" | "gold" | "success" | "danger"> = {
  NEW: "info",
  CONTACTED: "warning",
  QUALIFIED: "gold",
  WON: "success",
  LOST: "danger",
};

const FILTERS: (LeadStatus | "ALL")[] = ["ALL", "NEW", "CONTACTED", "QUALIFIED", "WON", "LOST"];

export default function LeadsPage() {
  const [leads, setLeads] = useState<LeadRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<LeadStatus | "ALL">("ALL");
  const [simulating, setSimulating] = useState(false);
  const [flash, setFlash] = useState<string | null>(null);

  async function load() {
    setLoading(true);
    const res = await fetch("/api/leads");
    const json = await res.json();
    setLeads(json.leads);
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  async function updateStatus(id: string, status: LeadStatus) {
    setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, status } : l)));
    await fetch(`/api/leads/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
  }

  async function simulateLead() {
    setSimulating(true);
    setFlash(null);
    const res = await fetch("/api/leads/webhook", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({}),
    });
    const json = await res.json();
    setFlash(
      `התקבל ליד חדש: ${json.lead.name}. אוטומציות: Google Sheets ${
        json.automations.sheet.mode === "live" ? "נשלח" : "מדומה"
      }, CRM ${json.automations.crm.mode === "live" ? "נשלח" : "מדומה"}, אימייל ${
        json.automations.email.mode === "live" ? "נשלח" : "מדומה"
      }.`
    );
    await load();
    setSimulating(false);
  }

  const filtered = filter === "ALL" ? leads : leads.filter((l) => l.status === filter);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-full px-3 py-1.5 text-xs font-medium border transition ${
                filter === f
                  ? "border-accent-gold bg-accent-gold/10 text-accent-gold-soft"
                  : "border-border-strong text-text-secondary hover:text-text-primary"
              }`}
            >
              {f === "ALL" ? "הכל" : STATUS_LABELS[f]}
            </button>
          ))}
        </div>

        <div className="flex gap-2">
          <Button variant="secondary" onClick={load} disabled={loading}>
            <RefreshCcw size={16} className={loading ? "animate-spin" : ""} />
            רענון
          </Button>
          <a href="/api/leads/export">
            <Button variant="secondary">
              <Download size={16} />
              ייצוא CSV
            </Button>
          </a>
          <Button onClick={simulateLead} disabled={simulating}>
            {simulating ? <Loader2 size={16} className="animate-spin" /> : <Zap size={16} />}
            סימולציית ליד חדש
          </Button>
        </div>
      </div>

      {flash && (
        <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}>
          <Card className="!py-3 border-accent-gold/40 bg-accent-gold/5 text-sm text-accent-gold-soft">{flash}</Card>
        </motion.div>
      )}

      <Card className="!p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[680px]">
            <thead>
              <tr className="text-text-secondary text-right border-b border-border-subtle">
                <th className="font-medium py-3 px-4">שם</th>
                <th className="font-medium py-3 px-4">טלפון</th>
                <th className="font-medium py-3 px-4">אימייל</th>
                <th className="font-medium py-3 px-4">קמפיין</th>
                <th className="font-medium py-3 px-4">התקבל</th>
                <th className="font-medium py-3 px-4">סטטוס</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((lead) => (
                <tr key={lead.id} className="border-b border-border-subtle/50 last:border-0 hover:bg-bg-elevated/50">
                  <td className="py-3 px-4 font-medium">{lead.name}</td>
                  <td className="py-3 px-4 text-text-secondary" dir="ltr">
                    {lead.phone}
                  </td>
                  <td className="py-3 px-4 text-text-secondary" dir="ltr">
                    {lead.email}
                  </td>
                  <td className="py-3 px-4 text-text-secondary">{lead.campaignName}</td>
                  <td className="py-3 px-4 text-text-muted text-xs">
                    {new Date(lead.receivedAt).toLocaleDateString("he-IL")}
                  </td>
                  <td className="py-3 px-4">
                    <select
                      value={lead.status}
                      onChange={(e) => updateStatus(lead.id, e.target.value as LeadStatus)}
                      className="bg-transparent text-xs cursor-pointer focus:outline-none"
                    >
                      {(Object.keys(STATUS_LABELS) as LeadStatus[]).map((s) => (
                        <option key={s} value={s} className="bg-bg-elevated text-text-primary">
                          {STATUS_LABELS[s]}
                        </option>
                      ))}
                    </select>
                    <div className="mt-1">
                      <Badge tone={STATUS_TONE[lead.status]}>{STATUS_LABELS[lead.status]}</Badge>
                    </div>
                  </td>
                </tr>
              ))}
              {!loading && filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="text-center py-10 text-text-muted text-sm">
                    אין לידים בסטטוס זה
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
