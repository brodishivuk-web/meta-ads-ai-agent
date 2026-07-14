"use client";

import { motion } from "framer-motion";
import Card from "./ui/Card";

export default function StatCard({
  icon,
  label,
  value,
  hint,
  delay = 0,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  hint?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
    >
      <Card className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <span className="text-sm text-text-secondary">{label}</span>
          <div className="w-9 h-9 rounded-lg bg-accent-gold/10 flex items-center justify-center text-accent-gold-soft">
            {icon}
          </div>
        </div>
        <div className="text-2xl md:text-3xl font-bold">{value}</div>
        {hint && <span className="text-xs text-text-muted">{hint}</span>}
      </Card>
    </motion.div>
  );
}
