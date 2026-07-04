import Link from "next/link";
import { ArrowRight, ShieldCheck, Zap, Calculator as CalcIcon } from "lucide-react";
import { domainOrder, domains, calculators } from "@/lib/calculators";
import { SearchTrigger } from "@/components/quick-search";

const FEATURED_SLUGS = [
  "loan-emi",
  "bmi",
  "scientific",
  "tip",
  "calorie-bmr",
  "unit-converter",
];

export default function Home() {
  const featured = FEATURED_SLUGS.map((slug) => calculators.find((c) => c.slug === slug)!);

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      <section className="flex flex-col items-center py-20 text-center sm:py-28">
        <span
          className="animate-in mb-5 inline-flex items-center gap-2 rounded-full glass-card px-4 py-1.5 text-xs font-medium text-[var(--muted)]"
        >
          <CalcIcon className="h-3.5 w-3.5" />
          16 calculators · 4 domains · runs entirely in your browser
        </span>
        <h1
          className="animate-in text-balance font-display text-4xl font-semibold tracking-tight sm:text-6xl"
          style={{ animationDelay: "60ms" }}
        >
          Calculations that feel{" "}
          <span
            className="bg-clip-text text-transparent"
            style={{
              backgroundImage:
                "linear-gradient(135deg, var(--domain-finance), var(--domain-math), var(--domain-health))",
            }}
          >
            effortless
          </span>
        </h1>
        <p
          className="animate-in mt-5 max-w-xl text-balance text-lg text-[var(--muted)]"
          style={{ animationDelay: "120ms" }}
        >
          From loan payments to body fat percentage to quadratic equations —
          one fast, beautiful home for the math you actually need.
        </p>
        <div className="animate-in mt-8" style={{ animationDelay: "180ms" }}>
          <SearchTrigger />
        </div>
      </section>

      <section className="grid grid-cols-1 gap-5 pb-16 sm:grid-cols-2">
        {domainOrder.map((id, i) => {
          const domain = domains[id];
          const Icon = domain.icon;
          const items = calculators.filter((c) => c.domain === id).slice(0, 3);
          return (
            <Link
              key={id}
              href={`/${id}`}
              className="animate-in glass-card group relative overflow-hidden rounded-3xl p-7 transition-transform hover:-translate-y-1"
              style={{ animationDelay: `${220 + i * 60}ms` }}
            >
              <div
                className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full opacity-20 blur-3xl transition-opacity group-hover:opacity-30"
                style={{ background: domain.color }}
              />
              <span
                className="flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow-lg"
                style={{
                  background: `linear-gradient(135deg, ${domain.color}, ${domain.color2})`,
                }}
              >
                <Icon className="h-5 w-5" />
              </span>
              <h2 className="mt-5 font-display text-xl font-semibold">{domain.name}</h2>
              <p className="mt-1.5 text-sm text-[var(--muted)]">{domain.description}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {items.map((c) => (
                  <li
                    key={c.slug}
                    className="rounded-full px-3 py-1 text-xs font-medium"
                    style={{
                      background: `color-mix(in srgb, ${domain.color} 12%, transparent)`,
                      color: domain.color,
                    }}
                  >
                    {c.name}
                  </li>
                ))}
              </ul>
              <span
                className="mt-5 inline-flex items-center gap-1 text-sm font-medium"
                style={{ color: domain.color }}
              >
                Explore all
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          );
        })}
      </section>

      <section className="pb-16">
        <h2 className="mb-5 font-display text-2xl font-semibold tracking-tight">
          Popular right now
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((c) => {
            const domain = domains[c.domain];
            const Icon = domain.icon;
            return (
              <Link
                key={c.slug}
                href={`/${c.domain}/${c.slug}`}
                className="glass-card group flex items-start gap-3 rounded-2xl p-5 transition-transform hover:-translate-y-0.5"
              >
                <span
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
                  style={{
                    background: `color-mix(in srgb, ${domain.color} 15%, transparent)`,
                    color: domain.color,
                  }}
                >
                  <Icon className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="truncate font-medium">{c.name}</p>
                  <p className="mt-0.5 truncate text-sm text-[var(--muted)]">{c.short}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="grid grid-cols-1 gap-6 border-t border-current/10 py-16 sm:grid-cols-3">
        {[
          {
            icon: ShieldCheck,
            title: "Private by default",
            body: "Every calculation runs locally in your browser. Nothing is saved unless you explicitly choose to share it.",
          },
          {
            icon: Zap,
            title: "Instant, always",
            body: "No loading spinners, no sign-ups. Results update live as you type.",
          },
          {
            icon: CalcIcon,
            title: "Built on real formulas",
            body: "Every calculator uses the same formulas professionals use — not rough estimates.",
          },
        ].map((f) => (
          <div key={f.title} className="flex flex-col items-start gap-3">
            <span className="glass-card flex h-10 w-10 items-center justify-center rounded-xl">
              <f.icon className="h-4.5 w-4.5" />
            </span>
            <h3 className="font-semibold">{f.title}</h3>
            <p className="text-sm text-[var(--muted)]">{f.body}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
