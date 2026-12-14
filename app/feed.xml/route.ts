import { absolute, site } from "@/lib/content";
import { posts } from "@/lib/posts";

export const dynamic = "force-static";

const ESCAPES: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" };
const tag = (name: string, text: string) => `<${name}>${text.replace(/[&<>"']/g, (c) => ESCAPES[c])}</${name}>`;

export function GET() {
  const items = posts.filter((p) => p.date).map((p) => `<item>
${tag("title", p.title)}
${tag("link", absolute(`blog/${p.slug}/`))}
${tag("guid", absolute(`blog/${p.slug}/`))}
${tag("pubDate", new Date(p.date!).toUTCString())}
${tag("category", p.topic)}
${tag("description", p.dek)}
</item>`);
  const xml = `<?xml version="1.0" encoding="utf-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
${tag("title", site.name)}
${tag("link", site.url)}
${tag("description", site.description)}
<language>en</language>
<atom:link href="${absolute("feed.xml")}" rel="self" type="application/rss+xml"/>
${items.join("\n")}
</channel>
</rss>
`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
