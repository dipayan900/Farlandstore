import { NextResponse } from "next/server";
export const runtime = "nodejs";
export async function GET() {
 return NextResponse.json({ ok: true, service: "farland-web", mode: process.env.DATABASE_URL ? "database-configured" : "setup-required", timestamp: new Date().toISOString() }, { headers: { "Cache-Control": "no-store" } });
}