import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { calculators, getCalculator } from "@/lib/calculators";
import { calculatorComponents } from "@/components/calculators/registry";
import { CalculatorShell } from "@/components/calculator-shell";
import { CalculatorStateProvider } from "@/lib/calculator-state";

export const dynamicParams = false;

export function generateStaticParams() {
  return calculators.map((c) => ({ domain: c.domain, slug: c.slug }));
}

type Params = Promise<{ domain: string; slug: string }>;

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { domain, slug } = await params;
  const meta = getCalculator(domain, slug);
  if (!meta) return {};
  return {
    title: meta.name,
    description: meta.description,
    openGraph: { title: meta.name, description: meta.description },
  };
}

export default async function CalculatorPage({ params }: { params: Params }) {
  const { domain, slug } = await params;
  const meta = getCalculator(domain, slug);
  if (!meta) notFound();

  const Component = calculatorComponents[`${domain}/${slug}`];
  if (!Component) notFound();

  return (
    <CalculatorStateProvider>
      <CalculatorShell meta={meta}>
        <Component />
      </CalculatorShell>
    </CalculatorStateProvider>
  );
}
