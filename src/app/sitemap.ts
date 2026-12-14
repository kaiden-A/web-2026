import type { MetadataRoute } from "next";
import { chapters } from "@/data/chapters";
import { indexablePages } from "@/data/pages";
import { contentUpdated, siteUrl } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = indexablePages.map((page) => ({
    url: `${siteUrl}${page.path === "/" ? "" : page.path}`,
    lastModified: new Date(page.lastModified),
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }));

  const chapterRoutes: MetadataRoute.Sitemap = chapters.map((chapter) => ({
    url: `${siteUrl}/chapters/${chapter.slug}`,
    lastModified: new Date(contentUpdated),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...chapterRoutes];
}
