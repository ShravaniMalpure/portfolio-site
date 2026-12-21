import Link from "next/link";
import type { Project } from "@/lib/data";
import { Arrow } from "./Icons";

export default function ProjectCard({ p }: { p: Project }) {
  const cover = p.images[0];
  return (
    <article className="card project">
      <Link href={`/projects/${p.slug}`} className="thumb" aria-label={`${p.title} details`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {cover && <img src={cover.src} alt={cover.caption} loading="lazy" />}
      </Link>
      <div className="card-body">
        <div className="meta"><span>Project {p.num}</span><span>{p.category}</span><span>{p.images.length} charts</span></div>
        <h3><Link href={`/projects/${p.slug}`}>{p.title}</Link></h3>
        <p>{p.summary}</p>
        <ul className="tags">{p.tech.slice(0, 5).map((t) => <li key={t}>{t}</li>)}{p.tech.length > 5 && <li>+{p.tech.length - 5}</li>}</ul>
        <p className="synthetic">Built on synthetic data</p>
        <Link href={`/projects/${p.slug}`} className="more">View case study <Arrow /></Link>
      </div>
    </article>
  );
}
