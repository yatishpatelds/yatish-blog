import type { MetadataRoute } from "next";
import { absolute } from "@/lib/content";
import { posts } from "@/lib/posts";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...["", "blog/", "work/"].map((path) => ({ url: absolute(path) })),
    ...posts.filter((p) => p.date).map((p) => ({ url: absolute(`blog/${p.slug}/`), lastModified: p.date! })),
  ];
}
