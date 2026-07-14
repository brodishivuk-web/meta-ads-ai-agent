import type { Metadata } from "next";
import { Heebo } from "next/font/google";
import "./globals.css";
import AppShell from "@/components/AppShell";

const heebo = Heebo({
  variable: "--font-heebo",
  subsets: ["latin", "hebrew"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "AdGenius AI - סוכן קמפיינים אוטונומי",
  description: "מערכת AI אוטונומית לבניית וניהול קמפיינים בפייסבוק (Meta Ads)",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="he" dir="rtl" className={`${heebo.variable} h-full antialiased`}>
      <body className="min-h-full bg-bg-primary text-text-primary">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
