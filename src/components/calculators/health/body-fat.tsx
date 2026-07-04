"use client";

import * as React from "react";
import { NumberField } from "@/components/ui/field";
import { SegmentedControl } from "@/components/ui/segmented";
import { ResultPanel, ResultStat } from "@/components/ui/stat";
import { formatNumber } from "@/lib/utils";
import { domains } from "@/lib/calculators";
import { useSharedState } from "@/lib/calculator-state";

const ACCENT = domains.health.color;

function categoryFor(gender: "male" | "female", bf: number) {
  const table =
    gender === "male"
      ? [
          { max: 6, label: "Essential fat" },
          { max: 14, label: "Athletic" },
          { max: 18, label: "Fit" },
          { max: 25, label: "Average" },
          { max: Infinity, label: "Above average" },
        ]
      : [
          { max: 14, label: "Essential fat" },
          { max: 21, label: "Athletic" },
          { max: 25, label: "Fit" },
          { max: 32, label: "Average" },
          { max: Infinity, label: "Above average" },
        ];
  return table.find((t) => bf < t.max)?.label ?? "—";
}

export default function BodyFatCalculator() {
  const [gender, setGender] = useSharedState<"male" | "female">("gender", "male");
  const [height, setHeight] = useSharedState("height", 175);
  const [neck, setNeck] = useSharedState("neck", 38);
  const [waist, setWaist] = useSharedState("waist", 85);
  const [hip, setHip] = useSharedState("hip", 95);

  const bodyFat = React.useMemo(() => {
    const log10 = Math.log10;
    if (gender === "male") {
      const denom = 1.0324 - 0.19077 * log10(waist - neck) + 0.15456 * log10(height);
      return 495 / denom - 450;
    }
    const denom =
      1.29579 - 0.35004 * log10(waist + hip - neck) + 0.221 * log10(height);
    return 495 / denom - 450;
  }, [gender, height, neck, waist, hip]);

  const valid = Number.isFinite(bodyFat) && bodyFat > 0 && bodyFat < 70;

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
        <NumberField label="Height" suffix="cm" value={height} onChange={setHeight} min={0} />
        <div className="grid grid-cols-2 gap-4">
          <NumberField label="Neck" suffix="cm" value={neck} onChange={setNeck} min={0} />
          <NumberField label="Waist" suffix="cm" value={waist} onChange={setWaist} min={0} />
        </div>
        {gender === "female" && (
          <NumberField label="Hip" suffix="cm" value={hip} onChange={setHip} min={0} />
        )}
        <p className="text-xs text-[var(--muted)]">
          Measure waist at the navel and neck just below the larynx, using the US Navy
          tape-measure method.
        </p>
      </div>

      <ResultPanel accent={ACCENT}>
        {valid ? (
          <>
            <ResultStat label="Estimated body fat" value={`${formatNumber(bodyFat, 1)}%`} accent={ACCENT} />
            <p className="mt-1 text-sm font-medium" style={{ color: ACCENT }}>
              {categoryFor(gender, bodyFat)}
            </p>
          </>
        ) : (
          <p className="text-sm text-[var(--muted)]">
            Adjust measurements — waist must be greater than neck for a valid estimate.
          </p>
        )}
      </ResultPanel>
    </div>
  );
}
