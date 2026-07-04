"use client";

import * as React from "react";
import { DateField } from "@/components/ui/field";
import { ResultPanel, ResultStat } from "@/components/ui/stat";
import { formatNumber } from "@/lib/utils";
import { domains } from "@/lib/calculators";
import { useSharedState } from "@/lib/calculator-state";

const ACCENT = domains.everyday.color;

function todayIso() {
  return new Date().toISOString().slice(0, 10);
}

export default function AgeCalculator() {
  const [birth, setBirth] = useSharedState("birth", "2000-01-15");
  const [asOf, setAsOf] = useSharedState("asOf", todayIso());

  const result = React.useMemo(() => {
    const birthDate = new Date(birth + "T00:00:00");
    const target = new Date(asOf + "T00:00:00");
    if (isNaN(birthDate.getTime()) || isNaN(target.getTime()) || target < birthDate) return null;

    let years = target.getFullYear() - birthDate.getFullYear();
    let months = target.getMonth() - birthDate.getMonth();
    let days = target.getDate() - birthDate.getDate();

    if (days < 0) {
      months -= 1;
      const prevMonth = new Date(target.getFullYear(), target.getMonth(), 0);
      days += prevMonth.getDate();
    }
    if (months < 0) {
      years -= 1;
      months += 12;
    }

    const totalDays = Math.floor((target.getTime() - birthDate.getTime()) / 86_400_000);

    const nextBirthday = new Date(target.getFullYear(), birthDate.getMonth(), birthDate.getDate());
    if (nextBirthday < target) nextBirthday.setFullYear(target.getFullYear() + 1);
    const daysToNextBirthday = Math.ceil((nextBirthday.getTime() - target.getTime()) / 86_400_000);

    return { years, months, days, totalDays, daysToNextBirthday };
  }, [birth, asOf]);

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.1fr_1fr]">
      <div className="glass-card space-y-5 rounded-2xl p-6">
        <DateField label="Date of birth" value={birth} onChange={setBirth} />
        <DateField label="Calculate age as of" value={asOf} onChange={setAsOf} />
      </div>

      <ResultPanel accent={ACCENT}>
        {result ? (
          <>
            <ResultStat
              label="Age"
              value={`${result.years}y ${result.months}m ${result.days}d`}
              accent={ACCENT}
            />
            <div className="mt-6 grid grid-cols-2 gap-6">
              <ResultStat label="Total days lived" value={formatNumber(result.totalDays)} size="sm" />
              <ResultStat
                label="Next birthday in"
                value={`${result.daysToNextBirthday} days`}
                size="sm"
              />
            </div>
          </>
        ) : (
          <p className="text-sm text-[var(--muted)]">
            Choose a birth date on or before the target date.
          </p>
        )}
      </ResultPanel>
    </div>
  );
}
