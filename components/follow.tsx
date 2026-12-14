import { absolute, site } from "@/lib/content";

export function Follow() {
  return (
    <section className="wrap follow-wrap">
      <div className="follow">
        {site.newsletter_action ? (
          <>
            <div><h2>Get new posts in your inbox</h2><p>One email when I publish. Unsubscribe any time.</p></div>
            <form action={site.newsletter_action} method="post">
              <label className="sr" htmlFor="email">Email address</label>
              <input id="email" name={site.newsletter_field} type="email" autoComplete="email" placeholder="you@company.com" required />
              <button className="btn accent">Subscribe</button>
            </form>
          </>
        ) : (
          <>
            <div><h2>Follow along</h2><p>New posts on data engineering, ML in production and agentic AI.</p></div>
            <div className="actions">
              <a className="btn accent" href={absolute("feed.xml")}>RSS feed</a>
              <a className="btn light" href={site.linkedin}>Follow on LinkedIn</a>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
