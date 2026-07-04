import { sql } from "@vercel/postgres";
import { randomBytes } from "crypto";

export { sql };

export type RoadmapStatus = "planned" | "in_progress" | "done";

export interface RoadmapItem {
  id: number;
  phase: string;
  feature: string;
  description: string;
  status: RoadmapStatus;
  sort_order: number;
  updated_at: string;
}

export async function getRoadmap(): Promise<RoadmapItem[]> {
  const { rows } = await sql<RoadmapItem>`
    SELECT id, phase, feature, description, status, sort_order, updated_at
    FROM roadmap_items
    ORDER BY sort_order ASC
  `;
  return rows;
}

export interface SavedCalculation {
  id: string;
  domain: string;
  slug: string;
  state: Record<string, unknown>;
  created_at: string;
}

const MAX_STATE_BYTES = 10_000;

export async function saveCalculation(
  domain: string,
  slug: string,
  state: Record<string, unknown>
): Promise<string> {
  const json = JSON.stringify(state);
  if (Buffer.byteLength(json, "utf8") > MAX_STATE_BYTES) {
    throw new Error("State too large to save");
  }

  const id = randomBytes(6).toString("base64url");
  await sql`
    INSERT INTO saved_calculations (id, domain, slug, state)
    VALUES (${id}, ${domain}, ${slug}, ${json}::jsonb)
  `;
  return id;
}

export async function getSavedCalculation(id: string): Promise<SavedCalculation | null> {
  const { rows } = await sql<SavedCalculation>`
    SELECT id, domain, slug, state, created_at
    FROM saved_calculations
    WHERE id = ${id}
  `;
  return rows[0] ?? null;
}
