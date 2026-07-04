import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCalculator } from "@/lib/calculators";
import { getSavedCalculation } from "@/lib/db";
import { calculatorComponents } from "@/components/calculators/registry";
import { CalculatorShell } from "@/components/calculator-shell";
import { CalculatorStateProvider } from "@/lib/calculator-state";

export const dynamic = "force-dynamic";

type Params = Promise<{ id: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { id } = await params;
  const saved = await getSavedCalculation(id);
  if (!saved) return {};
  const meta = getCalculator(saved.domain, saved.slug);
  if (!meta) return {};
  return {
    title: `Shared: ${meta.name}`,
    description: `A saved ${meta.name} calculation, shared from CalcVerse.`,
  };
}

export default async function SharedCalculatorPage({ params }: { params: Params }) {
  const { id } = await params;
  const saved = await getSavedCalculation(id);
  if (!saved) notFound();

  const meta = getCalculator(saved.domain, saved.slug);
  if (!meta) notFound();

  const Component = calculatorComponents[`${saved.domain}/${saved.slug}`];
  if (!Component) notFound();

  return (
    <CalculatorStateProvider initialValues={saved.state}>
      <CalculatorShell meta={meta}>
        <Component />
      </CalculatorShell>
    </CalculatorStateProvider>
  );
}
