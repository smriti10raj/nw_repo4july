"use client";

import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

export function ResultStat({
  label,
  value,
  accent,
  size = "lg",
  className,
}: {
  label: string;
  value: string;
  accent?: string;
  size?: "sm" | "lg";
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col", className)}>
      <span className="text-xs font-medium uppercase tracking-wide text-[var(--muted)]">
        {label}
      </span>
      <AnimatePresence mode="popLayout">
        <motion.span
          key={value}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className={cn(
            "font-display font-semibold tracking-tight tabular-nums",
            size === "lg" ? "text-3xl sm:text-4xl" : "text-xl"
          )}
          style={{ color: accent }}
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}

export function ResultPanel({
  children,
  accent,
  className,
}: {
  children: React.ReactNode;
  accent: string;
  className?: string;
}) {
  return (
    <div
      className={cn("glass-card animate-in rounded-2xl p-6", className)}
      style={{
        background: `linear-gradient(160deg, color-mix(in srgb, ${accent} 12%, transparent), transparent 60%)`,
      }}
    >
      {children}
    </div>
  );
}
