import { Follow } from "@/components/follow";
import { PostBrowser, PostList, type Entry } from "@/components/post-browser";
import { FeaturedPost, PostCard, Upcoming } from "@/components/post-card";
import { pageMetadata } from "@/lib/metadata";
import { featured, posts, upcoming } from "@/lib/posts";

export const metadata = pageMetadata({ title: "Blog", path: "blog/" });

export default function Blog() {
  const entries: Entry[] = posts.map((p) => ({
    slug: p.slug,
    topic: p.topic,
    text: [p.title, p.dek, ...p.tags].join(" ").toLowerCase(),
    featured: p === featured,
    card: p === featured ? <FeaturedPost post={p} /> : <PostCard post={p} heading="h2" />,
  }));
  return (
    <>
      <section className="wrap page-head">
        <div className="eyebrow">THE BLOG</div>
        <h1>Notes from the pipeline</h1>
        <p>Practical write-ups on data engineering, ML in production, optimisation and agentic AI — with the code and the mistakes left in.</p>
      </section>
      <section className="wrap" aria-label="Posts">
        {/* Filters only help once there is something to filter. */}
        {entries.length > 3 ? <PostBrowser entries={entries} /> : <PostList entries={entries} />}
        {upcoming.length > 0 && <Upcoming posts={upcoming} />}
      </section>
      <Follow />
    </>
  );
}
