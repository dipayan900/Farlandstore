import type { NextConfig } from "next";
const nextConfig: NextConfig = { poweredByHeader: false, images: { remotePatterns: [{ protocol: "https", hostname: "mc-heads.net" }] } };
export default nextConfig;