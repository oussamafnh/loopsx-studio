import type { MetadataRoute } from "next";
import { patterns } from "@/lib/patterns";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: site.url, lastModified: now, changeFrequency: "monthly", priority: 1 },
    ...patterns.map((p) => ({
      url: `${site.url}/pattern/${p.id}`,
      lastModified: now,
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
  ];
}