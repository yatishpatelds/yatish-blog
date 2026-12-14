import Link from "next/link";
import { notFound } from "next/navigation";
import { CopyLink } from "@/components/copy-link";
import { Follow } from "@/components/follow";
import { PostCard } from "@/components/post-card";
import { Toc } from "@/components/toc";
import { absolute, site } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import { formatDate, posts, related, render } from "@/lib/posts";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => posts.map(({ slug }) => ({ slug }));

async function getPost({ params }: Props) {
  const { slug } = await params;
  return posts.find((p) => p.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const post = await getPost(props);
  return pageMetadata({ title: post.title, description: post.dek, path: `blog/${post.slug}/`, published: post.date });
}

export default async function PostPage(props: Props) {
  const post = await getPost(props);
  const { html, toc } = await render(post.body);
  const url = absolute(`blog/${post.slug}/`);
  const more = related(post);
  return (
    <>
      <article>
        <header className="post-head">
          <Link className="back" href="/blog/">← All posts</Link>
          <div className="eyebrow">{post.topic.toUpperCase()}</div>
          <h1>{post.title}</h1>
          <p>{post.dek}</p>
          <div className="byline">
            <span className="avatar" aria-hidden="true">YP</span>
            <div><b>{site.name}</b><br /><small>{formatDate(post.date)} · {post.minutes} min read</small></div>
            <a className="icon" aria-label="Share on LinkedIn" href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`}>
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg>
            </a>
            <CopyLink url={url} />
          </div>
        </header>
        <div className="wrap post-layout">
          {toc.length > 1 && <Toc headings={toc} />}
          <div className="post-body">
            <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />
            {post.tags.length > 0 && <ul className="tags">{post.tags.map((t) => <li key={t}>#{t}</li>)}</ul>}
            <div className="card author">
              <span className="avatar" aria-hidden="true">YP</span>
              <div><b>Written by {site.name}</b><p>Lead Data Scientist at VARAISYS. I build data platforms, ML systems and AI agents — and write about it here.</p></div>
              <Link className="btn light" href="/work/">About me</Link>
            </div>
          </div>
        </div>
      </article>
      {more.length > 0 && (
        <section className="wrap block">
          <h2>Keep reading</h2>
          <div className="grid">{more.map((p) => <PostCard key={p.slug} post={p} />)}</div>
        </section>
      )}
      <Follow />
    </>
  );
}
