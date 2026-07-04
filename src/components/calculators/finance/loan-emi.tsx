"use client";

import * as React from "react";
import { NumberField } from "@/components/ui/field";
import { SegmentedControl } from "@/components/ui/segmented";
import { ResultPanel, ResultStat } from "@/components/ui/stat";
import { formatCurrency, formatNumber } from "@/lib/utils";
import { domains } from "@/lib/calculators";
import { useSharedState } from "@/lib/calculator-state";

const ACCENT = domains.finance.color;

export default function LoanEmiCalculator() {
  const [principal, setPrincipal] = useSharedState("principal", 250000);
  const [rate, setRate] = useSharedState("rate", 6.5);
  const [termUnit, setTermUnit] = useSharedState<"years" | "months">("termUnit", "years");
  const [term, setTerm] = useSharedState("term", 30);

  const months = termUnit === "years" ? term * 12 : term;
  const monthlyRate = rate / 100 / 12;

  const emi = React.useMemo(() => {
    if (!principal || !months) return 0;
    if (monthlyRate === 0) return principal / months;
    const factor = Math.pow(1 + monthlyRate, months);
    return (principal * monthlyRate * factor) / (factor - 1);
  }, [principal, monthlyRate, months]);

  const totalPayment = emi * months;
  const totalInterest = totalPayment - principal;

  const yearlyBreakdown = React.useMemo(() => {
    if (!principal || !months || emi <= 0) return [];
    let balance = principal;
    const rows: { year: number; principalPaid: number; interestPaid: number; balance: number }[] = [];
    let yearPrincipal = 0;
    let yearInterest = 0;
    for (let m = 1; m <= months; m++) {
      const interestPortion = balance * monthlyRate;
      const principalPortion = emi - interestPortion;
      balance = Math.max(0, balance - principalPortion);
      yearPrincipal += principalPortion;
      yearInterest += interestPortion;
      if (m % 12 === 0 || m === months) {
        rows.push({
          year: Math.ceil(m / 12),
          principalPaid: yearPrincipal,
          interestPaid: yearInterest,
          balance,
        });
        yearPrincipal = 0;
        yearInterest = 0;
      }
    }
    return rows;
  }, [principal, months, emi, monthlyRate]);

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.1fr_1fr]">
      <div className="glass-card space-y-5 rounded-2xl p-6">
        <NumberField
          label="Loan amount"
          prefix="$"
          value={principal}
          onChange={setPrincipal}
          min={0}
        />
        <NumberField
          label="Interest rate"
          suffix="% / year"
          value={rate}
          onChange={setRate}
          min={0}
          step={0.05 as unknown as number}
        />
        <div>
          <div className="mb-1.5 flex items-baseline justify-between">
            <span className="text-sm font-medium">Loan term</span>
          </div>
          <div className="flex items-center gap-3">
            <input
              type="number"
              value={term}
              onChange={(e) => setTerm(e.target.valueAsNumber || 0)}
              className="field w-28"
            />
            <SegmentedControl
              value={termUnit}
              onChange={setTermUnit}
              accent={ACCENT}
              options={[
                { value: "years", label: "Years" },
                { value: "months", label: "Months" },
              ]}
            />
          </div>
        </div>
      </div>

      <ResultPanel accent={ACCENT}>
        <ResultStat label="Monthly payment" value={formatCurrency(emi)} accent={ACCENT} />
        <div className="mt-6 grid grid-cols-2 gap-6">
          <ResultStat
            label="Total interest"
            value={formatCurrency(totalInterest)}
            size="sm"
          />
          <ResultStat label="Total payment" value={formatCurrency(totalPayment)} size="sm" />
        </div>
        <div className="mt-6 h-2 w-full overflow-hidden rounded-full bg-black/5 dark:bg-white/5">
          <div
            className="h-full rounded-full"
            style={{
              width: `${principal && totalPayment ? (principal / totalPayment) * 100 : 0}%`,
              background: ACCENT,
            }}
          />
        </div>
        <p className="mt-2 text-xs text-[var(--muted)]">
          {formatNumber((principal / (totalPayment || 1)) * 100, 0)}% principal ·{" "}
          {formatNumber((totalInterest / (totalPayment || 1)) * 100, 0)}% interest
        </p>
      </ResultPanel>

      {yearlyBreakdown.length > 0 && (
        <div className="lg:col-span-2">
          <h2 className="mb-4 text-sm font-semibold text-[var(--muted)]">
            Year-by-year breakdown
          </h2>
          <div className="glass-card overflow-x-auto rounded-2xl">
            <table className="w-full min-w-[480px] text-sm">
              <thead>
                <tr className="border-b border-current/10 text-left text-[var(--muted)]">
                  <th className="px-4 py-3 font-medium">Year</th>
                  <th className="px-4 py-3 font-medium">Principal paid</th>
                  <th className="px-4 py-3 font-medium">Interest paid</th>
                  <th className="px-4 py-3 font-medium">Remaining balance</th>
                </tr>
              </thead>
              <tbody>
                {yearlyBreakdown.map((row) => (
                  <tr key={row.year} className="border-b border-current/5 last:border-0">
                    <td className="px-4 py-2.5">{row.year}</td>
                    <td className="px-4 py-2.5">{formatCurrency(row.principalPaid)}</td>
                    <td className="px-4 py-2.5">{formatCurrency(row.interestPaid)}</td>
                    <td className="px-4 py-2.5">{formatCurrency(row.balance)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
