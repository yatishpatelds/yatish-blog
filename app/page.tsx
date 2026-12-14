import Link from "next/link";
import { Follow } from "@/components/follow";
import { PostCard, Upcoming } from "@/components/post-card";
import { site, work } from "@/lib/content";
import { posts, upcoming } from "@/lib/posts";

const ZISTATS_STACK = ["LangGraph", "LangChain", "Polars", "PySpark", "FastAPI", "Celery", "React"];

export default function Home() {
  const fillWithUpcoming = posts.length < 3 && upcoming.length > 0;
  return (
    <>
      <section className="wrap hero">
        <div className="hero-text">
          <div className="status"><span aria-hidden="true" />{site.role} · {site.location} · open to freelance</div>
          <h1>I build data platforms, ML systems and AI agents that ship to production.</h1>
          <p>Six years turning messy data into working products — from airline cargo revenue models to real-time Kafka pipelines and agentic analytics. Here I write about what worked, what broke, and why.</p>
          <div className="actions">
            <Link className="btn dark" href="/blog/">Read the blog</Link>
            <Link className="btn light" href="/work/">See my work</Link>
          </div>
        </div>
        <div className="terminal">
          <div className="dots" aria-hidden="true"><i /><i /><i /></div>
          <div><b>&gt;&gt;&gt;</b> yatish.describe()</div>
          <dl>
            <dt>role</dt><dd>Lead Data Scientist</dd>
            <dt>at</dt><dd>VARAISYS, Noida</dd>
            <dt>stack</dt><dd>Python · Spark · Kafka LangGraph · K8s</dd>
            <dt>trained</dt><dd>M.Sc. Statistics, DU</dd>
            <dt>building</dt><dd className="hl">ZiStats</dd>
          </dl>
        </div>
      </section>

      <section className="wrap" aria-label="Highlights">
        <dl className="stats">
          {work.stats.map((s) => <div key={s.label}><dt>{s.label}</dt><dd>{s.value}</dd></div>)}
        </dl>
      </section>

      <section className="wrap block">
        <div className="section-head">
          <div><div className="eyebrow">01 / LATEST WRITING</div><h2>Notes from the pipeline</h2></div>
          <Link href="/blog/">All posts →</Link>
        </div>
        <div className={fillWithUpcoming ? "latest with-upcoming" : "latest"}>
          {posts.slice(0, 3).map((p) => <PostCard key={p.slug} post={p} cover />)}
          {fillWithUpcoming && <Upcoming posts={upcoming.slice(0, 4)} />}
        </div>
      </section>

      <section className="wrap block">
        <div className="eyebrow">02 / FEATURED PROJECT</div>
        <div className="feature">
          <div className="feature-text">
            <h2>ZiStats</h2>
            <p>An AI-agent-driven data science platform, in progress. Connect any data source, build preprocessing pipelines with AI agents, and get auto-generated EDA reports with hypothesis testing — then train, version and retrain models on a schedule.</p>
            <ul className="chips">{ZISTATS_STACK.map((t) => <li key={t}>{t}</li>)}</ul>
            <Link className="btn paper" href="/work/">See all projects</Link>
          </div>
          <ol className="steps">
            <li>Connect source — Postgres · S3 · CSV</li>
            <li>Agent builds preprocessing pipeline</li>
            <li>Auto EDA + hypothesis tests</li>
            <li>Model recommendation &amp; training</li>
            <li>Deploy · version · scheduled retrain</li>
          </ol>
        </div>
      </section>

      <section className="wrap block split">
        <div className="side">
          <div className="eyebrow">03 / WHAT I DO</div>
          <h2>Statistics first, engineering always.</h2>
          <p>Trained as a statistician at the University of Delhi, I now lead teams that take models from notebook to Kubernetes.</p>
        </div>
        <div className="services">
          {work.services.map((s) => <div className="card" key={s.name}><h3>{s.name}</h3><p>{s.text}</p></div>)}
        </div>
      </section>
      <Follow />
    </>
  );
}
