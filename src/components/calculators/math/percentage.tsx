"use client";

import * as React from "react";
import { NumberField } from "@/components/ui/field";
import { SegmentedControl } from "@/components/ui/segmented";
import { ResultPanel, ResultStat } from "@/components/ui/stat";
import { formatNumber } from "@/lib/utils";
import { domains } from "@/lib/calculators";
import { useSharedState } from "@/lib/calculator-state";

const ACCENT = domains.math.color;

type Mode = "of" | "is-what-percent" | "change";

export default function PercentageCalculator() {
  const [mode, setMode] = useSharedState<Mode>("mode", "of");
  const [a, setA] = useSharedState("a", 20);
  const [b, setB] = useSharedState("b", 150);

  let result = 0;
  let label = "";
  let sentence = "";

  if (mode === "of") {
    result = (a / 100) * b;
    label = "Result";
    sentence = `${formatNumber(a)}% of ${formatNumber(b)} is`;
  } else if (mode === "is-what-percent") {
    result = b !== 0 ? (a / b) * 100 : 0;
    label = "Percentage";
    sentence = `${formatNumber(a)} is this % of ${formatNumber(b)}:`;
  } else {
    result = a !== 0 ? ((b - a) / Math.abs(a)) * 100 : 0;
    label = "Change";
    sentence = `Going from ${formatNumber(a)} to ${formatNumber(b)} is a`;
  }

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.1fr_1fr]">
      <div className="glass-card space-y-5 rounded-2xl p-6">
        <SegmentedControl
          value={mode}
          onChange={setMode}
          accent={ACCENT}
          className="flex-wrap"
          options={[
            { value: "of", label: "X% of Y" },
            { value: "is-what-percent", label: "X is what % of Y" },
            { value: "change", label: "% change" },
          ]}
        />

        <div className="grid grid-cols-2 gap-4">
          <NumberField
            label={mode === "change" ? "From" : "X"}
            value={a}
            onChange={setA}
            suffix={mode === "of" ? "%" : undefined}
          />
          <NumberField label={mode === "change" ? "To" : "Y"} value={b} onChange={setB} />
        </div>
      </div>

      <ResultPanel accent={ACCENT}>
        <p className="mb-2 text-sm text-[var(--muted)]">{sentence}</p>
        <ResultStat
          label={label}
          value={
            mode === "of"
              ? formatNumber(result, 2)
              : `${result >= 0 && mode === "change" ? "+" : ""}${formatNumber(result, 2)}%`
          }
          accent={ACCENT}
        />
      </ResultPanel>
    </div>
  );
}
