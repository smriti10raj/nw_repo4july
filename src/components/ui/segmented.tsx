"use client";

import { cn } from "@/lib/utils";

interface SegmentedControlProps<T extends string> {
  value: T;
  onChange: (value: T) => void;
  options: { value: T; label: string }[];
  className?: string;
  accent?: string;
}

export function SegmentedControl<T extends string>({
  value,
  onChange,
  options,
  className,
  accent,
}: SegmentedControlProps<T>) {
  return (
    <div
      className={cn(
        "inline-flex rounded-xl p-1",
        className
      )}
      style={{ background: "color-mix(in srgb, var(--foreground) 5%, transparent)" }}
    >
      {options.map((o) => {
        const active = o.value === value;
        return (
          <button
            key={o.value}
            type="button"
            onClick={() => onChange(o.value)}
            className={cn(
              "rounded-lg px-3.5 py-1.5 text-sm font-medium transition-all",
              active ? "text-white shadow-sm" : "text-[var(--muted)] hover:text-[var(--foreground)]"
            )}
            style={active ? { background: accent ?? "var(--domain-math)" } : undefined}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
