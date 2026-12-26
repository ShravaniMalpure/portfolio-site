import Link from "next/link";
import { SITE, RESUME, PROJECTS, RESUME_PDF } from "@/lib/data";
import ProjectCard from "@/components/ProjectCard";
import Avatar from "@/components/Avatar";
import Reveal from "@/components/Reveal";
import CopyEmail from "@/components/CopyEmail";
import { Arrow, File, Mail, Github, Linkedin, Pin, SKILL_ICONS } from "@/components/Icons";

const FEATURED = ["retailiq", "finsight", "excel-mis", "sql-case-study", "marketing-roi", "churn-retention"];
const ROAS = [["Affiliate", 5.56], ["Paid search", 4.67], ["Paid social", 4.13], ["Display", 3.11]] as const;
const STEPS = [
  ["Clean", "Validate inputs, handle duplicates and bad rows, and record why."],
  ["Analyze", "Use SQL, Excel and Python to answer a clear business question."],
  ["Visualize", "Build dashboards and charts that are easy to read."],
  ["Communicate", "Explain the finding, its limits and what to check next."],
];
const url = (label: string) => SITE.social.find((s) => s.label === label)!.url;

function Head({ kicker, title, children }: { kicker: string; title: string; children?: React.ReactNode }) {
  return (
    <div className="sec-head">
      <div>
        <span className="kicker">{kicker}</span>
        <h2>{title}</h2>
      </div>
      {children}
    </div>
  );
}

