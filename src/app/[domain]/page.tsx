import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { domainOrder, domains, calculatorsByDomain, type DomainId } from "@/lib/calculators";

export const dynamicParams = false;

export function generateStaticParams() {
  return domainOrder.map((domain) => ({ domain }));
}

type Params = Promise<{ domain: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { domain } = await params;
  const d = domains[domain as DomainId];
  if (!d) return {};
  return { title: d.name, description: d.description };
}

export default async function DomainPage({ params }: { params: Params }) {
  const { domain: domainParam } = await params;
  const domain = domains[domainParam as DomainId];
  if (!domain) notFound();

  const items = calculatorsByDomain(domain.id);
  const Icon = domain.icon;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="mb-12 flex items-start gap-4">
        <span
          className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl text-white shadow-lg"
          style={{
            background: `linear-gradient(135deg, ${domain.color}, ${domain.color2})`,
            boxShadow: `0 16px 36px -14px color-mix(in srgb, ${domain.color} 55%, transparent)`,
          }}
        >
          <Icon className="h-7 w-7" />
        </span>
        <div>
          <p className="text-sm font-semibold" style={{ color: domain.color }}>
            {domain.tagline}
          </p>
          <h1 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            {domain.name}
          </h1>
          <p className="mt-2 max-w-2xl text-[var(--muted)]">{domain.description}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {items.map((c) => (
          <Link
            key={c.slug}
            href={`/${domain.id}/${c.slug}`}
            className="glass-card group flex items-center justify-between rounded-2xl p-5 transition-all hover:-translate-y-0.5"
          >
            <div>
              <h2 className="font-medium">{c.name}</h2>
              <p className="mt-1 text-sm text-[var(--muted)]">{c.short}</p>
            </div>
            <ArrowRight
              className="h-4 w-4 shrink-0 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100"
              style={{ color: domain.color }}
            />
          </Link>
        ))}
      </div>
    </div>
  );
}
