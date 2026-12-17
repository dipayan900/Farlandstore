import { NextRequest, NextResponse } from "next/server";
export function sameOrigin(request: NextRequest) {
 const origin = request.headers.get("origin");
 if (!origin) return false;
 try { return new URL(origin).host === request.headers.get("host"); } catch { return false; }
}
export function jsonError(message: string, status: number) {
 return NextResponse.json({ error: message }, { status, headers: { "Cache-Control": "no-store" } });
}
