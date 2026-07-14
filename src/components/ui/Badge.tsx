import clsx from "clsx";

type Tone = "gold" | "success" | "danger" | "info" | "warning" | "muted";

const TONE_STYLES: Record<Tone, string> = {
  gold: "bg-accent-gold/15 text-accent-gold-soft border-accent-gold/30",
  success: "bg-success/15 text-success border-success/30",
  danger: "bg-danger/15 text-danger border-danger/30",
  info: "bg-info/15 text-info border-info/30",
  warning: "bg-warning/15 text-warning border-warning/30",
  muted: "bg-text-muted/10 text-text-secondary border-border-strong",
};

export default function Badge({ children, tone = "muted" }: { children: React.ReactNode; tone?: Tone }) {
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-medium whitespace-nowrap",
        TONE_STYLES[tone]
      )}
    >
      {children}
    </span>
  );
}
