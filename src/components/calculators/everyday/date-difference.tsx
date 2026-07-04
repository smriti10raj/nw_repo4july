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

function defaultEnd() {
  const d = new Date();
  d.setMonth(d.getMonth() + 3);
  return d.toISOString().slice(0, 10);
}

export default function DateDifferenceCalculator() {
  const [start, setStart] = useSharedState("start", todayIso());
  const [end, setEnd] = useSharedState("end", defaultEnd());

  const result = React.useMemo(() => {
    const startDate = new Date(start + "T00:00:00");
    const endDate = new Date(end + "T00:00:00");
    if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) return null;

    const [earlier, later] = startDate <= endDate ? [startDate, endDate] : [endDate, startDate];
    const totalDays = Math.round((later.getTime() - earlier.getTime()) / 86_400_000);
    const weeks = Math.floor(totalDays / 7);

    let businessDays = 0;
    const cursor = new Date(earlier);
    while (cursor < later) {
      const day = cursor.getDay();
      if (day !== 0 && day !== 6) businessDays++;
      cursor.setDate(cursor.getDate() + 1);
    }

    let years = later.getFullYear() - earlier.getFullYear();
    let months = later.getMonth() - earlier.getMonth();
    if (later.getDate() < earlier.getDate()) months -= 1;
    if (months < 0) {
      years -= 1;
      months += 12;
    }

    return { totalDays, weeks, businessDays, years, months, reversed: startDate > endDate };
  }, [start, end]);

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.1fr_1fr]">
      <div className="glass-card space-y-5 rounded-2xl p-6">
        <DateField label="Start date" value={start} onChange={setStart} />
        <DateField label="End date" value={end} onChange={setEnd} />
      </div>

      <ResultPanel accent={ACCENT}>
        {result && (
          <>
            <ResultStat label="Total days" value={formatNumber(result.totalDays)} accent={ACCENT} />
            <div className="mt-6 grid grid-cols-2 gap-6">
              <ResultStat label="Weeks" value={formatNumber(result.weeks)} size="sm" />
              <ResultStat label="Business days" value={formatNumber(result.businessDays)} size="sm" />
            </div>
            <p className="mt-4 text-xs text-[var(--muted)]">
              ≈ {result.years} years, {result.months} months
            </p>
          </>
        )}
      </ResultPanel>
    </div>
  );
}
