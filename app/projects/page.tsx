import type { Metadata } from "next";
import { PROJECTS } from "@/lib/data";
import ProjectsGrid from "@/components/ProjectsGrid";

export const metadata: Metadata = { title: "Projects | Shravani Malpure" };

export default function ProjectsPage() {
  return (
    <section className="wrap section">
      <span className="kicker" style={{color:"var(--accent)",fontWeight:700,letterSpacing:".14em",textTransform:"uppercase",fontSize:".78rem"}}>Portfolio</span>
      <h1>Projects</h1>
      <p className="lead">
        Eleven end-to-end analytics projects covering SQL, Python, Excel and Power BI.
        Every project is built on <strong>synthetic or simulated data</strong>, so the results show
        method and technique, not facts about any real business.
      </p>
      <ProjectsGrid projects={PROJECTS} />
    </section>
  );
}