export default function Home() {
  const featured = FEATURED.map((s) => PROJECTS.find((p) => p.slug === s)!);
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <div className="who">
              <Avatar />
              <div><strong>{SITE.name}</strong><span>{SITE.role}</span></div>
            </div>
            <h1>Data Analyst turning raw data into <em>clear answers.</em></h1>
            <p className="lead">{SITE.tagline}</p>
            <ul className="hero-skills" aria-label="Key skills">
              {["Advanced Excel", "Power BI", "SQL", "Python"].map((s) => <li key={s}>{s}</li>)}
            </ul>
            <div className="actions">
              <Link className="btn" href="/projects">View projects <Arrow /></Link>
              <a className="btn ghost" href={RESUME_PDF} download><File /> Download resume</a>
              <Link className="btn ghost" href="/#contact"><Mail /> Contact me</Link>
            </div>
            <div className="hero-meta">
              <span className="status"><i /> Open to entry-level data analyst roles</span>
              <span><Pin /> {SITE.location}</span>
              <a href={url("LinkedIn")} target="_blank" rel="noreferrer"><Linkedin /> LinkedIn</a>
              <a href={url("GitHub")} target="_blank" rel="noreferrer"><Github /> GitHub</a>
            </div>
          </div>

          <aside className="panel" aria-label="Sample findings from portfolio projects">
            <div className="panel-top"><span>From my projects</span><span className="tag">Synthetic data</span></div>
            <Link href="/projects/marketing-roi" className="panel-card">
              <b>Return on ad spend by paid channel</b>
              <ul className="bars">
                {ROAS.map(([l, v], i) => (
                  <li key={l}><span>{l}</span><i><em style={{ width: `${(v / 6) * 100}%`, animationDelay: `${i * 0.1}s` }} /></i><strong>{v.toFixed(2)}</strong></li>
                ))}
              </ul>
              <small>Break-even is 2.5 at an assumed 40% margin</small>
            </Link>
            <div className="kpis">
              <Link href="/projects/rfm" className="panel-card"><strong>61%</strong><span>of net value comes from Champions, 24% of customers</span></Link>
              <Link href="/projects/opspulse" className="panel-card"><strong>87.6%</strong><span>on-time rate at the weakest delivery hub</span></Link>
            </div>
          </aside>
        </div>
        <div className="wrap">
          <ul className="stats">
            <li><strong>{PROJECTS.length}</strong><span>analytics projects with code on GitHub</span></li>
            <li><strong>{RESUME.projectsFromResume.length}</strong><span>Excel and Power BI dashboards</span></li>
            <li><strong>{RESUME.virtualInternships.length}</strong><span>job simulations: PwC and Tata (Forage)</span></li>
            <li><strong>MCA 2026</strong><span>CGPA 7.52, K. K. Wagh, Nashik</span></li>
          </ul>
        </div>
      </section>

      <section id="about" className="section alt">
        <div className="wrap about">
          <Reveal>
            <Head kicker="About" title="About me" />
            {SITE.about.map((t) => <p key={t} className="lead">{t}</p>)}
          </Reveal>
          <ol className="steps">
            {STEPS.map(([t, d], i) => (
              <Reveal as="li" key={t} delay={i * 0.06}><span>0{i + 1}</span><div><h3>{t}</h3><p>{d}</p></div></Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section id="skills" className="section">
        <div className="wrap">
          <Head kicker="Toolkit" title="Technical skills" />
          <div className="skills">
            {RESUME.headlineSkills.map((s, i) => {
              const Icon = SKILL_ICONS[s.icon];
              return (
                <Reveal key={s.name} delay={(i % 3) * 0.06}>
                  <div className="card pad skill">
                    <span className="ico"><Icon /></span>
                    <h3>{s.name}</h3>
                    <p>{s.text}</p>
                    {s.proof && <Link href={s.proof.startsWith("#") ? `/${s.proof}` : `/projects/${s.proof}`} className="more">{s.proofLabel} <Arrow /></Link>}
                  </div>
                </Reveal>
              );
            })}
          </div>
          <div className="more-skills">
            {RESUME.skills.map((g) => (
              <div key={g.group}>
                <h3>{g.group}</h3>
                <ul className="tags">{g.items.map((s) => <li key={s}>{s}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="section alt">
        <div className="wrap">
          <Head kicker="Work" title="Featured projects">
            <Link href="/projects" className="btn ghost small">See all {PROJECTS.length} <Arrow /></Link>
          </Head>
          <p className="note">Every project here uses synthetic or simulated data, so findings show method, not facts about a real business.</p>
          <div className="grid">{featured.map((p, i) => <Reveal key={p.slug} delay={(i % 3) * 0.06}><ProjectCard p={p} /></Reveal>)}</div>
        </div>
      </section>

      <section id="dashboards" className="section">
        <div className="wrap">
          <Head kicker="Dashboards" title="Dashboard projects" />
          <div className="two">
            {RESUME.projectsFromResume.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.06}>
                <div className="card pad">
                  <div className="meta"><span>{p.tool}</span><span>{p.year}</span></div>
                  <h3>{p.title}</h3>
                  {/* Add a screenshot path in data/resume.json ("image") to show a preview */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {p.image && <img className="shot" src={p.image} alt={`${p.title} preview`} loading="lazy" />}
                  <dl className="dash-kpis">
                    {p.kpis.map((k) => <div key={k.label}><dt>{k.label}</dt><dd>{k.value}</dd></div>)}
                  </dl>
                  <ul className="bullets">{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
                  {p.repo && <a className="more" href={p.repo} target="_blank" rel="noreferrer"><Github /> View on GitHub</a>}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="experience" className="section alt">
        <div className="wrap">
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
          <h3 className="sub">Job simulations and certification</h3>
          <div className="three">
            {[...RESUME.virtualInternships.map((v) => ({ org: v.org, title: v.title, year: v.year, text: v.text })),
              ...RESUME.certifications.map((c) => ({ org: c.issuer, title: c.name, year: c.year, text: c.text }))].map((v, i) => (
              <Reveal key={v.org} delay={i * 0.06}>
                <div className="card pad">
                  <div className="meta"><span>{v.year}</span></div>
                  <h3>{v.org}</h3>
                  <p className="org">{v.title}</p>
                  <p className="muted">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="education" className="section">
        <div className="wrap">
          <Head kicker="Learning" title="Education" />
          <div className="two">
            {RESUME.education.map((e, i) => (
              <Reveal key={e.degree} delay={i * 0.06}>
                <div className="card pad">
                  <div className="meta"><span>{e.period}</span><span>{e.score}</span></div>
                  <h3>{e.degree}</h3>
                  <p className="org">{e.school}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="section">
        <div className="wrap">
          <Reveal>
            <div className="contact-card">
              <span className="kicker">Contact</span>
              <h2>Let&apos;s work together</h2>
              <p>Open to entry-level data analyst roles. The fastest way to reach me is email.</p>
              <div className="actions">
                <a className="btn" href={`mailto:${SITE.email}`}><Mail /> Email me</a>
                <CopyEmail email={SITE.email} />
              </div>
              <ul className="contact-list">
                <li><Mail /><div><b>Email</b><a href={`mailto:${SITE.email}`}>{SITE.email}</a></div></li>
                <li><Linkedin /><div><b>LinkedIn</b><a href={url("LinkedIn")} target="_blank" rel="noreferrer">shravani-malpure</a></div></li>
                <li><Github /><div><b>GitHub</b><a href={url("GitHub")} target="_blank" rel="noreferrer">{SITE.githubUsername}</a></div></li>
                <li><File /><div><b>Resume</b><a href={RESUME_PDF} download>Download PDF</a></div></li>
              </ul>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
