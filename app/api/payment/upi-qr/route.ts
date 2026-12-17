import { NextResponse } from "next/server";
import QRCode from "qrcode";
export const runtime = "nodejs";
export async function GET() {
 const upiId = process.env.UPI_ID || "dipayan17@fam";
 const uri = new URL("upi://pay");
 uri.searchParams.set("pa", upiId);
 uri.searchParams.set("pn", "Farland Network");
 const svg = await QRCode.toString(uri.toString(), { type: "svg", errorCorrectionLevel: "Q", margin: 3, width: 420, color: { dark: "#080b12", light: "#ffffff" } });
 return new NextResponse(svg, { headers: { "Content-Type": "image/svg+xml; charset=utf-8", "Cache-Control": "public, max-age=3600", "X-Content-Type-Options": "nosniff" } });
}