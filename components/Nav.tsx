"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { SITE, INITIALS } from "@/lib/data";
import { Sun, Moon, Menu, Close } from "./Icons";

const LINKS = [
  { href: "/#about", label: "About", id: "about" },
  { href: "/#skills", label: "Skills", id: "skills" },
  { href: "/projects", label: "Projects", id: "projects" },
  { href: "/#experience", label: "Experience", id: "experience" },
  { href: "/#education", label: "Education", id: "education" },
];

export default function Nav() {
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState("light");
  const [active, setActive] = useState("");
  const [pct, setPct] = useState(0);

  useEffect(() => { setTheme(document.documentElement.dataset.theme || "light"); }, []);
  useEffect(() => { setOpen(false); }, [path]);
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setPct(h > 0 ? (window.scrollY / h) * 100 : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    if (path !== "/") { setActive(path.startsWith("/projects") ? "projects" : ""); return; }
    const ids = ["about", "skills", "projects", "dashboards", "experience", "education", "contact"];
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id === "dashboards" ? "projects" : e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
    ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [path]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);

  const toggle = () => {
    const t = theme === "dark" ? "light" : "dark";
    setTheme(t);
    document.documentElement.dataset.theme = t;
    try { localStorage.setItem("theme", t); } catch {}
  };

  return (
    <header className={`nav ${scrolled ? "scrolled" : ""}`}>
      <div className="wrap nav-in">
        <Link href="/" className="brand" aria-label={`${SITE.name} home`}>
          <span className="logo">{INITIALS}</span><span>{SITE.name}</span>
        </Link>
        <nav className={`nav-links ${open ? "open" : ""}`} id="primary-nav" aria-label="Primary">
          {LINKS.map((l) => (
            <Link key={l.id} href={l.href} className={`lnk ${active === l.id ? "on" : ""}`} aria-current={active === l.id ? "true" : undefined} onClick={() => setOpen(false)}>{l.label}</Link>
          ))}
          <div className="nav-tools">
            <Link href="/#contact" className="btn small" onClick={() => setOpen(false)}>Contact</Link>
          </div>
        </nav>
        <div className="nav-tools">
          <button className="icon-btn" onClick={toggle} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}>{theme === "dark" ? <Sun /> : <Moon />}</button>
          <button className="icon-btn burger" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="primary-nav" aria-label="Toggle menu">{open ? <Close /> : <Menu />}</button>
        </div>
      </div>
      <div className="progress" style={{ width: `${pct}%` }} aria-hidden />
    </header>
  );
}
