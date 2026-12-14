import type { Metadata } from "next";
import { pages } from "@/data/pages";
import {
  isIndexable,
  siteDescription,
  siteLocale,
  siteName,
  siteUrl,
} from "@/data/site";

export const absoluteUrl = (path: string) =>
  path.startsWith("http")
    ? path
    : `${siteUrl}${path === "/" ? "" : path}`;

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  markdown?: string;
  noindex?: boolean;
}

export function pageMetadata({
  title,
  description,
  path,
  image = "/assets/og.png",
  imageAlt = "Rantau UK — a fictional Malaysian diaspora network in Britain.",
  type = "website",
  publishedTime,
  modifiedTime,
  markdown,
  noindex = false,
}: PageMetadataOptions): Metadata {
  const index = isIndexable && !noindex;
  const imageUrl = absoluteUrl(image);
  const images = [{ url: imageUrl, width: 1200, height: 630, alt: imageAlt }];

  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: path,
      languages: {
        "en-GB": absoluteUrl(path),
        "x-default": absoluteUrl(path),
      },
      ...(markdown
        ? { types: { "text/markdown": markdown } as Record<string, string> }
        : {}),
    },
    openGraph: {
      type,
      locale: siteLocale,
      url: absoluteUrl(path),
      siteName,
      title,
      description,
      images,
      ...(type === "article" && publishedTime
        ? { publishedTime, modifiedTime }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
    robots: index
      ? {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        }
      : {
          index: false,
          follow: false,
          nocache: true,
          googleBot: { index: false, follow: false },
        },
  };
}

const defaultImage = {
  url: absoluteUrl("/assets/og.png"),
  width: 1200,
  height: 630,
  alt: "Rantau UK — Far from home, close at heart. Demo content — fictional organisation.",
};

export const defaultMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: pages.home.title,
    template: `%s | ${siteName}`,
  },
  description: siteDescription,
  applicationName: siteName,
  authors: [{ name: "WEB '26 hackathon demonstration" }],
  creator: "WEB '26 hackathon demonstration",
  publisher: siteName,
  category: "community",
  alternates: {
    canonical: "/",
    languages: {
      "en-GB": siteUrl,
      "x-default": siteUrl,
    },
    types: { "text/markdown": "/about.md" },
  },
  openGraph: {
    type: "website",
    locale: siteLocale,
    url: siteUrl,
    siteName,
    title: pages.home.title,
    description: siteDescription,
    images: [defaultImage],
  },
  twitter: {
    card: "summary_large_image",
    title: pages.home.title,
    description: siteDescription,
    images: [defaultImage.url],
  },
  icons: {
    icon: [{ url: "/assets/favicon.svg", type: "image/svg+xml" }],
    shortcut: "/assets/favicon.svg",
  },
  manifest: "/manifest.webmanifest",
  verification: {
    ...(process.env.GOOGLE_SITE_VERIFICATION
      ? { google: process.env.GOOGLE_SITE_VERIFICATION }
      : {}),
    ...(process.env.BING_SITE_VERIFICATION
      ? { other: { "msvalidate.01": process.env.BING_SITE_VERIFICATION } }
      : {}),
  },
  robots: isIndexable
    ? { index: true, follow: true }
    : { index: false, follow: false, nocache: true },
};
