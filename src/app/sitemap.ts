import type { MetadataRoute } from "next";
import { listCaseStudies } from "@/lib/services/case-studies.service";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified: new Date(), priority: 1.0 },
    { url: `${baseUrl}/services`, lastModified: new Date(), priority: 0.9 },
    { url: `${baseUrl}/case-studies`, lastModified: new Date(), priority: 0.9 },
    { url: `${baseUrl}/contact`, lastModified: new Date(), priority: 0.8 },
  ];

  try {
    const csResult = await listCaseStudies({ limit: 50 });
    const caseStudyRoutes: MetadataRoute.Sitemap = csResult.data.map((cs) => ({
      url: `${baseUrl}/case-studies/${cs.slug}`,
      lastModified: new Date(cs.updatedAt),
      priority: 0.8,
    }));
    return [...staticRoutes, ...caseStudyRoutes];
  } catch {
    return staticRoutes;
  }
}
