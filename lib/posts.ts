import { readdirSync, readFileSync } from "node:fs";
import type { Element, Root } from "hast";
import rehypeHighlight from "rehype-highlight";
import rehypeRaw from "rehype-raw";
import rehypeSlug from "rehype-slug";
import rehypeStringify from "rehype-stringify";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import { unified } from "unified";
import { parse } from "yaml";
import { site } from "./content";

const DIR = "content/posts";

export type Post = {
  slug: string;
  title: string;
  dek: string;
  topic: string;
  date: string | null; // YYYY-MM-DD; only drafts may lack one
  draft: boolean;
  featured: boolean;
  tags: string[];
  cover: { theme?: "ink" | "blue" | "green"; code?: string };
  minutes: number;
  body: string;
};

function load(file: string): Post {
  const match = readFileSync(`${DIR}/${file}`, "utf8").match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) throw new Error(`${DIR}/${file}: missing front matter`);
  const [, matter, body] = match;
  const post: Post = {
    date: null, draft: false, featured: false, tags: [], cover: {},
    ...parse(matter),
    slug: file.replace(/\.md$/, ""),
    minutes: Math.max(1, Math.ceil(body.split(/\s+/).length / 200)),
    body,
  };
  const missing = (["title", "dek", "topic"] as const).filter((k) => !post[k]).map(String);
  const validDate = /^\d{4}-\d{2}-\d{2}$/.test(post.date ?? "") && !Number.isNaN(Date.parse(post.date!));
  if (!validDate && !(post.draft && post.date === null)) missing.push("date (YYYY-MM-DD)");
  if (missing.length) throw new Error(`${DIR}/${file}: front matter needs ${missing.join(", ")}`);
  return post;
}

const all = readdirSync(DIR).filter((f) => f.endsWith(".md")).sort().map(load);
const showDrafts = process.env.SHOW_DRAFTS === "1";

/** Posts with a page of their own, newest first. */
export const posts = all
  .filter((p) => showDrafts || !p.draft)
  .sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""));

/** Draft titles to list under "In the works". */
export const upcoming = site.show_upcoming && !showDrafts ? all.filter((p) => p.draft) : [];

export const featured = posts.find((p) => p.featured) ?? posts[0];

/** Same-topic posts first, then newest. */
export const related = (post: Post) =>
  posts
    .filter((p) => p !== post)
    .sort((a, b) => Number(b.topic === post.topic) - Number(a.topic === post.topic))
    .slice(0, 3);

export const formatDate = (date: string | null) =>
  date
    ? new Date(date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" })
    : "Draft";

export type Heading = { id: string; text: string };

const textOf = (node: Element): string =>
  node.children.map((c) => (c.type === "text" ? c.value : c.type === "element" ? textOf(c) : "")).join("");

/** Markdown to HTML, plus its h2 headings. Raw HTML is allowed: the posts are our own files. */
export async function render(body: string) {
  const toc: Heading[] = [];
  const html = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypeRaw)
    .use(rehypeSlug)
    .use(rehypeHighlight)
    .use(() => (tree: Root) => {
      for (const node of tree.children) {
        if (node.type === "element" && node.tagName === "h2") {
          toc.push({ id: String(node.properties.id), text: textOf(node) });
        }
      }
    })
    .use(rehypeStringify)
    .process(body);
  return { html: String(html), toc };
}
