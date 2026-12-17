import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
 const base = "https://play.farland.in";
 return ["", "/about", "/store", "/rules", "/faq", "/support"].map(path => ({ url: base + path, lastModified: new Date(), changeFrequency: "weekly", priority: path === "" ? 1 : 0.6 }));
}