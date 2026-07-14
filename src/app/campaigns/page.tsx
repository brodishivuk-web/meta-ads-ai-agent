import Link from "next/link";
import { Plus } from "lucide-react";
import { getStore } from "@/lib/store";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";

export const dynamic = "force-dynamic";

const OBJECTIVE_LABELS: Record<string, string> = {
  LEAD_GENERATION: "יצירת לידים",
  TRAFFIC: "תנועה",
  CONVERSIONS: "המרות",
  BRAND_AWARENESS: "מודעות מותג",
  ENGAGEMENT: "מעורבות",
};

const STATUS_LABELS: Record<string, string> = {
  ACTIVE: "פעיל",
  PAUSED: "מושהה",
  DRAFT: "טיוטה",
  COMPLETED: "הושלם",
};

const STATUS_TONE: Record<string, "success" | "warning" | "info" | "muted"> = {
  ACTIVE: "success",
  PAUSED: "warning",
  DRAFT: "info",
  COMPLETED: "muted",
};

export default async function CampaignsPage() {
  const { campaigns } = getStore();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-text-secondary text-sm">{campaigns.length} קמפיינים</p>
        <Link href="/campaigns/new">
          <Button>
            <Plus size={16} />
            קמפיין חדש
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {campaigns.map((c) => (
          <Link key={c.id} href={`/campaigns/${c.id}`}>
            <Card className="h-full hover:border-accent-gold/40 transition-colors flex flex-col gap-4">
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-semibold leading-tight">{c.name}</h3>
                <Badge tone={STATUS_TONE[c.status]}>{STATUS_LABELS[c.status]}</Badge>
              </div>
              <p className="text-xs text-text-secondary line-clamp-2">{c.productDescription}</p>
              <Badge tone="gold">{OBJECTIVE_LABELS[c.objective]}</Badge>
              <div className="grid grid-cols-3 gap-2 text-center pt-2 border-t border-border-subtle">
                <div>
                  <p className="text-lg font-bold">{c.metrics.leads}</p>
                  <p className="text-[11px] text-text-muted">לידים</p>
                </div>
                <div>
                  <p className="text-lg font-bold">₪{c.metrics.spend.toLocaleString()}</p>
                  <p className="text-[11px] text-text-muted">הוצאה</p>
                </div>
                <div>
                  <p className="text-lg font-bold">₪{c.budgetDaily}</p>
                  <p className="text-[11px] text-text-muted">תקציב יומי</p>
                </div>
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
