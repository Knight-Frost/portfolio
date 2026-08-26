import type { MetadataRoute } from "next";
import { site } from "@/content/site";

// One page, one entry. The scenes are anchors on it, not routes.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: site.url,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
