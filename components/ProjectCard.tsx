import Link from "next/link";
import { repoUrl, type Project } from "@/lib/data";
import { Arrow, Github } from "./Icons";

export default function ProjectCard({ p, level = 3 }: { p: Project; level?: 2 | 3 }) {
  const cover = p.images[0];
  const H = `h${level}` as "h3";
  return (
    <article className="card project">
      <Link href={`/projects/${p.slug}`} className="thumb" tabIndex={-1} aria-hidden>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {cover && <img src={cover.src} alt="" loading="lazy" />}
      </Link>
      <div className="card-body">
        <div className="meta"><span>{p.category}</span></div>
        <H className="ptitle"><Link href={`/projects/${p.slug}`}>{p.title}</Link></H>
        <p>{p.summary}</p>
        <div className="insight"><b>Key insight</b><span>{p.insight}</span></div>
        <ul className="tags" aria-label="Tools used">{p.tech.slice(0, 5).map((t) => <li key={t}>{t}</li>)}{p.tech.length > 5 && <li>+{p.tech.length - 5}</li>}</ul>
        <div className="card-links">
          <Link href={`/projects/${p.slug}`} className="more" aria-label={`Case study: ${p.title}`}>Case study <Arrow /></Link>
          <a href={repoUrl(p)} target="_blank" rel="noreferrer" className="gh" aria-label={`GitHub code: ${p.title}`}><Github /> Code</a>
        </div>
      </div>
    </article>
  );
}
