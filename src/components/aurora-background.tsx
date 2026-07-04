export function AuroraBackground({
  colors = ["var(--domain-finance)", "var(--domain-math)", "var(--domain-health)"],
}: {
  colors?: string[];
}) {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[var(--background)]" />
      <div
        className="absolute -top-40 -left-40 h-[38rem] w-[38rem] rounded-full opacity-30 blur-[110px] animate-aurora dark:opacity-25"
        style={{ background: colors[0] }}
      />
      <div
        className="absolute top-1/3 -right-40 h-[32rem] w-[32rem] rounded-full opacity-25 blur-[110px] animate-aurora dark:opacity-20"
        style={{ background: colors[1] ?? colors[0], animationDelay: "-6s" }}
      />
      <div
        className="absolute bottom-[-10rem] left-1/4 h-[30rem] w-[30rem] rounded-full opacity-20 blur-[110px] animate-aurora dark:opacity-20"
        style={{ background: colors[2] ?? colors[0], animationDelay: "-11s" }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,transparent,var(--background))] opacity-60" />
      <div
        className="absolute inset-0 opacity-[0.035] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />
    </div>
  );
}
