"use client";

import { usePathname } from "next/navigation";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

const PAGE_TITLES: Record<string, string> = {
  "/dashboard": "דשבורד",
  "/campaigns": "קמפיינים",
  "/campaigns/new": "קמפיין חדש",
  "/leads": "ניהול לידים",
  "/settings": "הגדרות",
};

function resolveTitle(pathname: string) {
  if (PAGE_TITLES[pathname]) return PAGE_TITLES[pathname];
  if (pathname.startsWith("/campaigns/")) return "פרטי קמפיין";
  return "AdGenius AI";
}

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Topbar title={resolveTitle(pathname)} />
        <main className="flex-1 p-4 pb-24 md:p-8 md:pb-8 max-w-[1400px] w-full mx-auto">{children}</main>
      </div>
    </div>
  );
}
