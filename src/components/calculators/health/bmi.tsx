"use client";

import * as React from "react";
import { NumberField } from "@/components/ui/field";
import { SegmentedControl } from "@/components/ui/segmented";
import { ResultPanel, ResultStat } from "@/components/ui/stat";
import { formatNumber } from "@/lib/utils";
import { domains } from "@/lib/calculators";
import { useSharedState } from "@/lib/calculator-state";

const ACCENT = domains.health.color;

const CATEGORIES = [
  { max: 18.5, label: "Underweight", color: "#38bdf8" },
  { max: 25, label: "Normal", color: "#10b981" },
  { max: 30, label: "Overweight", color: "#f59e0b" },
  { max: Infinity, label: "Obese", color: "#ef4444" },
];

export default function BmiCalculator() {
  const [units, setUnits] = useSharedState<"metric" | "imperial">("units", "metric");
  const [heightCm, setHeightCm] = useSharedState("heightCm", 170);
  const [weightKg, setWeightKg] = useSharedState("weightKg", 68);
  const [heightFt, setHeightFt] = useSharedState("heightFt", 5);
  const [heightIn, setHeightIn] = useSharedState("heightIn", 7);
  const [weightLb, setWeightLb] = useSharedState("weightLb", 150);

  const heightM =
    units === "metric" ? heightCm / 100 : (heightFt * 12 + heightIn) * 0.0254;
  const weight = units === "metric" ? weightKg : weightLb * 0.453592;

  const bmi = heightM > 0 ? weight / (heightM * heightM) : 0;
  const category = CATEGORIES.find((c) => bmi < c.max) ?? CATEGORIES[CATEGORIES.length - 1];
  const gaugePercent = Math.min(100, Math.max(0, ((bmi - 15) / (35 - 15)) * 100));

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.1fr_1fr]">
      <div className="glass-card space-y-5 rounded-2xl p-6">
        <SegmentedControl
          value={units}
          onChange={setUnits}
          accent={ACCENT}
          options={[
            { value: "metric", label: "Metric" },
            { value: "imperial", label: "Imperial" },
          ]}
        />

        {units === "metric" ? (
          <>
            <NumberField label="Height" suffix="cm" value={heightCm} onChange={setHeightCm} min={0} />
            <NumberField label="Weight" suffix="kg" value={weightKg} onChange={setWeightKg} min={0} />
          </>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-4">
              <NumberField label="Height" suffix="ft" value={heightFt} onChange={setHeightFt} min={0} />
              <NumberField label=" " suffix="in" value={heightIn} onChange={setHeightIn} min={0} max={11} />
            </div>
            <NumberField label="Weight" suffix="lb" value={weightLb} onChange={setWeightLb} min={0} />
          </>
        )}
      </div>

      <ResultPanel accent={category.color}>
        <ResultStat label="Body Mass Index" value={formatNumber(bmi, 1)} accent={category.color} />
        <p className="mt-1 text-sm font-medium" style={{ color: category.color }}>
          {category.label}
        </p>

        <div className="relative mt-6 h-2.5 w-full overflow-hidden rounded-full bg-black/5 dark:bg-white/5">
          <div className="absolute inset-0 flex">
            <div className="h-full" style={{ width: "17.5%", background: "#38bdf8" }} />
            <div className="h-full" style={{ width: "32.5%", background: "#10b981" }} />
            <div className="h-full" style={{ width: "25%", background: "#f59e0b" }} />
            <div className="h-full" style={{ width: "25%", background: "#ef4444" }} />
          </div>
          <div
            className="absolute top-1/2 h-4 w-1.5 -translate-y-1/2 rounded-full bg-white shadow ring-2 ring-black/20"
            style={{ left: `calc(${gaugePercent}% - 3px)` }}
          />
        </div>
        <div className="mt-2 flex justify-between text-[10px] text-[var(--muted)]">
          <span>15</span>
          <span>18.5</span>
          <span>25</span>
          <span>30</span>
          <span>35+</span>
        </div>
      </ResultPanel>
    </div>
  );
}
