import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
export const runtime = "nodejs";
export async function GET() {
 const user = await getCurrentUser();
 if (!user || user.disabledAt) return NextResponse.json({ user: null }, { status: 401, headers: { "Cache-Control": "no-store" } });
 return NextResponse.json({ user: { id: user.id, email: user.email, displayName: user.displayName, role: user.role, emailVerified: Boolean(user.emailVerifiedAt) } }, { headers: { "Cache-Control": "no-store" } });
}
