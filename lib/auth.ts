import { createHash, randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { prisma } from "@/lib/prisma";
export const SESSION_COOKIE = "farland_session";
const hash = (value: string) => createHash("sha256").update(value).digest("hex");
export async function createSession(userId: string) {
 const raw = randomBytes(32).toString("base64url");
 const expiresAt = new Date(Date.now() + 1000 * 60 * 60 * 24 * 7);
 await prisma.session.create({ data: { tokenHash: hash(raw), userId, expiresAt } });
 const jar = await cookies();
 jar.set(SESSION_COOKIE, raw, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: "/", expires: expiresAt });
}
export async function getCurrentUser() {
 const jar = await cookies();
 const raw = jar.get(SESSION_COOKIE)?.value;
 if (!raw) return null;
 const session = await prisma.session.findUnique({ where: { tokenHash: hash(raw) }, include: { user: true } });
 if (!session || session.expiresAt <= new Date() || session.user.disabledAt) return null;
 return session.user;
}
export async function destroySession() {
 const jar = await cookies();
 const raw = jar.get(SESSION_COOKIE)?.value;
 if (raw) await prisma.session.deleteMany({ where: { tokenHash: hash(raw) } });
 jar.set(SESSION_COOKIE, "", { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: "/", maxAge: 0 });
}
