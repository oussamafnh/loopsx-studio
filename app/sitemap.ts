import type { MetadataRoute } from "next";
import { patterns } from "@/lib/patterns";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, changeFrequency: "monthly", priority: 1 },
    ...patterns.map((p) => ({
      url: `${site.url}/pattern/${p.id}`,
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
  ];
}
