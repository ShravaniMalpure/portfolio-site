import Link from "next/link";
import { SITE, RESUME, PROJECTS, isPlaceholder } from "@/lib/data";
import ProjectCard from "@/components/ProjectCard";
import Avatar from "@/components/Avatar";
import Reveal from "@/components/Reveal";
import { iconFor, Arrow, File, Mail } from "@/components/Icons";

const FEATURED = ["retailiq", "finsight", "excel-mis", "sql-case-study", "marketing-roi", "churn-retention"];

function Head({ kicker, title, sub }: { kicker: string; title: string; sub?: string }) {
  return (
    <div className="sec-head">
      <span className="kicker">{kicker}</span>
      <h2>{title}</h2>
      {sub && <p className="lead narrow" style={{ margin: 0 }}>{sub}</p>}
    </div>
  );
}

export default function Home() {
  const featured = PROJECTS.filter((p) => FEATURED.includes(p.slug));
  const allSkills = RESUME.skills.flatMap((g) => g.items);
  const initials = SITE.name.split(" ").map((w) => w[0]).join("");
  const links = SITE.social.filter((s) => !isPlaceholder(s.url));
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div className="hero-grid">
            <div>
              <span className="pill"><span className="dot" /> Open to entry-level data analyst roles</span>
              <h1>Hi, I&apos;m <span className="grad">{SITE.name}</span></h1>
              <p className="role">{SITE.role}</p>
              <p className="lead">{SITE.tagline}</p>
              <div className="actions">
                <Link className="btn" href="/projects">View projects <Arrow /></Link>
                <a className="btn ghost" href="/Shravani-Malpure-Data-Analyst-Resume.pdf"><File /> Download resume</a>
                <Link className="btn ghost" href="/#contact"><Mail /> Get in touch</Link>
              </div>
            </div>
            <aside className="hero-card" aria-label="Quick profile">
              <Avatar initials={initials} name={SITE.name} size={112} />
              <h3>{SITE.name}</h3>
              <p className="muted">{SITE.role}</p>
              <ul className="facts">
                <li><b>Location</b><span>{SITE.location}</span></li>
                <li><b>Education</b><span>MCA 2026, K. K. Wagh, Nashik</span></li>
                <li><b>Toolkit</b><span>Excel, SQL, Power BI</span></li>
                <li><b>Email</b><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
              </ul>
            </aside>
          </div>
          <ul className="stats">
            <li><strong>{PROJECTS.length}</strong><span>analytics projects</span></li>
            <li><strong>Excel · SQL · Power BI</strong><span>core toolkit</span></li>
            <li><strong>MCA 2026</strong><span>K. K. Wagh, Nashik</span></li>
          </ul>
          <div className="marquee" aria-hidden>
            <div className="marquee-t">{[...allSkills, ...allSkills].map((s, i) => <span key={i}>{s}</span>)}</div>
          </div>
        </div>
      </section>

      <section id="about" className="wrap section">
        <Reveal><div className="about"><Avatar initials={initials} name={SITE.name} size={132} className="about-av" /><div><Head kicker="About" title="About me" /><p className="lead narrow">{SITE.summary}</p></div></div></Reveal>
      </section>

      <section id="skills" className="wrap section">
        <Head kicker="Toolkit" title="Skills" />
        <div className="skills">
          {RESUME.skills.map((g, i) => (
            <Reveal key={g.group} delay={i * 0.08}>
              <div className="card pad" style={{ height: "100%" }}>
                <h3>{g.group}</h3>
                <ul className="tags">{g.items.map((s) => <li key={s}>{s}</li>)}</ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="projects" className="wrap section">
        <Head kicker="Work" title="Featured projects" />
        <div className="row" style={{ marginTop: -20 }}>
          <p className="note">All portfolio projects use synthetic or simulated data to demonstrate method.</p>
          <Link href="/projects" className="btn ghost small">See all {PROJECTS.length} <Arrow /></Link>
        </div>
        <div className="grid">{featured.map((p, i) => <Reveal key={p.slug} delay={(i % 3) * 0.08}><ProjectCard p={p} /></Reveal>)}</div>
      </section>

      <section id="dashboards" className="wrap section">
        <Head kicker="Dashboards" title="Dashboard projects" />
        <div className="two">
          {RESUME.projectsFromResume.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08}>
              <div className="card pad" style={{ height: "100%" }}>
                <div className="meta"><span>{p.tool}</span><span>{p.year}</span></div>
                <h3>{p.title}</h3>
                <ul className="bullets">{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="experience" className="wrap section">
        <Head kicker="Journey" title="Experience" />
        <div className="timeline">
          {RESUME.experience.map((e) => (
            <Reveal key={e.title}>
              <div className="card pad">
                <div className="meta"><span>{e.period}</span></div>
                <h3>{e.title}</h3>
                <p className="org">{e.org}</p>
                <ul className="bullets">{e.points.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
            </Reveal>
          ))}
        </div>
        <h3 className="sub">Virtual internships</h3>
        <div className="two">
          {RESUME.virtualInternships.map((v, i) => (
            <Reveal key={v.org} delay={i * 0.08}>
              <div className="card pad" style={{ height: "100%" }}>
                <div className="meta"><span>{v.year}</span></div>
                <h3>{v.org}</h3>
                <p className="org">{v.title}</p>
                <p style={{ margin: 0, color: "var(--muted)" }}>{v.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="education" className="wrap section">
        <Head kicker="Learning" title="Education" />
        <div className="two">
          {RESUME.education.map((e, i) => (
            <Reveal key={e.degree} delay={i * 0.08}>
              <div className="card pad" style={{ height: "100%" }}>
                <div className="meta"><span>{e.period}</span><span>{e.score}</span></div>
                <h3>{e.degree}</h3>
                <p className="org">{e.school}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="contact" className="wrap section">
        <Reveal>
          <div className="contact-card">
            <span className="kicker" style={{ color: "var(--accent)", fontWeight: 700, letterSpacing: ".14em", textTransform: "uppercase", fontSize: ".78rem" }}>Contact</span>
            <h2>Let&apos;s work together</h2>
            <p className="lead narrow">Open to entry-level data analyst roles. The fastest way to reach me is email.</p>
            <div className="actions">
              <a className="btn" href={`mailto:${SITE.email}`}><Mail /> {SITE.email}</a>
              {links.filter((s) => !s.label.toLowerCase().includes("mail")).map((s) => (
                <a key={s.label} className="btn ghost" href={s.url} target={s.url.startsWith("http") ? "_blank" : undefined} rel="noreferrer">{iconFor(s.label)} {s.label}</a>
              ))}
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
