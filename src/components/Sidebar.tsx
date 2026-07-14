"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { LayoutDashboard, Megaphone, Users, Settings, Sparkles } from "lucide-react";
import clsx from "clsx";

const NAV = [
  { href: "/dashboard", label: "דשבורד", icon: LayoutDashboard },
  { href: "/campaigns", label: "קמפיינים", icon: Megaphone },
  { href: "/leads", label: "לידים", icon: Users },
  { href: "/settings", label: "הגדרות", icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden md:flex md:w-64 flex-col border-l border-border-subtle bg-bg-secondary/60 backdrop-blur-xl shrink-0">
      <div className="h-16 flex items-center gap-2 px-6 border-b border-border-subtle">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-gold-soft to-accent-gold flex items-center justify-center">
          <Sparkles size={18} className="text-bg-primary" />
        </div>
        <span className="font-bold text-lg gold-gradient-text">AdGenius AI</span>
      </div>

      <nav className="flex-1 px-3 py-6 space-y-1">
        {NAV.map((item) => {
          const active = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href));
          const Icon = item.icon;
          return (
            <Link key={item.href} href={item.href} className="relative block">
              {active && (
                <motion.div
                  layoutId="sidebar-active"
                  className="absolute inset-0 rounded-xl bg-bg-elevated border border-accent-gold/30"
                  transition={{ type: "spring", stiffness: 400, damping: 35 }}
                />
              )}
              <div
                className={clsx(
                  "relative flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors",
                  active ? "text-accent-gold-soft" : "text-text-secondary hover:text-text-primary"
                )}
              >
                <Icon size={18} />
                {item.label}
              </div>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 mx-3 mb-4 rounded-xl bg-bg-elevated border border-border-subtle text-xs text-text-secondary">
        <p className="font-semibold text-text-primary mb-1">מצב Demo פעיל</p>
        <p>חבר Meta API ו-OpenAI בהגדרות כדי לעבור למצב חי.</p>
      </div>
    </aside>
  );
}
