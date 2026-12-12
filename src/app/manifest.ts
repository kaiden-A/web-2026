import type { MetadataRoute } from "next";
import { siteDescription, siteName, siteShortName } from "@/data/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${siteName} — fictional Malaysian diaspora network demo`,
    short_name: siteShortName,
    description: siteDescription,
    start_url: "/",
    display: "standalone",
    background_color: "#F8F2E4",
    theme_color: "#101C3E",
    lang: "en-GB",
    categories: ["community", "education", "demonstration"],
    icons: [
      {
        src: "/assets/favicon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
      {
        src: "/assets/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/assets/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
