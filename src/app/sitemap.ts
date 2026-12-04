import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { universities } from "@/data/universities";
import { countries, countryPath } from "@/data/countries";
import { courses } from "@/data/courses";
import { blogs } from "@/data/blogs";

export default function sitemap(): MetadataRoute.Sitemap {
  const u = (path: string, priority = 0.7, lastModified?: string): MetadataRoute.Sitemap[number] => ({
    url: `${site.url}${path}`,
    priority,
    changeFrequency: "weekly",
    ...(lastModified ? { lastModified } : {}),
  });
  return [
    u("/", 1),
    ...["/universities", "/countries", "/courses", "/services", "/blogs", "/about", "/contact", "/gallery", "/tools/neet-eligibility", "/tools/cost-calculator", "/compare", "/mbbs-india-vs-abroad", "/parents-corner"].map((p) => u(p, 0.8)),
    ...["/privacy-policy", "/cookie-policy", "/terms", "/disclaimer", "/credits"].map((p) => u(p, 0.2)),
    ...universities.map((x) => u(`/universities/${x.slug}`, x.placeholder ? 0.5 : 0.9)),
    ...countries.map((c) => u(countryPath(c.slug), 0.9)),
    ...courses.map((c) => u(`/courses/${c.slug}`, 0.7)),
    ...blogs.map((b) => u(`/blogs/${b.slug}`, 0.6, b.date)),
  ];
}
