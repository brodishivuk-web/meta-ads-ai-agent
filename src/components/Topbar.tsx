"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Megaphone, Users, Settings } from "lucide-react";
import clsx from "clsx";

const MOBILE_NAV = [
  { href: "/dashboard", label: "דשבורד", icon: LayoutDashboard },
  { href: "/campaigns", label: "קמפיינים", icon: Megaphone },
  { href: "/leads", label: "לידים", icon: Users },
  { href: "/settings", label: "הגדרות", icon: Settings },
];

export default function Topbar({ title }: { title: string }) {
  const pathname = usePathname();

  return (
    <>
      <header className="h-16 border-b border-border-subtle flex items-center justify-between px-4 md:px-8 bg-bg-primary/80 backdrop-blur-xl sticky top-0 z-20">
        <h1 className="text-lg font-bold">{title}</h1>
        <Link
          href="/campaigns/new"
          className="hidden sm:inline-flex items-center gap-2 rounded-lg bg-gradient-to-l from-accent-gold-soft to-accent-gold text-bg-primary text-sm font-semibold px-4 py-2 hover:brightness-110 transition"
        >
          + קמפיין חדש
        </Link>
      </header>

      <nav className="md:hidden fixed bottom-0 inset-x-0 z-30 border-t border-border-subtle bg-bg-secondary/95 backdrop-blur-xl flex justify-around py-2">
        {MOBILE_NAV.map((item) => {
          const active = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href));
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={clsx(
                "flex flex-col items-center gap-1 px-3 py-1 text-xs min-w-[44px] min-h-[44px] justify-center",
                active ? "text-accent-gold-soft" : "text-text-secondary"
              )}
            >
              <Icon size={20} />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </>
  );
}
