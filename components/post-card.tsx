import Link from "next/link";
import { formatDate, type Post } from "@/lib/posts";

export function Topic({ name }: { name: string }) {
  return <span className="topic" data-topic={name}>{name.toUpperCase()}</span>;
}

export function PostCard({ post, cover = false, heading: Heading = "h3" }: {
  post: Post;
  cover?: boolean;
  heading?: "h2" | "h3";
}) {
  return (
    <Link className="card post-card" href={`/blog/${post.slug}/`}>
      {cover && <div className={`cover ${post.cover.theme ?? "ink"}`} aria-hidden="true">{post.cover.code}</div>}
      <div className="meta"><Topic name={post.topic} /><span>{formatDate(post.date)}</span></div>
      <Heading>{post.title}</Heading>
      <p>{post.dek}</p>
    </Link>
  );
}

export function FeaturedPost({ post }: { post: Post }) {
  return (
    <Link className="featured post-card" href={`/blog/${post.slug}/`}>
      <div className="featured-art" aria-hidden="true"><span>● FEATURED</span><code>{post.cover.code}</code></div>
      <div className="featured-text">
        <div className="meta">{post.topic.toUpperCase()} · {formatDate(post.date)} · {post.minutes} min read</div>
        <h2>{post.title}</h2>
        <p>{post.dek}</p>
        <span className="more">Read article →</span>
      </div>
    </Link>
  );
}

export function Upcoming({ posts }: { posts: Post[] }) {
  return (
    <div className="upcoming">
      <h3>In the works</h3>
      <ul>
        {posts.map((p) => <li key={p.slug}><Topic name={p.topic} /><span>{p.title}</span></li>)}
      </ul>
    </div>
  );
}
