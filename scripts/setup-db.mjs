import { sql } from "@vercel/postgres";

await sql`
  CREATE TABLE IF NOT EXISTS roadmap_items (
    id serial PRIMARY KEY,
    phase text NOT NULL,
    feature text NOT NULL,
    description text NOT NULL,
    status text NOT NULL DEFAULT 'planned' CHECK (status IN ('planned','in_progress','done')),
    sort_order int NOT NULL UNIQUE,
    updated_at timestamptz NOT NULL DEFAULT now()
  )
`;

await sql`
  CREATE TABLE IF NOT EXISTS saved_calculations (
    id text PRIMARY KEY,
    domain text NOT NULL,
    slug text NOT NULL,
    state jsonb NOT NULL,
    created_at timestamptz NOT NULL DEFAULT now()
  )
`;

const items = [
  ["Phase 0 — Foundation", "Verify Postgres connection", "Confirm the Neon Postgres credentials work from the app.", "done", 1],
  ["Phase 0 — Foundation", "Copy credentials into CalcVerse", "Copy DB env vars into the CalcVerse project (local + Vercel).", "done", 2],
  ["Phase 0 — Foundation", "Create core schema", "Create roadmap_items and saved_calculations tables.", "in_progress", 3],

  ["Phase 1 — Progress tracking", "Design roadmap_items table", "Schema for phase, feature, description, status, sort order.", "done", 4],
  ["Phase 1 — Progress tracking", "Seed with phased plan", "Populate roadmap_items with this implementation plan.", "in_progress", 5],
  ["Phase 1 — Progress tracking", "Build public /roadmap page", "Render the live plan and progress from the DB.", "planned", 6],
  ["Phase 1 — Progress tracking", "Keep statuses live", "Flip each row to done as the corresponding work ships.", "planned", 7],

  ["Phase 2 — Shared state framework", "useSharedState hook", "Drop-in replacement for useState that also registers into a shared snapshot.", "planned", 8],
  ["Phase 2 — Shared state framework", "Migrate all 16 calculators", "Swap raw useState for useSharedState across every calculator component.", "planned", 9],

  ["Phase 3 — Save & share backend", "saved_calculations table", "Store id, domain, slug, and full input state as jsonb.", "planned", 10],
  ["Phase 3 — Save & share backend", "POST /api/save route", "Validate domain/slug against the registry, size-limit state, generate a short id, insert.", "planned", 11],
  ["Phase 3 — Save & share backend", "Lookup by id", "Query helper used by the share page to load a saved calculation.", "planned", 12],

  ["Phase 4 — Save & share frontend", "Save & Share button", "Add to CalculatorShell so it appears on every calculator.", "planned", 13],
  ["Phase 4 — Save & share frontend", "Copy-link UI", "Show the generated short URL with a one-click copy.", "planned", 14],
  ["Phase 4 — Save & share frontend", "/s/[id] share page", "Load saved state and render the right calculator pre-filled.", "planned", 15],

  ["Phase 5 — Test & deploy", "Local build, lint, smoke test", "Save a calculation, load its share link, confirm state matches.", "planned", 16],
  ["Phase 5 — Test & deploy", "Push & verify production", "Push to GitHub, set Vercel env vars, verify the live deployment.", "planned", 17],
];

for (const [phase, feature, description, status, sort_order] of items) {
  await sql`
    INSERT INTO roadmap_items (phase, feature, description, status, sort_order)
    VALUES (${phase}, ${feature}, ${description}, ${status}, ${sort_order})
    ON CONFLICT (sort_order) DO UPDATE SET
      phase = EXCLUDED.phase,
      feature = EXCLUDED.feature,
      description = EXCLUDED.description,
      status = EXCLUDED.status,
      updated_at = now()
  `;
}

const { rows } = await sql`SELECT phase, feature, status FROM roadmap_items ORDER BY sort_order`;
console.log(`Seeded ${rows.length} roadmap items.`);
console.table(rows);
