"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Search, CornerDownLeft, X } from "lucide-react";
import { calculators, domains } from "@/lib/calculators";
import { cn } from "@/lib/utils";

const OPEN_EVENT = "calcverse:open-search";

export function SearchTrigger({ className }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}
      className={cn(
        "group flex h-9 items-center gap-2 rounded-full glass-card px-3.5 text-sm text-[var(--muted)] transition-transform hover:scale-105 active:scale-95",
        className
      )}
    >
      <Search className="h-3.5 w-3.5" />
      <span className="hidden sm:inline">Search calculators</span>
      <kbd className="hidden items-center gap-0.5 rounded-md border border-current/10 bg-black/5 px-1.5 py-0.5 font-mono text-[10px] dark:bg-white/5 sm:flex">
        ⌘K
      </kbd>
    </button>
  );
}

export function SearchPalette() {
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const [activeIndex, setActiveIndex] = React.useState(0);
  const inputRef = React.useRef<HTMLInputElement>(null);
  const router = useRouter();

  const results = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return calculators.slice(0, 8);
    return calculators
      .filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.short.toLowerCase().includes(q) ||
          c.keywords.some((k) => k.toLowerCase().includes(q))
      )
      .slice(0, 8);
  }, [query]);

  function updateQuery(value: string) {
    setQuery(value);
    setActiveIndex(0);
  }

  React.useEffect(() => {
    function openPalette() {
      setQuery("");
      setActiveIndex(0);
      setOpen(true);
    }
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => {
          if (o) return false;
          openPalette();
          return true;
        });
      }
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener(OPEN_EVENT, openPalette);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener(OPEN_EVENT, openPalette);
    };
  }, []);

  React.useEffect(() => {
    if (open) {
      requestAnimationFrame(() => inputRef.current?.focus());
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  function go(index: number) {
    const item = results[index];
    if (!item) return;
    router.push(`/${item.domain}/${item.slug}`);
    setOpen(false);
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
        >
          <motion.div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -4 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
            className="glass-card relative w-full max-w-xl overflow-hidden rounded-2xl shadow-2xl"
            style={{ background: "rgb(var(--surface) / 0.95)" }}
          >
            <div className="flex items-center gap-3 border-b border-current/10 px-4 py-3">
              <Search className="h-4 w-4 shrink-0 text-[var(--muted)]" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => updateQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") {
                    e.preventDefault();
                    setActiveIndex((i) => Math.min(i + 1, results.length - 1));
                  } else if (e.key === "ArrowUp") {
                    e.preventDefault();
                    setActiveIndex((i) => Math.max(i - 1, 0));
                  } else if (e.key === "Enter") {
                    go(activeIndex);
                  }
                }}
                placeholder="Search 16 calculators..."
                className="w-full bg-transparent text-sm outline-none placeholder:text-[var(--muted)]"
              />
              <button
                onClick={() => setOpen(false)}
                className="rounded-md p-1 text-[var(--muted)] hover:bg-black/5 dark:hover:bg-white/5"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="max-h-[50vh] overflow-y-auto p-2">
              {results.length === 0 && (
                <p className="px-3 py-6 text-center text-sm text-[var(--muted)]">
                  No calculators match &quot;{query}&quot;
                </p>
              )}
              {results.map((c, i) => {
                const domain = domains[c.domain];
                const Icon = domain.icon;
                return (
                  <button
                    key={`${c.domain}-${c.slug}`}
                    onClick={() => go(i)}
                    onMouseEnter={() => setActiveIndex(i)}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors",
                      i === activeIndex && "bg-black/5 dark:bg-white/5"
                    )}
                  >
                    <span
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
                      style={{
                        background: `color-mix(in srgb, ${domain.color} 18%, transparent)`,
                        color: domain.color,
                      }}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium">{c.name}</span>
                      <span className="block truncate text-xs text-[var(--muted)]">
                        {c.short}
                      </span>
                    </span>
                    {i === activeIndex && (
                      <CornerDownLeft className="h-3.5 w-3.5 shrink-0 text-[var(--muted)]" />
                    )}
                  </button>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
