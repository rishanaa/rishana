import type { MetadataRoute } from "next";
import { recentProjects } from "./projects";
import { siteUrl } from "./site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/work", "/web-design-uae", "/design-engineering", ...recentProjects.map(({ slug }) => `/work/${slug}`)];
  return paths.map((path) => ({ url: new URL(path, siteUrl).href }));
}
