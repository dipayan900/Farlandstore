import { NextRequest, NextResponse } from "next/server";
import { destroySession } from "@/lib/auth";
import { jsonError, sameOrigin } from "@/lib/http-security";
export const runtime = "nodejs";
export async function POST(request: NextRequest) {
 if (!sameOrigin(request)) return jsonError("Invalid request origin.", 403);
 await destroySession();
 return NextResponse.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
}
