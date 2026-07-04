import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { domains, calculatorsByDomain } from "@/lib/calculators";
import type { CalculatorMeta } from "@/lib/calculators";
import { SaveShareButton } from "@/components/save-share-button";

export function CalculatorShell({
  meta,
  children,
}: {
  meta: CalculatorMeta;
  children: React.ReactNode;
}) {
  const domain = domains[meta.domain];
  const Icon = domain.icon;
  const siblings = calculatorsByDomain(meta.domain).filter((c) => c.slug !== meta.slug);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
      <nav className="mb-6 flex items-center gap-1.5 text-sm text-[var(--muted)]">
        <Link href="/" className="transition-colors hover:text-[var(--foreground)]">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link
          href={`/${meta.domain}`}
          className="transition-colors hover:text-[var(--foreground)]"
        >
          {domain.name}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="text-[var(--foreground)]">{meta.name}</span>
      </nav>

      <div className="mb-10 flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-start gap-4">
          <span
            className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-white shadow-lg"
            style={{
              background: `linear-gradient(135deg, ${domain.color}, ${domain.color2})`,
              boxShadow: `0 12px 30px -12px color-mix(in srgb, ${domain.color} 60%, transparent)`,
            }}
          >
            <Icon className="h-6 w-6" />
          </span>
          <div>
            <h1 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
              {meta.name}
            </h1>
            <p className="mt-1.5 max-w-2xl text-[var(--muted)]">{meta.description}</p>
          </div>
        </div>
        <SaveShareButton domain={meta.domain} slug={meta.slug} accent={domain.color} />
      </div>

      {children}

      {siblings.length > 0 && (
        <div className="mt-16">
          <h2 className="mb-4 text-sm font-semibold text-[var(--muted)]">
            More in {domain.name}
          </h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {siblings.map((s) => (
              <Link
                key={s.slug}
                href={`/${s.domain}/${s.slug}`}
                className="glass-card group rounded-xl p-4 transition-transform hover:-translate-y-0.5"
              >
                <p className="font-medium">{s.name}</p>
                <p className="mt-1 text-sm text-[var(--muted)]">{s.short}</p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
