"use client";

import { useEffect, useState } from "react";
import type { Heading } from "@/lib/posts";

/** Table of contents that marks the section being read. */
export function Toc({ headings }: { headings: Heading[] }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    function mark() {
      const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
      const passed = headings.findLastIndex((h) => document.getElementById(h.id)!.getBoundingClientRect().top < 140);
      setCurrent(atEnd ? headings.length - 1 : Math.max(passed, 0));
    }
    mark();
    addEventListener("scroll", mark, { passive: true });
    return () => removeEventListener("scroll", mark);
  }, [headings]);

  return (
    <nav className="toc" aria-label="On this page">
      <div>ON THIS PAGE</div>
      {headings.map((h, i) => (
        <a key={h.id} href={`#${h.id}`} aria-current={i === current ? "true" : undefined}>{h.text}</a>
      ))}
    </nav>
  );
}
