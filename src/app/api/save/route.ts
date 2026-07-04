import { NextResponse } from "next/server";
import { getCalculator } from "@/lib/calculators";
import { saveCalculation } from "@/lib/db";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  if (typeof body !== "object" || body === null) {
    return NextResponse.json({ error: "Invalid body" }, { status: 400 });
  }

  const { domain, slug, state } = body as Record<string, unknown>;

  if (typeof domain !== "string" || typeof slug !== "string") {
    return NextResponse.json({ error: "domain and slug are required" }, { status: 400 });
  }

  if (!getCalculator(domain, slug)) {
    return NextResponse.json({ error: "Unknown calculator" }, { status: 400 });
  }

  if (typeof state !== "object" || state === null || Array.isArray(state)) {
    return NextResponse.json({ error: "state must be an object" }, { status: 400 });
  }

  try {
    const id = await saveCalculation(domain, slug, state as Record<string, unknown>);
    return NextResponse.json({ id });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to save";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
