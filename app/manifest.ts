import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: site.short,
    description: site.description,
    start_url: "/",
    display: "standalone",
    background_color: "#f3f0e8",
    theme_color: "#0d0d0b",
    icons: [{ src: "/logo.png", sizes: "any", type: "image/png" }],
  };
}