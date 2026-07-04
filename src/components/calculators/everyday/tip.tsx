"use client";

import * as React from "react";
import { NumberField } from "@/components/ui/field";
import { ResultPanel, ResultStat } from "@/components/ui/stat";
import { formatCurrency } from "@/lib/utils";
import { domains } from "@/lib/calculators";
import { cn } from "@/lib/utils";
import { useSharedState } from "@/lib/calculator-state";

const ACCENT = domains.everyday.color;
const PRESETS = [10, 15, 18, 20, 25];

export default function TipCalculator() {
  const [bill, setBill] = useSharedState("bill", 84.5);
  const [tipPercent, setTipPercent] = useSharedState("tipPercent", 18);
  const [people, setPeople] = useSharedState("people", 2);

  const tipAmount = bill * (tipPercent / 100);
  const total = bill + tipAmount;
  const perPerson = total / Math.max(1, people);
  const tipPerPerson = tipAmount / Math.max(1, people);

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.1fr_1fr]">
      <div className="glass-card space-y-5 rounded-2xl p-6">
        <NumberField label="Bill amount" prefix="$" value={bill} onChange={setBill} min={0} />

        <div>
          <span className="mb-1.5 flex items-baseline justify-between text-sm font-medium">
            Tip percentage
            <span className="text-[var(--muted)]">{tipPercent}%</span>
          </span>
          <div className="mb-3 flex gap-2">
            {PRESETS.map((p) => (
              <button
                key={p}
                onClick={() => setTipPercent(p)}
                className={cn(
                  "flex-1 rounded-lg py-1.5 text-sm font-medium transition-all",
                  tipPercent === p
                    ? "text-white"
                    : "bg-black/[0.03] text-[var(--muted)] hover:text-[var(--foreground)] dark:bg-white/5"
                )}
                style={tipPercent === p ? { background: ACCENT } : undefined}
              >
                {p}%
              </button>
            ))}
          </div>
          <input
            type="range"
            min={0}
            max={40}
            value={tipPercent}
            onChange={(e) => setTipPercent(Number(e.target.value))}
            className="w-full accent-[var(--domain-everyday)]"
          />
        </div>

        <NumberField
          label="Split between"
          suffix="people"
          value={people}
          onChange={(v) => setPeople(Math.max(1, Math.round(v)))}
          min={1}
        />
      </div>

      <ResultPanel accent={ACCENT}>
        <ResultStat label="Total per person" value={formatCurrency(perPerson)} accent={ACCENT} />
        <div className="mt-6 grid grid-cols-2 gap-6">
          <ResultStat label="Tip amount" value={formatCurrency(tipAmount)} size="sm" />
          <ResultStat label="Total bill" value={formatCurrency(total)} size="sm" />
        </div>
        {people > 1 && (
          <p className="mt-4 text-xs text-[var(--muted)]">
            Includes {formatCurrency(tipPerPerson)} tip per person
          </p>
        )}
      </ResultPanel>
    </div>
  );
}
