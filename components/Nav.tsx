import Link from "next/link";
import { SITE } from "@/lib/data";

export default function Nav() {
  return (
    <header className="nav">
      <div className="wrap nav-in">
        <Link href="/" className="brand">{SITE.name}</Link>
        <nav>
          <Link href="/#about">About</Link>
          <Link href="/#skills">Skills</Link>
          <Link href="/projects">Projects</Link>
          <Link href="/#experience">Experience</Link>
          <Link href="/#education">Education</Link>
          <Link href="/#contact" className="btn small">Contact</Link>
        </nav>
      </div>
    </header>
  );
}
