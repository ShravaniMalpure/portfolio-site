import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Github } from "@/components/Icons";
import Gallery from "@/components/Gallery";
import { PROJECTS, repoUrl } from "@/lib/data";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = PROJECTS.find((x) => x.slug === slug);
  return p ? { title: p.title, description: p.summary } : { title: "Project" };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = PROJECTS.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = PROJECTS[i];
  const prev = PROJECTS[i - 1];
  const next = PROJECTS[i + 1];
  const repo = repoUrl(p);
  return (
    <article className="wrap section detail">
      <Link href="/projects" className="back">&larr; All projects</Link>
      <div className="meta"><span>Project {p.num}</span><span>{p.category}</span></div>
      <h1>{p.title}</h1>
      <p className="lead">{p.summary}</p>
      <p className="notice"><strong>Data note:</strong> {p.dataNote}{p.caveat ? ` ${p.caveat}` : ""}</p>

      <div className="insight big"><b>Key insight</b><span>{p.insight}</span></div>

      <h2>What it covers</h2>
      <ul className="bullets">{p.highlights.map((h) => <li key={h}>{h}</li>)}</ul>

      <h2>Tech</h2>
      <ul className="tags">{p.tech.map((t) => <li key={t}>{t}</li>)}</ul>

      <h2>Charts and dashboards</h2>
      <Gallery images={p.images} />

      <div className="actions">
        <a className="btn" href={repo} target="_blank" rel="noreferrer"><Github /> View source on GitHub</a>
        <Link className="btn ghost" href="/#contact">Contact me</Link>
      </div>

      <div className="pager">
        {prev ? <Link href={`/projects/${prev.slug}`}>&larr; {prev.title}</Link> : <span />}
        {next ? <Link href={`/projects/${next.slug}`}>{next.title} &rarr;</Link> : <span />}
      </div>
    </article>
  );
}
