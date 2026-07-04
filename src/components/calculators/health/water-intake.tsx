"use client";

import * as React from "react";
import { NumberField } from "@/components/ui/field";
import { SegmentedControl } from "@/components/ui/segmented";
import { ResultPanel, ResultStat } from "@/components/ui/stat";
import { formatNumber } from "@/lib/utils";
import { domains } from "@/lib/calculators";
import { useSharedState } from "@/lib/calculator-state";

const ACCENT = domains.health.color;

export default function WaterIntakeCalculator() {
  const [weight, setWeight] = useSharedState("weight", 70);
  const [exerciseMinutes, setExerciseMinutes] = useSharedState("exerciseMinutes", 30);
  const [climate, setClimate] = useSharedState<"temperate" | "hot">("climate", "temperate");

  const baseMl = weight * 35;
  const exerciseMl = (exerciseMinutes / 30) * 350;
  const climateMl = climate === "hot" ? baseMl * 0.15 : 0;
  const totalMl = baseMl + exerciseMl + climateMl;
  const liters = totalMl / 1000;
  const cups = totalMl / 240;

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.1fr_1fr]">
      <div className="glass-card space-y-5 rounded-2xl p-6">
        <NumberField label="Body weight" suffix="kg" value={weight} onChange={setWeight} min={0} />
        <NumberField
          label="Exercise per day"
          suffix="minutes"
          value={exerciseMinutes}
          onChange={setExerciseMinutes}
          min={0}
        />
        <div>
          <span className="mb-1.5 block text-sm font-medium">Climate</span>
          <SegmentedControl
            value={climate}
            onChange={setClimate}
            accent={ACCENT}
            options={[
              { value: "temperate", label: "Temperate" },
              { value: "hot", label: "Hot / humid" },
            ]}
          />
        </div>
      </div>

      <ResultPanel accent={ACCENT}>
        <ResultStat label="Daily water target" value={`${formatNumber(liters, 1)} L`} accent={ACCENT} />
        <div className="mt-6 grid grid-cols-2 gap-6">
          <ResultStat label="In cups" value={`${formatNumber(cups, 0)} cups`} size="sm" />
          <ResultStat label="In ounces" value={`${formatNumber(totalMl / 29.57, 0)} oz`} size="sm" />
        </div>
      </ResultPanel>
    </div>
  );
}
