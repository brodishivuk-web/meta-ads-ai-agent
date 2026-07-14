import { DollarSign, MousePointerClick, Target, Users } from "lucide-react";
import { getStore } from "@/lib/store";
import StatCard from "@/components/StatCard";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import PerformanceChart from "@/components/charts/PerformanceChart";
import LeadsDonut from "@/components/charts/LeadsDonut";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const { campaigns, leads, history } = getStore();

  const totals = campaigns.reduce(
    (acc, c) => {
      acc.spend += c.metrics.spend;
      acc.impressions += c.metrics.impressions;
      acc.clicks += c.metrics.clicks;
      acc.leads += c.metrics.leads;
      return acc;
    },
    { spend: 0, impressions: 0, clicks: 0, leads: 0 }
  );
  const cpl = totals.leads ? totals.spend / totals.leads : 0;

  const leadsByStatus = leads.reduce<Record<string, number>>((acc, l) => {
    acc[l.status] = (acc[l.status] ?? 0) + 1;
    return acc;
  }, {});

  const topCampaigns = campaigns
    .slice()
    .sort((a, b) => b.metrics.leads - a.metrics.leads)
    .slice(0, 4);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={<DollarSign size={18} />} label="סה״כ הוצאה" value={`₪${totals.spend.toLocaleString()}`} delay={0} />
        <StatCard icon={<Users size={18} />} label="סה״כ לידים" value={totals.leads.toLocaleString()} delay={0.05} />
        <StatCard icon={<MousePointerClick size={18} />} label="קליקים" value={totals.clicks.toLocaleString()} delay={0.1} />
        <StatCard icon={<Target size={18} />} label="עלות לליד" value={`₪${cpl.toFixed(2)}`} delay={0.15} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold">ביצועים - 14 ימים אחרונים</h2>
          </div>
          <PerformanceChart data={history} />
        </Card>

        <Card>
          <h2 className="font-semibold mb-4">התפלגות לידים לפי סטטוס</h2>
          <LeadsDonut data={leadsByStatus} />
        </Card>
      </div>

      <Card>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold">קמפיינים מובילים</h2>
          <Link href="/campaigns" className="text-sm text-accent-gold-soft hover:underline">
            לכל הקמפיינים
          </Link>
        </div>
        <div className="overflow-x-auto -mx-2">
          <table className="w-full text-sm min-w-[560px]">
            <thead>
              <tr className="text-text-secondary text-right border-b border-border-subtle">
                <th className="font-medium py-2 px-2">קמפיין</th>
                <th className="font-medium py-2 px-2">סטטוס</th>
                <th className="font-medium py-2 px-2">לידים</th>
                <th className="font-medium py-2 px-2">הוצאה</th>
                <th className="font-medium py-2 px-2">CPL</th>
              </tr>
            </thead>
            <tbody>
              {topCampaigns.map((c) => (
                <tr key={c.id} className="border-b border-border-subtle/50 last:border-0">
                  <td className="py-3 px-2">
                    <Link href={`/campaigns/${c.id}`} className="hover:text-accent-gold-soft font-medium">
                      {c.name}
                    </Link>
                  </td>
                  <td className="py-3 px-2">
                    <Badge
                      tone={
                        c.status === "ACTIVE" ? "success" : c.status === "PAUSED" ? "warning" : c.status === "DRAFT" ? "info" : "muted"
                      }
                    >
                      {c.status === "ACTIVE" ? "פעיל" : c.status === "PAUSED" ? "מושהה" : c.status === "DRAFT" ? "טיוטה" : "הושלם"}
                    </Badge>
                  </td>
                  <td className="py-3 px-2">{c.metrics.leads}</td>
                  <td className="py-3 px-2">₪{c.metrics.spend.toLocaleString()}</td>
                  <td className="py-3 px-2">₪{c.metrics.cpl.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
