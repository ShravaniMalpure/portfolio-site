"use client";
import { useState } from "react";
import type { Project } from "@/lib/data";
import ProjectCard from "./ProjectCard";

export default function ProjectsGrid({ projects }: { projects: Project[] }) {
  const cats = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];
  const [cat, setCat] = useState("All");
  const shown = cat === "All" ? projects : projects.filter((p) => p.category === cat);
  return (
    <>
      <div className="filters" role="group" aria-label="Filter projects by category">
        {cats.map((c) => (
          <button key={c} type="button" aria-pressed={c === cat} className={c === cat ? "chip on" : "chip"} onClick={() => setCat(c)}>{c}</button>
        ))}
      </div>
      <div className="grid">
        {shown.map((p) => <ProjectCard key={p.slug} p={p} level={2} />)}
      </div>
    </>
  );
}
