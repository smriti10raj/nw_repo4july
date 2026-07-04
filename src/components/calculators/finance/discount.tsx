"use client";

import * as React from "react";
import { NumberField } from "@/components/ui/field";
import { ResultPanel, ResultStat } from "@/components/ui/stat";
import { formatCurrency } from "@/lib/utils";
import { domains } from "@/lib/calculators";
import { useSharedState } from "@/lib/calculator-state";

const ACCENT = domains.finance.color;

export default function DiscountCalculator() {
  const [price, setPrice] = useSharedState("price", 120);
  const [discount, setDiscount] = useSharedState("discount", 25);
  const [tax, setTax] = useSharedState("tax", 7.5);

  const discounted = price * (1 - discount / 100);
  const taxAmount = discounted * (tax / 100);
  const final = discounted + taxAmount;
  const savings = price - discounted;

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.1fr_1fr]">
      <div className="glass-card space-y-5 rounded-2xl p-6">
        <NumberField
          label="Original price"
          prefix="$"
          value={price}
          onChange={setPrice}
          min={0}
        />
        <NumberField
          label="Discount"
          suffix="%"
          value={discount}
          onChange={setDiscount}
          min={0}
          max={100}
        />
        <NumberField
          label="Sales tax"
          suffix="%"
          value={tax}
          onChange={setTax}
          min={0}
        />
      </div>

      <ResultPanel accent={ACCENT}>
        <ResultStat label="Final price" value={formatCurrency(final)} accent={ACCENT} />
        <div className="mt-6 grid grid-cols-2 gap-6">
          <ResultStat label="You save" value={formatCurrency(savings)} size="sm" />
          <ResultStat label="Tax added" value={formatCurrency(taxAmount)} size="sm" />
        </div>
        <p className="mt-6 text-xs text-[var(--muted)]">
          Price after discount: {formatCurrency(discounted)}
        </p>
      </ResultPanel>
    </div>
  );
}
