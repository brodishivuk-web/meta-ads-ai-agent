"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { Sparkles, Loader2, ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import type { Ad, Campaign, CampaignObjective } from "@/lib/types";

const OBJECTIVES: { value: CampaignObjective; label: string; desc: string }[] = [
  { value: "LEAD_GENERATION", label: "יצירת לידים", desc: "איסוף פרטי לקוחות פוטנציאליים" },
  { value: "TRAFFIC", label: "תנועה", desc: "הובלת גולשים לדף נחיתה או אתר" },
  { value: "CONVERSIONS", label: "המרות", desc: "מכירות או פעולות בעלות ערך באתר" },
  { value: "BRAND_AWARENESS", label: "מודעות מותג", desc: "חשיפה מקסימלית למותג" },
  { value: "ENGAGEMENT", label: "מעורבות", desc: "לייקים, תגובות ושיתופים" },
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.2 } },
};

export default function NewCampaignPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{ campaign: Campaign; ad: Ad; creativeMode: string } | null>(null);

  const [form, setForm] = useState({
    name: "",
    objective: "LEAD_GENERATION" as CampaignObjective,
    budgetDaily: 100,
    audience: "",
    productDescription: "",
  });

  const canContinue = form.name.trim() && form.audience.trim() && form.productDescription.trim();

  async function handleSubmit() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/campaigns", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "שגיאה ביצירת הקמפיין");
      setResult(json);
      setStep(3);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center gap-2">
        {[1, 2, 3].map((n) => (
          <div key={n} className={`h-1.5 flex-1 rounded-full ${step >= n ? "bg-accent-gold" : "bg-border-subtle"}`} />
        ))}
      </div>

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div key="step1" variants={fadeUp} initial="hidden" animate="visible" exit="exit">
            <Card className="space-y-5">
              <h2 className="text-lg font-semibold">פרטי בסיס</h2>

              <div>
                <label className="block text-sm text-text-secondary mb-1.5">שם הקמפיין</label>
                <input
                  className="w-full rounded-lg bg-bg-elevated border border-border-strong px-4 py-2.5 text-sm focus:outline-none focus:border-accent-gold"
                  placeholder="לדוגמה: מבצע קיץ - קורס דיגיטל"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-sm text-text-secondary mb-1.5">מטרת הקמפיין</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {OBJECTIVES.map((o) => (
                    <button
                      key={o.value}
                      onClick={() => setForm({ ...form, objective: o.value })}
                      className={`text-right rounded-lg border px-4 py-3 text-sm transition ${
                        form.objective === o.value
                          ? "border-accent-gold bg-accent-gold/10 text-accent-gold-soft"
                          : "border-border-strong bg-bg-elevated text-text-secondary hover:border-border-strong/80"
                      }`}
                    >
                      <p className="font-medium">{o.label}</p>
                      <p className="text-xs opacity-70">{o.desc}</p>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm text-text-secondary mb-1.5">תקציב יומי (₪)</label>
                <input
                  type="number"
                  min={20}
                  className="w-full rounded-lg bg-bg-elevated border border-border-strong px-4 py-2.5 text-sm focus:outline-none focus:border-accent-gold"
                  value={form.budgetDaily}
                  onChange={(e) => setForm({ ...form, budgetDaily: Number(e.target.value) })}
                />
              </div>

              <div className="flex justify-end">
                <Button onClick={() => setStep(2)} disabled={!form.name.trim() || form.budgetDaily < 1}>
                  המשך <ArrowLeft size={16} />
                </Button>
              </div>
            </Card>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div key="step2" variants={fadeUp} initial="hidden" animate="visible" exit="exit">
            <Card className="space-y-5">
              <h2 className="text-lg font-semibold">קהל יעד ומוצר</h2>

              <div>
                <label className="block text-sm text-text-secondary mb-1.5">תיאור המוצר / השירות</label>
                <textarea
                  rows={3}
                  className="w-full rounded-lg bg-bg-elevated border border-border-strong px-4 py-2.5 text-sm focus:outline-none focus:border-accent-gold resize-none"
                  placeholder="מה אתם מוכרים? מה הערך המרכזי ללקוח?"
                  value={form.productDescription}
                  onChange={(e) => setForm({ ...form, productDescription: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-sm text-text-secondary mb-1.5">קהל יעד</label>
                <textarea
                  rows={2}
                  className="w-full rounded-lg bg-bg-elevated border border-border-strong px-4 py-2.5 text-sm focus:outline-none focus:border-accent-gold resize-none"
                  placeholder="גיל, מיקום, תחומי עניין..."
                  value={form.audience}
                  onChange={(e) => setForm({ ...form, audience: e.target.value })}
                />
              </div>

              {error && <p className="text-sm text-danger">{error}</p>}

              <div className="flex justify-between">
                <Button variant="secondary" onClick={() => setStep(1)}>
                  <ArrowRight size={16} /> חזרה
                </Button>
                <Button onClick={handleSubmit} disabled={!canContinue || loading}>
                  {loading ? (
                    <>
                      <Loader2 size={16} className="animate-spin" /> ה-AI יוצר קריאייטיב...
                    </>
                  ) : (
                    <>
                      <Sparkles size={16} /> צור קמפיין עם AI
                    </>
                  )}
                </Button>
              </div>
            </Card>
          </motion.div>
        )}

        {step === 3 && result && (
          <motion.div key="step3" variants={fadeUp} initial="hidden" animate="visible" exit="exit">
            <Card className="space-y-5">
              <div className="flex items-center gap-2 text-success">
                <CheckCircle2 size={22} />
                <h2 className="text-lg font-semibold text-text-primary">הקמפיין נוצר בהצלחה!</h2>
              </div>

              <div className="rounded-xl border border-border-subtle overflow-hidden">
                <div className="aspect-video bg-gradient-to-br from-accent-gold/20 via-bg-elevated to-bg-secondary flex items-center justify-center">
                  {result.ad.imageUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={result.ad.imageUrl} alt="קריאייטיב" className="w-full h-full object-cover" />
                  ) : (
                    <div className="text-center px-6">
                      <Sparkles className="mx-auto mb-2 text-accent-gold-soft" size={28} />
                      <p className="text-xs text-text-muted">
                        תצוגה מקדימה מדומה (חבר OpenAI API בהגדרות ליצירת תמונה אמיתית)
                      </p>
                    </div>
                  )}
                </div>
                <div className="p-4 space-y-2 bg-bg-elevated">
                  <p className="font-semibold">{result.ad.headline}</p>
                  <p className="text-sm text-text-secondary">{result.ad.primaryText}</p>
                  <p className="text-xs text-accent-gold-soft">{result.ad.description}</p>
                </div>
              </div>

              <p className="text-xs text-text-muted">
                מצב יצירה: {result.creativeMode === "live" ? "GPT-4o חי" : "מדומה (Demo)"} · הקמפיין נשמר כטיוטה, ניתן להפעיל
                מדף פרטי הקמפיין.
              </p>

              <div className="flex justify-end">
                <Button onClick={() => router.push(`/campaigns/${result.campaign.id}`)}>
                  לצפייה בקמפיין <ArrowLeft size={16} />
                </Button>
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
