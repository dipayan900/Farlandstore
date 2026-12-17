import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Farland Network — Your Adventure. Your Empire. Your Legacy.", description: "Enter Farland Network, a Minecraft Survival SMP built for adventure, community and legacy.", metadataBase: new URL("https://play.farland.in"), openGraph: { title: "Farland Network", description: "Your Adventure. Your Empire. Your Legacy.", type: "website" } };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }