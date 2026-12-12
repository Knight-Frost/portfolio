import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.title,
    short_name: site.name,
    description: site.description,
    start_url: "/",
    display: "standalone",
    background_color: "#0d1727",
    theme_color: "#0d1727",
    icons: [
      { src: "/icon", sizes: "32x32", type: "image/png" },
    ],
  };
}
