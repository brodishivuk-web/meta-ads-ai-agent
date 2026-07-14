"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Pause, Play, Sparkles, TrendingUp } from "lucide-react";
import Button from "@/components/ui/Button";
import type { Campaign } from "@/lib/types";

export default function CampaignActions({ campaign }: { campaign: Campaign }) {
  const router = useRouter();
  const [busy, setBusy] = useState<string | null>(null);
  const [note, setNote] = useState<string | null>(null);

  async function toggleStatus() {
    setBusy("status");
    const next = campaign.status === "ACTIVE" ? "PAUSED" : "ACTIVE";
    await fetch(`/api/campaigns/${campaign.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: next }),
    });
    setBusy(null);
    router.refresh();
  }

  async function optimize() {
    setBusy("optimize");
    setNote(null);
    const res = await fetch(`/api/campaigns/${campaign.id}/optimize`, { method: "POST" });
    const json = await res.json();
    setNote(
      json.mode === "live"
        ? "בוצע סנכרון ביצועים חי מול Meta ואופטימיזציית תקציב."
        : "בוצעה סימולציית ביצועים ואופטימיזציית תקציב (מצב Demo)."
    );
    setBusy(null);
    router.refresh();
  }

  async function generateVariant() {
    setBusy("variant");
    await fetch("/api/ads/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ campaignId: campaign.id }),
    });
    setBusy(null);
    router.refresh();
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        <Button variant="secondary" onClick={toggleStatus} disabled={busy !== null || campaign.status === "DRAFT"}>
          {busy === "status" ? (
            <Loader2 size={16} className="animate-spin" />
          ) : campaign.status === "ACTIVE" ? (
            <Pause size={16} />
          ) : (
            <Play size={16} />
          )}
          {campaign.status === "ACTIVE" ? "השהה קמפיין" : "הפעל קמפיין"}
        </Button>

        <Button variant="secondary" onClick={optimize} disabled={busy !== null}>
          {busy === "optimize" ? <Loader2 size={16} className="animate-spin" /> : <TrendingUp size={16} />}
          סנכרן ואופטימז תקציב
        </Button>

        <Button variant="secondary" onClick={generateVariant} disabled={busy !== null}>
          {busy === "variant" ? <Loader2 size={16} className="animate-spin" /> : <Sparkles size={16} />}
          צור וריאציית מודעה
        </Button>
      </div>
      {note && <p className="text-xs text-accent-gold-soft">{note}</p>}
    </div>
  );
}
