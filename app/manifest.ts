import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.title,
    short_name: site.name,
    description: site.description,
    start_url: "/",
    display: "standalone",
    background_color: "#1d3a2e",
    theme_color: "#1d3a2e",
    icons: [
      { src: "/icon", sizes: "32x32", type: "image/png" },
    ],
  };
}
