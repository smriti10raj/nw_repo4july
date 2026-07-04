import Link from "next/link";
import { Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-lg flex-col items-center px-4 py-32 text-center">
      <span className="glass-card flex h-16 w-16 items-center justify-center rounded-2xl">
        <Compass className="h-7 w-7 text-[var(--muted)]" />
      </span>
      <h1 className="mt-6 font-display text-2xl font-semibold">Page not found</h1>
      <p className="mt-2 text-[var(--muted)]">
        That calculator doesn&apos;t exist yet — but there are 16 others that do.
      </p>
      <Link
        href="/"
        className="mt-6 rounded-full px-5 py-2.5 text-sm font-medium text-white"
        style={{
          background: "linear-gradient(135deg, var(--domain-math), var(--domain-health))",
        }}
      >
        Back to CalcVerse
      </Link>
    </div>
  );
}
