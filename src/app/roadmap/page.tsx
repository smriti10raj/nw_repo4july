import type { Metadata } from "next";
import { CheckCircle2, CircleDashed, CircleDot } from "lucide-react";
import { getRoadmap, type RoadmapItem, type RoadmapStatus } from "@/lib/db";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Build Roadmap",
  description: "Live progress of everything being built into CalcVerse, pulled straight from the database.",
};

export const dynamic = "force-dynamic";

const STATUS_META: Record<RoadmapStatus, { label: string; color: string; icon: typeof CheckCircle2 }> = {
  done: { label: "Done", color: "#10b981", icon: CheckCircle2 },
  in_progress: { label: "In progress", color: "#f59e0b", icon: CircleDot },
  planned: { label: "Planned", color: "#9498ad", icon: CircleDashed },
};

function groupByPhase(items: RoadmapItem[]) {
  const groups = new Map<string, RoadmapItem[]>();
  for (const item of items) {
    if (!groups.has(item.phase)) groups.set(item.phase, []);
    groups.get(item.phase)!.push(item);
  }
  return [...groups.entries()];
}

export default async function RoadmapPage() {
  const items = await getRoadmap();
  const phases = groupByPhase(items);
  const doneCount = items.filter((i) => i.status === "done").length;
  const overallPercent = items.length ? Math.round((doneCount / items.length) * 100) : 0;

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <p className="text-sm font-semibold" style={{ color: "var(--domain-math)" }}>
        Live from the database
      </p>
      <h1 className="mt-1 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
        Build Roadmap
      </h1>
      <p className="mt-2 max-w-xl text-[var(--muted)]">
        Every phase of building CalcVerse&apos;s save &amp; share feature, tracked as rows in
        Postgres and rendered here in real time — not a static changelog.
      </p>

      <div className="glass-card mt-8 rounded-2xl p-6">
        <div className="flex items-baseline justify-between">
          <span className="text-sm font-medium">Overall progress</span>
          <span className="font-display text-lg font-semibold">{overallPercent}%</span>
        </div>
        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-black/5 dark:bg-white/5">
          <div
            className="h-full rounded-full transition-all"
            style={{
              width: `${overallPercent}%`,
              background: "linear-gradient(90deg, var(--domain-finance), var(--domain-math))",
            }}
          />
        </div>
        <p className="mt-2 text-xs text-[var(--muted)]">
          {doneCount} of {items.length} steps complete
        </p>
      </div>

      <div className="mt-10 space-y-8">
        {phases.map(([phase, phaseItems]) => {
          const phaseDone = phaseItems.filter((i) => i.status === "done").length;
          return (
            <section key={phase}>
              <div className="mb-3 flex items-center justify-between">
                <h2 className="font-display text-lg font-semibold">{phase}</h2>
                <span className="text-xs text-[var(--muted)]">
                  {phaseDone}/{phaseItems.length}
                </span>
              </div>
              <div className="glass-card divide-y divide-current/10 overflow-hidden rounded-2xl">
                {phaseItems.map((item) => {
                  const meta = STATUS_META[item.status];
                  const Icon = meta.icon;
                  return (
                    <div key={item.id} className="flex items-start gap-3 px-5 py-4">
                      <Icon
                        className={cn("mt-0.5 h-4 w-4 shrink-0", item.status === "in_progress" && "animate-pulse")}
                        style={{ color: meta.color }}
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="font-medium">{item.feature}</p>
                          <span
                            className="rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide"
                            style={{
                              background: `color-mix(in srgb, ${meta.color} 15%, transparent)`,
                              color: meta.color,
                            }}
                          >
                            {meta.label}
                          </span>
                        </div>
                        <p className="mt-0.5 text-sm text-[var(--muted)]">{item.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
