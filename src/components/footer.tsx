import Link from "next/link";
import { domainOrder, domains, calculators } from "@/lib/calculators";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-current/10">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {domainOrder.map((id) => {
            const domain = domains[id];
            const items = calculators.filter((c) => c.domain === id);
            return (
              <div key={id}>
                <h3 className="text-sm font-semibold" style={{ color: domain.color }}>
                  {domain.name}
                </h3>
                <ul className="mt-3 space-y-2">
                  {items.map((c) => (
                    <li key={c.slug}>
                      <Link
                        href={`/${id}/${c.slug}`}
                        className="text-sm text-[var(--muted)] transition-colors hover:text-[var(--foreground)]"
                      >
                        {c.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-current/10 pt-6 text-xs text-[var(--muted)] sm:flex-row">
          <p>CalcVerse — built for calculations that just feel good to use.</p>
          <div className="flex items-center gap-4">
            <p>Calculations run in your browser — nothing is saved unless you choose to share it.</p>
            <Link href="/roadmap" className="shrink-0 font-medium transition-colors hover:text-[var(--foreground)]">
              Build roadmap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
