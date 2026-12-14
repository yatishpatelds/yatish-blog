"use client";

import { useState, type ReactNode } from "react";

/** The card is rendered on the server; only the fields needed for filtering reach the browser. */
export type Entry = { slug: string; topic: string; text: string; featured: boolean; card: ReactNode };

export function PostBrowser({ entries }: { entries: Entry[] }) {
  const [topic, setTopic] = useState("");
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();
  const shown = entries.filter((e) => (!topic || e.topic === topic) && e.text.includes(q));
  const topics = [...new Set(entries.map((e) => e.topic))].sort();

  return (
    <>
      <div className="filters">
        <div role="group" aria-label="Filter by topic">
          {["", ...topics].map((t) => (
            <button key={t} type="button" aria-pressed={t === topic} onClick={() => setTopic(t)}>{t || "All"}</button>
          ))}
        </div>
        <div className="search">
          <label className="sr" htmlFor="q">Search posts</label>
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>
          <input id="q" type="search" placeholder="Search posts" value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
      </div>
      <p className="count" role="status">
        {shown.length} {shown.length === 1 ? "post" : "posts"}{topic && ` in ${topic}`}
      </p>
      <PostList entries={shown} />
      {shown.length === 0 && <p className="empty">No posts match that search yet.</p>}
    </>
  );
}

export function PostList({ entries }: { entries: Entry[] }) {
  return (
    <>
      {entries.filter((e) => e.featured).map((e) => <div key={e.slug}>{e.card}</div>)}
      <div className="grid">{entries.filter((e) => !e.featured).map((e) => <div className="cell" key={e.slug}>{e.card}</div>)}</div>
    </>
  );
}
