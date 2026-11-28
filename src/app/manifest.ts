import type { MetadataRoute } from "next";
import { profile } from "@site/content/profile";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: profile.name,
    short_name: profile.shortName,
    start_url: "/",
    display: "standalone",
    background_color: "#110B0C",
    theme_color: "#110B0C",
    icons: [
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
