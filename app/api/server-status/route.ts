import { NextResponse } from "next/server";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export async function GET() {
 try {
  const response = await fetch("https://api.mcsrvstat.us/3/play.farland.in", { next: { revalidate: 30 }, signal: AbortSignal.timeout(5000) });
  if (!response.ok) throw new Error("Status provider unavailable");
  const data = await response.json();
  return NextResponse.json({ online: Boolean(data.online), players: data.players?.online ?? null, maxPlayers: data.players?.max ?? null, version: data.version ?? "Unknown", hostname: "play.farland.in", source: "external-status-provider", updatedAt: new Date().toISOString() }, { headers: { "Cache-Control": "public, s-maxage=30, stale-while-revalidate=60" } });
 } catch {
  return NextResponse.json({ online: null, players: null, maxPlayers: null, version: null, hostname: "play.farland.in", source: "unavailable", updatedAt: new Date().toISOString() }, { status: 503, headers: { "Cache-Control": "no-store" } });
 }
}