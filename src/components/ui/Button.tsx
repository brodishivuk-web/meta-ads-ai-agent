import clsx from "clsx";
import type { ButtonHTMLAttributes } from "react";

type Variant = "primary" | "secondary" | "ghost" | "danger";

const VARIANT_STYLES: Record<Variant, string> = {
  primary:
    "bg-gradient-to-l from-accent-gold-soft to-accent-gold text-bg-primary hover:brightness-110 shadow-sm",
  secondary: "bg-bg-elevated border border-border-strong text-text-primary hover:border-accent-gold/50",
  ghost: "text-text-secondary hover:text-text-primary hover:bg-bg-elevated",
  danger: "bg-danger/15 text-danger border border-danger/30 hover:bg-danger/25",
};

export default function Button({
  variant = "primary",
  className,
  disabled,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return (
    <button
      className={clsx(
        "inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition disabled:opacity-50 disabled:cursor-not-allowed min-h-[44px]",
        VARIANT_STYLES[variant],
        className
      )}
      disabled={disabled}
      {...props}
    />
  );
}
