import type { MetadataRoute } from "next";
import { PROJECTS, SITE } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/projects", ...PROJECTS.map((p) => `/projects/${p.slug}`)].map((p) => ({ url: `${SITE.siteUrl}${p}` }));
}
