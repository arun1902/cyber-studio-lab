import type { MetadataRoute } from "next";
import { articleHref, articles } from "@/data/articles";
import { courses } from "@/data/courses";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/courses",
    "/about",
    "/contact",
    "/privacy-policy",
    "/terms",
    "/blog",
    "/tutorials",
    "/videos",
    "/tips",
    "/labs",
    "/services",
    "/topics",
  ];
  const pages = staticRoutes.map((path) => ({
    url: `${site.url}${path || "/"}`,
    lastModified: "2026-03-17",
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : path.startsWith("/courses") ? 0.9 : 0.6,
  }));
  const coursePages = courses.map((course) => ({
    url: `${site.url}/courses/${course.slug}`,
    lastModified: "2026-03-17",
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }));
  const posts = articles.map((article) => ({
    url: `${site.url}${articleHref(article)}`,
    lastModified: article.publishedAt,
    changeFrequency: "monthly" as const,
    priority: 0.4,
  }));
  return [...pages, ...coursePages, ...posts];
}
