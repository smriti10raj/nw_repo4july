import { sql } from "@vercel/postgres";

const [sortOrder, status] = process.argv.slice(2);
if (!sortOrder || !status) {
  console.error("Usage: node scripts/set-status.mjs <sort_order> <planned|in_progress|done>");
  process.exit(1);
}

await sql`UPDATE roadmap_items SET status = ${status}, updated_at = now() WHERE sort_order = ${Number(sortOrder)}`;
const { rows } = await sql`SELECT sort_order, feature, status FROM roadmap_items WHERE sort_order = ${Number(sortOrder)}`;
console.log(rows[0]);
