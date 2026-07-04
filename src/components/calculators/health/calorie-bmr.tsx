"use client";

import * as React from "react";
import { NumberField, SelectField } from "@/components/ui/field";
import { SegmentedControl } from "@/components/ui/segmented";
import { ResultPanel, ResultStat } from "@/components/ui/stat";
import { formatNumber } from "@/lib/utils";
import { domains } from "@/lib/calculators";
import { useSharedState } from "@/lib/calculator-state";

const ACCENT = domains.health.color;

const ACTIVITY = [
  { value: "1.2", label: "Sedentary (little/no exercise)" },
  { value: "1.375", label: "Light (1-3 days/week)" },
  { value: "1.55", label: "Moderate (3-5 days/week)" },
  { value: "1.725", label: "Active (6-7 days/week)" },
  { value: "1.9", label: "Very active (physical job)" },
];

export default function CalorieBmrCalculator() {
  const [gender, setGender] = useSharedState<"male" | "female">("gender", "male");
  const [age, setAge] = useSharedState("age", 30);
  const [height, setHeight] = useSharedState("height", 175);
  const [weight, setWeight] = useSharedState("weight", 72);
  const [activity, setActivity] = useSharedState("activity", "1.55");

  const bmr =
    gender === "male"
      ? 10 * weight + 6.25 * height - 5 * age + 5
      : 10 * weight + 6.25 * height - 5 * age - 161;

  const tdee = bmr * Number(activity);

  const goals = [
    { label: "Aggressive cut", value: tdee - 750 },
    { label: "Mild cut", value: tdee - 250 },
    { label: "Maintain", value: tdee },
    { label: "Mild bulk", value: tdee + 250 },
    { label: "Aggressive bulk", value: tdee + 500 },
  ];

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.1fr_1fr]">
      <div className="glass-card space-y-5 rounded-2xl p-6">
        <SegmentedControl
          value={gender}
          onChange={setGender}
          accent={ACCENT}
          options={[
            { value: "male", label: "Male" },
            { value: "female", label: "Female" },
          ]}
        />
        <div className="grid grid-cols-3 gap-4">
          <NumberField label="Age" value={age} onChange={setAge} min={0} />
          <NumberField label="Height" suffix="cm" value={height} onChange={setHeight} min={0} />
          <NumberField label="Weight" suffix="kg" value={weight} onChange={setWeight} min={0} />
        </div>
        <SelectField
          label="Activity level"
          value={activity}
          onChange={setActivity}
          options={ACTIVITY}
        />
      </div>

      <ResultPanel accent={ACCENT}>
        <div className="grid grid-cols-2 gap-6">
          <ResultStat label="BMR" value={`${formatNumber(bmr, 0)} kcal`} size="sm" />
          <ResultStat label="Maintenance (TDEE)" value={`${formatNumber(tdee, 0)} kcal`} accent={ACCENT} size="sm" />
        </div>
        <div className="mt-6 space-y-2">
          {goals.map((g) => (
            <div
              key={g.label}
              className="flex items-center justify-between rounded-xl px-3 py-2 text-sm"
              style={{
                background:
                  g.label === "Maintain"
                    ? `color-mix(in srgb, ${ACCENT} 12%, transparent)`
                    : "transparent",
              }}
            >
              <span className="text-[var(--muted)]">{g.label}</span>
              <span className="font-medium tabular-nums">{formatNumber(g.value, 0)} kcal/day</span>
            </div>
          ))}
        </div>
      </ResultPanel>
    </div>
  );
}
