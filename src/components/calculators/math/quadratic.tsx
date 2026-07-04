"use client";

import * as React from "react";
import { NumberField } from "@/components/ui/field";
import { ResultPanel, ResultStat } from "@/components/ui/stat";
import { formatNumber } from "@/lib/utils";
import { domains } from "@/lib/calculators";
import { useSharedState } from "@/lib/calculator-state";

const ACCENT = domains.math.color;

export default function QuadraticCalculator() {
  const [a, setA] = useSharedState("a", 1);
  const [b, setB] = useSharedState("b", -3);
  const [c, setC] = useSharedState("c", 2);

  const discriminant = b * b - 4 * a * c;
  const vertexX = a !== 0 ? -b / (2 * a) : 0;
  const vertexY = a !== 0 ? c - (b * b) / (4 * a) : 0;

  let rootsNode: React.ReactNode;
  if (a === 0) {
    rootsNode = <p className="text-sm text-[var(--muted)]">Not quadratic — &quot;a&quot; cannot be 0.</p>;
  } else if (discriminant > 0) {
    const r1 = (-b + Math.sqrt(discriminant)) / (2 * a);
    const r2 = (-b - Math.sqrt(discriminant)) / (2 * a);
    rootsNode = (
      <div className="grid grid-cols-2 gap-6">
        <ResultStat label="x₁" value={formatNumber(r1, 4)} accent={ACCENT} size="sm" />
        <ResultStat label="x₂" value={formatNumber(r2, 4)} accent={ACCENT} size="sm" />
      </div>
    );
  } else if (discriminant === 0) {
    const r = -b / (2 * a);
    rootsNode = <ResultStat label="x (double root)" value={formatNumber(r, 4)} accent={ACCENT} />;
  } else {
    const real = -b / (2 * a);
    const imag = Math.sqrt(-discriminant) / (2 * a);
    rootsNode = (
      <div className="grid grid-cols-2 gap-6">
        <ResultStat
          label="x₁"
          value={`${formatNumber(real, 3)} + ${formatNumber(Math.abs(imag), 3)}i`}
          accent={ACCENT}
          size="sm"
        />
        <ResultStat
          label="x₂"
          value={`${formatNumber(real, 3)} − ${formatNumber(Math.abs(imag), 3)}i`}
          accent={ACCENT}
          size="sm"
        />
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.1fr_1fr]">
      <div className="glass-card space-y-5 rounded-2xl p-6">
        <p className="font-mono text-sm text-[var(--muted)]">ax² + bx + c = 0</p>
        <div className="grid grid-cols-3 gap-4">
          <NumberField label="a" value={a} onChange={setA} />
          <NumberField label="b" value={b} onChange={setB} />
          <NumberField label="c" value={c} onChange={setC} />
        </div>
      </div>

      <ResultPanel accent={ACCENT}>
        {rootsNode}
        <div className="mt-6 grid grid-cols-2 gap-6 border-t border-current/10 pt-6">
          <ResultStat label="Discriminant" value={formatNumber(discriminant, 3)} size="sm" />
          <ResultStat
            label="Vertex"
            value={`(${formatNumber(vertexX, 2)}, ${formatNumber(vertexY, 2)})`}
            size="sm"
          />
        </div>
      </ResultPanel>
    </div>
  );
}
