import type { Metadata } from "next";
import { absolute, site } from "./content";

type Page = { title?: string; description?: string; path?: string; published?: string | null };

export function pageMetadata({ title, description = site.description, path = "", published }: Page): Metadata {
  const fullTitle = title ? `${title} — ${site.name}` : `${site.name} — ${site.tagline}`;
  const shared = {
    title: fullTitle,
    description,
    url: absolute(path),
    siteName: site.name,
    images: [{ url: absolute("og.png"), width: 1200, height: 630, alt: `${site.name}: ${site.tagline}` }],
  };
  return {
    title: fullTitle,
    description,
    alternates: { canonical: absolute(path), types: { "application/rss+xml": absolute("feed.xml") } },
    openGraph: published ? { ...shared, type: "article", publishedTime: published } : { ...shared, type: "website" },
    twitter: { card: "summary_large_image" },
  };
}
