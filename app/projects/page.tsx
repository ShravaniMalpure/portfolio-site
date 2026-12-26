import type { Metadata } from "next";
import { PROJECTS } from "@/lib/data";
import ProjectsGrid from "@/components/ProjectsGrid";

export const metadata: Metadata = {
  title: "Projects",
  description: "Data analytics projects in SQL, Python, Excel and Power BI, each with charts, key insights and source code.",
};

export default function ProjectsPage() {
  return (
    <section className="wrap section">
      <span className="kicker">Portfolio</span>
      <h1>Projects</h1>
      <p className="lead narrow">
        {PROJECTS.length} end-to-end analytics projects in SQL, Python, Excel and Power BI, each with charts,
        a key insight and source code. All use <strong>synthetic or simulated data</strong>, so results show
        method and technique, not facts about any real business.
      </p>
      <ProjectsGrid projects={PROJECTS} />
    </section>
  );
}
