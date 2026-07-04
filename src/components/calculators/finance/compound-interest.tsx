"use client";

import * as React from "react";
import { NumberField, SelectField } from "@/components/ui/field";
import { ResultPanel, ResultStat } from "@/components/ui/stat";
import { formatCurrency } from "@/lib/utils";
import { domains } from "@/lib/calculators";
import { useSharedState } from "@/lib/calculator-state";

const ACCENT = domains.finance.color;

const FREQUENCIES = [
  { value: "1", label: "Annually" },
  { value: "2", label: "Semi-annually" },
  { value: "4", label: "Quarterly" },
  { value: "12", label: "Monthly" },
  { value: "365", label: "Daily" },
];

export default function CompoundInterestCalculator() {
  const [principal, setPrincipal] = useSharedState("principal", 10000);
  const [rate, setRate] = useSharedState("rate", 7);
  const [years, setYears] = useSharedState("years", 15);
  const [frequency, setFrequency] = useSharedState("frequency", "12");
  const [contribution, setContribution] = useSharedState("contribution", 200);

  const n = Number(frequency);
  const r = rate / 100;

  const { futureValue, totalContributions, totalInterest } = React.useMemo(() => {
    const periods = n * years;
    const ratePerPeriod = r / n;
    const lumpSumFV = principal * Math.pow(1 + ratePerPeriod, periods);

    const monthlyToPerPeriod = contribution * (12 / n);
    let contributionsFV = 0;
    if (ratePerPeriod > 0) {
      contributionsFV =
        monthlyToPerPeriod * ((Math.pow(1 + ratePerPeriod, periods) - 1) / ratePerPeriod);
    } else {
      contributionsFV = monthlyToPerPeriod * periods;
    }

    const totalContrib = principal + contribution * 12 * years;
    const fv = lumpSumFV + contributionsFV;
    return {
      futureValue: fv,
      totalContributions: totalContrib,
      totalInterest: fv - totalContrib,
    };
  }, [principal, r, n, years, contribution]);

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.1fr_1fr]">
      <div className="glass-card space-y-5 rounded-2xl p-6">
        <NumberField
          label="Starting amount"
          prefix="$"
          value={principal}
          onChange={setPrincipal}
          min={0}
        />
        <NumberField
          label="Monthly contribution"
          prefix="$"
          value={contribution}
          onChange={setContribution}
          min={0}
        />
        <div className="grid grid-cols-2 gap-4">
          <NumberField
            label="Interest rate"
            suffix="% / year"
            value={rate}
            onChange={setRate}
            min={0}
            step={0.1 as unknown as number}
          />
          <NumberField label="Years" value={years} onChange={setYears} min={0} />
        </div>
        <SelectField
          label="Compounding frequency"
          value={frequency}
          onChange={setFrequency}
          options={FREQUENCIES}
        />
      </div>

      <ResultPanel accent={ACCENT}>
        <ResultStat label="Future value" value={formatCurrency(futureValue)} accent={ACCENT} />
        <div className="mt-6 grid grid-cols-2 gap-6">
          <ResultStat
            label="Total contributed"
            value={formatCurrency(totalContributions)}
            size="sm"
          />
          <ResultStat label="Interest earned" value={formatCurrency(totalInterest)} size="sm" />
        </div>
        <div className="mt-6 flex h-2 w-full overflow-hidden rounded-full bg-black/5 dark:bg-white/5">
          <div
            className="h-full"
            style={{
              width: `${(totalContributions / (futureValue || 1)) * 100}%`,
              background: "color-mix(in srgb, var(--domain-finance) 55%, white 10%)",
            }}
          />
          <div className="h-full flex-1" style={{ background: ACCENT }} />
        </div>
        <p className="mt-2 text-xs text-[var(--muted)]">Contributed vs. growth</p>
      </ResultPanel>
    </div>
  );
}
