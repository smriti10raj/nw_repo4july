"use client";

import * as React from "react";
import { NumberField } from "@/components/ui/field";
import { SegmentedControl } from "@/components/ui/segmented";
import { ResultPanel, ResultStat } from "@/components/ui/stat";
import { formatCurrency } from "@/lib/utils";
import { domains } from "@/lib/calculators";
import { useSharedState } from "@/lib/calculator-state";

const ACCENT = domains.finance.color;

export default function SavingsGoalCalculator() {
  const [mode, setMode] = useSharedState<"projected" | "required">("mode", "projected");
  const [goal, setGoal] = useSharedState("goal", 50000);
  const [monthly, setMonthly] = useSharedState("monthly", 400);
  const [rate, setRate] = useSharedState("rate", 6);
  const [years, setYears] = useSharedState("years", 8);

  const months = years * 12;
  const monthlyRate = rate / 100 / 12;

  const growthFactor =
    monthlyRate > 0 ? (Math.pow(1 + monthlyRate, months) - 1) / monthlyRate : months;

  const projectedValue = monthly * growthFactor * (1 + monthlyRate);
  const requiredMonthly = goal / (growthFactor * (1 + monthlyRate) || 1);

  const totalContributed = (mode === "projected" ? monthly : requiredMonthly) * months;
  const interestEarned = mode === "projected" ? projectedValue - totalContributed : goal - totalContributed;

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.1fr_1fr]">
      <div className="glass-card space-y-5 rounded-2xl p-6">
        <SegmentedControl
          value={mode}
          onChange={setMode}
          accent={ACCENT}
          options={[
            { value: "projected", label: "I save monthly" },
            { value: "required", label: "I have a target" },
          ]}
        />

        {mode === "projected" ? (
          <NumberField
            label="Monthly contribution"
            prefix="$"
            value={monthly}
            onChange={setMonthly}
            min={0}
          />
        ) : (
          <NumberField
            label="Savings goal"
            prefix="$"
            value={goal}
            onChange={setGoal}
            min={0}
          />
        )}

        <div className="grid grid-cols-2 gap-4">
          <NumberField
            label="Expected return"
            suffix="% / year"
            value={rate}
            onChange={setRate}
            min={0}
            step={0.1 as unknown as number}
          />
          <NumberField label="Time horizon" suffix="years" value={years} onChange={setYears} min={0} />
        </div>
      </div>

      <ResultPanel accent={ACCENT}>
        {mode === "projected" ? (
          <ResultStat label="Projected value" value={formatCurrency(projectedValue)} accent={ACCENT} />
        ) : (
          <ResultStat
            label="Required monthly contribution"
            value={formatCurrency(requiredMonthly)}
            accent={ACCENT}
          />
        )}
        <div className="mt-6 grid grid-cols-2 gap-6">
          <ResultStat label="Total contributed" value={formatCurrency(totalContributed)} size="sm" />
          <ResultStat
            label="Growth from returns"
            value={formatCurrency(Math.max(0, interestEarned))}
            size="sm"
          />
        </div>
      </ResultPanel>
    </div>
  );
}
