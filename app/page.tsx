import Link from "next/link";
import { SITE, RESUME, PROJECTS, isPlaceholder } from "@/lib/data";
import ProjectCard from "@/components/ProjectCard";

export default function Home() {
  const featured = PROJECTS.filter((p) => ["retailiq", "finsight", "excel-mis", "sql-case-study", "marketing-roi", "churn-retention"].includes(p.slug));
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <p className="eyebrow">{SITE.role}</p>
          <h1>Hi, I&apos;m {SITE.name}.</h1>
          <p className="lead">{SITE.tagline}</p>
          <div className="actions">
            <Link className="btn" href="/projects">View projects</Link>
            <a className="btn ghost" href="/Shravani-Malpure-Data-Analyst-Resume.pdf">Download resume</a>
            <Link className="btn ghost" href="/#contact">Get in touch</Link>
          </div>
          <ul className="stats">
            <li><strong>11</strong><span>analytics projects</span></li>
            <li><strong>Excel · SQL · Power BI</strong><span>core toolkit</span></li>
            <li><strong>MCA 2026</strong><span>K. K. Wagh, Nashik</span></li>
          </ul>
        </div>
      </section>

      <section id="about" className="wrap section">
        <h2>About me</h2>
        <p className="lead narrow">{SITE.summary}</p>
      </section>

      <section id="skills" className="wrap section">
        <h2>Skills</h2>
        <div className="skills">
          {RESUME.skills.map((g) => (
            <div className="card pad" key={g.group}>
              <h3>{g.group}</h3>
              <ul className="tags">{g.items.map((s) => <li key={s}>{s}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>

      <section id="projects" className="wrap section">
        <div className="row"><h2>Featured projects</h2><Link href="/projects">See all 11 &rarr;</Link></div>
        <p className="note">All portfolio projects use synthetic or simulated data to demonstrate method.</p>
        <div className="grid">{featured.map((p) => <ProjectCard key={p.slug} p={p} />)}</div>
      </section>

      <section id="dashboards" className="wrap section">
        <h2>Dashboard projects</h2>
        <div className="two">
          {RESUME.projectsFromResume.map((p) => (
            <div className="card pad" key={p.title}>
              <div className="meta"><span>{p.tool}</span><span>{p.year}</span></div>
              <h3>{p.title}</h3>
              <ul className="bullets">{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>

      <section id="experience" className="wrap section">
        <h2>Experience</h2>
        {RESUME.experience.map((e) => (
          <div className="card pad" key={e.title}>
            <div className="meta"><span>{e.period}</span></div>
            <h3>{e.title}</h3>
            <p className="org">{e.org}</p>
            <ul className="bullets">{e.points.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
        ))}
        <h3 className="sub">Virtual internships</h3>
        <div className="two">
          {RESUME.virtualInternships.map((v) => (
            <div className="card pad" key={v.org}>
              <div className="meta"><span>{v.year}</span></div>
              <h3>{v.org}</h3>
              <p className="org">{v.title}</p>
              <p>{v.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="education" className="wrap section">
        <h2>Education</h2>
        <div className="two">
          {RESUME.education.map((e) => (
            <div className="card pad" key={e.degree}>
              <div className="meta"><span>{e.period}</span><span>{e.score}</span></div>
              <h3>{e.degree}</h3>
              <p className="org">{e.school}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="wrap section">
        <h2>Contact</h2>
        <p className="lead narrow">Open to entry-level data analyst roles. The fastest way to reach me is email.</p>
        <div className="actions">
          {SITE.social.map((s) =>
            isPlaceholder(s.url)
              ? <span key={s.label} className="btn disabled" title="Placeholder: replace in data/site.json">{s.label} (placeholder: replace)</span>
              : <a key={s.label} className="btn ghost" href={s.url} target={s.url.startsWith("http") ? "_blank" : undefined} rel="noreferrer">{s.label}</a>
          )}
        </div>
      </section>
    </>
  );
}
