import Link from "next/link";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="wrap page-head not-found">
      <div className="eyebrow">404</div>
      <h1>Page not found</h1>
      <p>The link may be old, or the address mistyped.</p>
      <div className="actions">
        <Link className="btn dark" href="/blog/">Read the blog</Link>
        <Link className="btn light" href="/">Go home</Link>
      </div>
    </section>
  );
}
