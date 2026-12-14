import { PrintButton } from "@/components/print-button";
import { absolute, hasResumePdf, site, work } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Work and résumé",
  description: `Projects and experience of ${site.name}: data platforms, forecasting and optimisation for airline cargo, and AI-agent tooling.`,
  path: "work/",
});

export default function Work() {
  return (
    <>
      <section className="wrap page-head work-head">
        <div>
          <div className="eyebrow">WORK</div>
          <h1>Projects &amp; experience</h1>
          <p>Data platforms, forecasting and optimisation for airline cargo, and AI-agent tooling — built across enterprise, product and freelance work.</p>
          <p className="print-only">{site.email} · {site.linkedin.replace("https://", "")} · {site.location}</p>
        </div>
        {hasResumePdf ? <a className="btn dark" href={absolute("resume.pdf")}>Download résumé (PDF)</a> : <PrintButton />}
      </section>
      <section className="wrap grid projects" aria-label="Projects">
        {work.projects.map((p) => (
          <div className="card project" id={p.id} key={p.id}>
            <div className="project-top"><span>{p.kind}</span><b>{p.metric}</b></div>
            <h2>{p.name}</h2>
            <p>{p.desc}</p>
            <div className="stack">{p.stack}</div>
          </div>
        ))}
      </section>
      <section className="wrap block split" id="resume">
        <div className="side">
          <div className="eyebrow">RÉSUMÉ</div>
          <h2>Experience</h2>
          <p>6 years across analytics, data science and data engineering.</p>
        </div>
        <ol className="jobs">
          {work.jobs.map((j) => (
            <li key={j.when}><div><h3>{j.role}</h3><span>{j.when}</span></div><b>{j.org}</b><p>{j.what}</p></li>
          ))}
        </ol>
      </section>
      <section className="wrap background">
        <div className="card edu">
          <h2>Education</h2>
          {work.education.map((e) => (
            <div key={e.degree}><span><b>{e.degree}</b><br />{e.school}</span><small>{e.when}</small></div>
          ))}
        </div>
        <div className="card toolkit">
          <h2>Toolkit</h2>
          <dl>{work.skills.map((s) => <div key={s.group}><dt>{s.group}</dt><dd>{s.names}</dd></div>)}</dl>
        </div>
      </section>
      <section className="wrap cta-wrap">
        <div className="cta">
          <div><h2>Have a data problem worth solving?</h2><p>Available for freelance data engineering, ML and GenAI projects.</p></div>
          <div className="actions">
            <a className="btn paper" href={`mailto:${site.email}`}>Email me</a>
            <a className="btn ghost" href={site.linkedin}>LinkedIn</a>
          </div>
        </div>
      </section>
    </>
  );
}
