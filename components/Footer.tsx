"use client";
import Link from "next/link";
import { SITE, isPlaceholder } from "@/lib/data";
import { iconFor } from "./Icons";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <Link href="/" className="brand"><span className="logo">{SITE.name.split(" ").map((w) => w[0]).join("")}</span><span>{SITE.name}</span></Link>
            <p>{SITE.role} based in {SITE.location}. Excel, SQL and Power BI.</p>
          </div>
          <div>
            <h4>Explore</h4>
            <ul>
              <li><Link href="/#about">About</Link></li>
              <li><Link href="/#skills">Skills</Link></li>
              <li><Link href="/projects">Projects</Link></li>
              <li><Link href="/#experience">Experience</Link></li>
            </ul>
          </div>
          <div>
            <h4>Get in touch</h4>
            <ul>
              <li><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
              <li>{SITE.location}</li>
              <li><a href="/Shravani-Malpure-Data-Analyst-Resume.pdf">Download resume</a></li>
            </ul>
          </div>
          <div>
            <h4>Elsewhere</h4>
            <div className="socials">
              {SITE.social.map((s) => isPlaceholder(s.url)
                ? null
                : <a key={s.label} href={s.url} aria-label={s.label} title={s.label} target={s.url.startsWith("http") ? "_blank" : undefined} rel="noreferrer">{iconFor(s.label)}</a>)}
            </div>
          </div>
        </div>
        <div className="foot-bottom">
          <span>&copy; {new Date().getFullYear()} {SITE.name}. All project data on this site is synthetic unless stated.</span>
          <button className="to-top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>Back to top &uarr;</button>
        </div>
      </div>
    </footer>
  );
}
