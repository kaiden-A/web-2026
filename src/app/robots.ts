import type { MetadataRoute } from "next";
import { isIndexable, siteUrl } from "@/data/site";
import { searchCrawlers, trainingCrawlers } from "@/data/crawlers";

export default function robots(): MetadataRoute.Robots {
  const sitemap = `${siteUrl}/sitemap.xml`;

  if (!isIndexable) {
    return {
      rules: [{ userAgent: "*", disallow: "/" }],
      sitemap,
    };
  }

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
      {
        userAgent: [...searchCrawlers],
        allow: "/",
      },
      {
        userAgent: [...trainingCrawlers],
        disallow: "/",
      },
    ],
    sitemap,
  };
}
