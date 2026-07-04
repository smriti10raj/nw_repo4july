"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Share2, Check, Copy, Loader2 } from "lucide-react";
import { useCalculatorSnapshot } from "@/lib/calculator-state";
import { cn } from "@/lib/utils";

type Status = "idle" | "saving" | "saved" | "error";

export function SaveShareButton({
  domain,
  slug,
  accent,
}: {
  domain: string;
  slug: string;
  accent: string;
}) {
  const getSnapshot = useCalculatorSnapshot();
  const [status, setStatus] = React.useState<Status>("idle");
  const [url, setUrl] = React.useState("");
  const [copied, setCopied] = React.useState(false);

  async function handleClick() {
    if (status === "saved") {
      setStatus("idle");
      return;
    }
    setStatus("saving");
    try {
      const res = await fetch("/api/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ domain, slug, state: getSnapshot() }),
      });
      if (!res.ok) throw new Error("save failed");
      const data = await res.json();
      setUrl(`${window.location.origin}/s/${data.id}`);
      setStatus("saved");
      setCopied(false);
    } catch {
      setStatus("error");
    }
  }

  async function copyLink() {
    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <div className="relative">
      <button
        type="button"
        onClick={handleClick}
        className="glass-card flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-transform hover:scale-105 active:scale-95"
      >
        {status === "saving" ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <Share2 className="h-4 w-4" style={{ color: accent }} />
        )}
        {status === "saving" ? "Saving…" : "Save & Share"}
      </button>

      <AnimatePresence>
        {status === "saved" && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.15 }}
            className="glass-card absolute right-0 top-full z-20 mt-2 w-72 rounded-xl p-3 shadow-xl"
            style={{ background: "rgb(var(--surface) / 0.98)" }}
          >
            <p className="mb-2 text-xs font-medium text-[var(--muted)]">
              Shareable link created
            </p>
            <div className="flex items-center gap-2">
              <input
                readOnly
                value={url}
                onFocus={(e) => e.currentTarget.select()}
                className="field flex-1 py-1.5 text-xs"
              />
              <button
                onClick={copyLink}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-white transition-transform hover:scale-105 active:scale-95"
                style={{ background: accent }}
                aria-label="Copy link"
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {status === "error" && (
        <p className={cn("absolute right-0 top-full mt-1 text-xs text-red-500")}>
          Couldn&apos;t save — try again.
        </p>
      )}
    </div>
  );
}
