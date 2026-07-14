import { notFound } from "next/navigation";
import { getStore } from "@/lib/store";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import CampaignActions from "@/components/campaigns/CampaignActions";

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

export default async function CampaignDetailPage({ params }: PageProps<"/campaigns/[id]">) {
  const { id } = await params;
  const { campaigns, ads } = getStore();
  const campaign = campaigns.find((c) => c.id === id);
  if (!campaign) notFound();
  const campaignAds = ads.filter((a) => a.campaignId === id);

  return (
    <div className="space-y-6">
      <Card>
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-xl font-bold">{campaign.name}</h2>
              <Badge tone={STATUS_TONE[campaign.status]}>{STATUS_LABELS[campaign.status]}</Badge>
              <Badge tone="gold">{OBJECTIVE_LABELS[campaign.objective]}</Badge>
            </div>
            <p className="text-sm text-text-secondary max-w-xl">{campaign.productDescription}</p>
            <p className="text-xs text-text-muted">קהל יעד: {campaign.audience}</p>
          </div>
          <CampaignActions campaign={campaign} />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mt-6 pt-6 border-t border-border-subtle">
          {[
            { label: "תקציב יומי", value: `₪${campaign.budgetDaily}` },
            { label: "הוצאה כוללת", value: `₪${campaign.metrics.spend.toLocaleString()}` },
            { label: "לידים", value: campaign.metrics.leads },
            { label: "CTR", value: `${campaign.metrics.ctr}%` },
            { label: "CPL", value: `₪${campaign.metrics.cpl.toFixed(2)}` },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-lg font-bold">{stat.value}</p>
              <p className="text-[11px] text-text-muted">{stat.label}</p>
            </div>
          ))}
        </div>
      </Card>

      <div>
        <h3 className="font-semibold mb-3">מודעות ({campaignAds.length})</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {campaignAds.map((ad) => (
            <Card key={ad.id} className="overflow-hidden !p-0">
              <div className="aspect-video bg-gradient-to-br from-accent-gold/20 via-bg-elevated to-bg-secondary flex items-center justify-center">
                {ad.imageUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={ad.imageUrl} alt={ad.headline} className="w-full h-full object-cover" />
                ) : (
                  <span className="text-xs text-text-muted px-6 text-center">
                    תצוגה מקדימה מדומה - חבר OpenAI API בהגדרות
                  </span>
                )}
              </div>
              <div className="p-4 space-y-2">
                <p className="font-semibold text-sm">{ad.headline}</p>
                <p className="text-xs text-text-secondary">{ad.primaryText}</p>
                <div className="grid grid-cols-3 gap-2 pt-2 border-t border-border-subtle text-center">
                  <div>
                    <p className="text-sm font-bold">{ad.performance.impressions.toLocaleString()}</p>
                    <p className="text-[10px] text-text-muted">חשיפות</p>
                  </div>
                  <div>
                    <p className="text-sm font-bold">{ad.performance.clicks.toLocaleString()}</p>
                    <p className="text-[10px] text-text-muted">קליקים</p>
                  </div>
                  <div>
                    <p className="text-sm font-bold">{ad.performance.leads}</p>
                    <p className="text-[10px] text-text-muted">לידים</p>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
