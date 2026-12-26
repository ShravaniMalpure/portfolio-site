import site from "@/data/site.json";
import resume from "@/data/resume.json";
import projectsRaw from "@/data/projects.json";

export type ProjectImage = { src: string; caption: string };
export type Project = {
  num: string; slug: string; folder: string; title: string; category: string;
  summary: string; insight: string; highlights: string[]; tech: string[]; images: ProjectImage[];
  caveat: string; dataNote: string; status: string; repoName: string; liveDemo: string | null;
};

export const SITE = site;
export const RESUME = resume;
export const PROJECTS = projectsRaw as Project[];
export const RESUME_PDF = "/Shravani-Malpure-Data-Analyst-Resume.pdf";
export const INITIALS = site.name.split(" ").map((w) => w[0]).join("");

export function repoUrl(p: Project) {
  return `https://github.com/${SITE.githubUsername}/${p.repoName}`;
}
