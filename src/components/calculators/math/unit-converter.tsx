"use client";

import * as React from "react";
import { ArrowLeftRight } from "lucide-react";
import { SelectField } from "@/components/ui/field";
import { ResultStat } from "@/components/ui/stat";
import { formatNumber } from "@/lib/utils";
import { domains } from "@/lib/calculators";
import { useSharedState } from "@/lib/calculator-state";

const ACCENT = domains.math.color;

type Category = "length" | "weight" | "temperature" | "volume" | "area";

const UNITS: Record<Category, { value: string; label: string; toBase?: number }[]> = {
  length: [
    { value: "mm", label: "Millimeters", toBase: 0.001 },
    { value: "cm", label: "Centimeters", toBase: 0.01 },
    { value: "m", label: "Meters", toBase: 1 },
    { value: "km", label: "Kilometers", toBase: 1000 },
    { value: "in", label: "Inches", toBase: 0.0254 },
    { value: "ft", label: "Feet", toBase: 0.3048 },
    { value: "yd", label: "Yards", toBase: 0.9144 },
    { value: "mi", label: "Miles", toBase: 1609.344 },
  ],
  weight: [
    { value: "mg", label: "Milligrams", toBase: 0.001 },
    { value: "g", label: "Grams", toBase: 1 },
    { value: "kg", label: "Kilograms", toBase: 1000 },
    { value: "oz", label: "Ounces", toBase: 28.3495 },
    { value: "lb", label: "Pounds", toBase: 453.592 },
    { value: "st", label: "Stone", toBase: 6350.29 },
    { value: "t", label: "Metric tons", toBase: 1_000_000 },
  ],
  temperature: [
    { value: "c", label: "Celsius" },
    { value: "f", label: "Fahrenheit" },
    { value: "k", label: "Kelvin" },
  ],
  volume: [
    { value: "ml", label: "Milliliters", toBase: 0.001 },
    { value: "l", label: "Liters", toBase: 1 },
    { value: "gal", label: "US Gallons", toBase: 3.78541 },
    { value: "qt", label: "US Quarts", toBase: 0.946353 },
    { value: "cup", label: "Cups", toBase: 0.24 },
    { value: "floz", label: "Fluid Ounces", toBase: 0.0295735 },
  ],
  area: [
    { value: "sqm", label: "Square meters", toBase: 1 },
    { value: "sqft", label: "Square feet", toBase: 0.092903 },
    { value: "acre", label: "Acres", toBase: 4046.86 },
    { value: "hectare", label: "Hectares", toBase: 10000 },
    { value: "sqkm", label: "Square kilometers", toBase: 1_000_000 },
    { value: "sqmi", label: "Square miles", toBase: 2_589_988 },
  ],
};

const CATEGORY_OPTIONS: { value: Category; label: string }[] = [
  { value: "length", label: "Length" },
  { value: "weight", label: "Weight" },
  { value: "temperature", label: "Temperature" },
  { value: "volume", label: "Volume" },
  { value: "area", label: "Area" },
];

function toCelsius(value: number, unit: string): number {
  if (unit === "c") return value;
  if (unit === "f") return ((value - 32) * 5) / 9;
  return value - 273.15;
}

function fromCelsius(value: number, unit: string): number {
  if (unit === "c") return value;
  if (unit === "f") return (value * 9) / 5 + 32;
  return value + 273.15;
}

export default function UnitConverterCalculator() {
  const [category, setCategory] = useSharedState<Category>("category", "length");
  const [from, setFrom] = useSharedState("from", UNITS.length[2].value);
  const [to, setTo] = useSharedState("to", UNITS.length[5].value);
  const [value, setValue] = useSharedState("value", 1);

  function changeCategory(cat: Category) {
    setCategory(cat);
    setFrom(UNITS[cat][0].value);
    setTo(UNITS[cat][1].value);
  }

  const result = React.useMemo(() => {
    if (category === "temperature") {
      return fromCelsius(toCelsius(value, from), to);
    }
    const units = UNITS[category];
    const fromFactor = units.find((u) => u.value === from)?.toBase ?? 1;
    const toFactor = units.find((u) => u.value === to)?.toBase ?? 1;
    return (value * fromFactor) / toFactor;
  }, [category, from, to, value]);

  const options = UNITS[category];

  return (
    <div className="glass-card rounded-2xl p-6">
      <SelectField
        label="Category"
        value={category}
        onChange={(v) => changeCategory(v as Category)}
        options={CATEGORY_OPTIONS}
        className="mb-6 max-w-xs"
      />

      <div className="grid grid-cols-1 items-end gap-4 sm:grid-cols-[1fr_auto_1fr]">
        <div className="space-y-3">
          <SelectField label="From" value={from} onChange={setFrom} options={options} />
          <input
            type="number"
            value={value}
            onChange={(e) => setValue(e.target.valueAsNumber || 0)}
            className="field text-lg font-medium"
          />
        </div>

        <button
          type="button"
          onClick={() => {
            setFrom(to);
            setTo(from);
          }}
          className="glass-card mx-auto flex h-11 w-11 items-center justify-center rounded-full transition-transform hover:rotate-180"
          aria-label="Swap units"
        >
          <ArrowLeftRight className="h-4 w-4" style={{ color: ACCENT }} />
        </button>

        <div className="space-y-3">
          <SelectField label="To" value={to} onChange={setTo} options={options} />
          <div className="field flex items-center text-lg font-semibold tabular-nums" style={{ color: ACCENT }}>
            {formatNumber(result, 6)}
          </div>
        </div>
      </div>

      <div className="mt-8">
        <ResultStat
          label="Conversion"
          value={`${formatNumber(value, 4)} ${from} = ${formatNumber(result, 4)} ${to}`}
          accent={ACCENT}
          size="sm"
        />
      </div>
    </div>
  );
}
