import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { createSession } from "@/lib/auth";
import { jsonError, sameOrigin } from "@/lib/http-security";
const schema = z.object({ email: z.string().email().max(254).transform(v => v.toLowerCase()), password: z.string().min(1).max(128) });
export const runtime = "nodejs";
export async function POST(request: NextRequest) {
 if (!sameOrigin(request)) return jsonError("Invalid request origin.", 403);
 const parsed = schema.safeParse(await request.json().catch(() => null));
 if (!parsed.success) return jsonError("Invalid email or password.", 400);
 const user = await prisma.user.findUnique({ where: { email: parsed.data.email } });
 const valid = user?.passwordHash ? await bcrypt.compare(parsed.data.password, user.passwordHash) : false;
 if (!user || !valid || user.disabledAt) return jsonError("Invalid email or password.", 401);
 await createSession(user.id);
 return NextResponse.json({ user: { id: user.id, email: user.email, displayName: user.displayName, role: user.role }, emailVerificationRequired: !user.emailVerifiedAt }, { headers: { "Cache-Control": "no-store" } });
}
