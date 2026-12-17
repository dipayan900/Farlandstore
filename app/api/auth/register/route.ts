import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { createSession } from "@/lib/auth";
import { jsonError, sameOrigin } from "@/lib/http-security";
const schema = z.object({ email: z.string().email().max(254).transform(v => v.toLowerCase()), password: z.string().min(12).max(128), displayName: z.string().trim().min(2).max(32).optional() });
export const runtime = "nodejs";
export async function POST(request: NextRequest) {
 if (!sameOrigin(request)) return jsonError("Invalid request origin.", 403);
 const parsed = schema.safeParse(await request.json().catch(() => null));
 if (!parsed.success) return jsonError("Enter a valid email and a password of at least 12 characters.", 400);
 const existing = await prisma.user.findUnique({ where: { email: parsed.data.email }, select: { id: true } });
 if (existing) return jsonError("Unable to create an account with those details.", 409);
 const passwordHash = await bcrypt.hash(parsed.data.password, 12);
 const user = await prisma.user.create({ data: { email: parsed.data.email, passwordHash, displayName: parsed.data.displayName, wallet: { create: {} } }, select: { id: true, email: true, displayName: true } });
 await createSession(user.id);
 return NextResponse.json({ user, emailVerificationRequired: true }, { status: 201, headers: { "Cache-Control": "no-store" } });
}
