"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Calculator } from "lucide-react";
import { domainOrder, domains } from "@/lib/calculators";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "./theme-toggle";
import { SearchTrigger } from "./quick-search";

export function Nav() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 w-full">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-2 font-display text-lg font-semibold tracking-tight"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--domain-math)] to-[var(--domain-health)] text-white shadow-lg shadow-black/10">
            <Calculator className="h-4 w-4" />
          </span>
          CalcVerse
        </Link>

        <nav className="hidden items-center gap-1 rounded-full glass-card px-1.5 py-1.5 md:flex">
          {domainOrder.map((id) => {
            const domain = domains[id];
            const active = pathname?.startsWith(`/${id}`);
            return (
              <Link
                key={id}
                href={`/${id}`}
                className={cn(
                  "rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors",
                  active
                    ? "text-white"
                    : "text-[var(--muted)] hover:text-[var(--foreground)]"
                )}
                style={
                  active
                    ? {
                        background: `linear-gradient(135deg, ${domain.color}, ${domain.color2})`,
                      }
                    : undefined
                }
              >
                {domain.name}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <SearchTrigger />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
