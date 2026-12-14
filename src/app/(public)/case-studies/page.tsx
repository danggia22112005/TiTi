import type { Metadata } from "next";
import {
  getCachedPublishedCaseStudies,
  getCachedPublishedServices,
} from "@/lib/cache";
import { CaseStudiesExplorer } from "@/components/case-studies/CaseStudiesExplorer";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Case Studies — TiTi Studio",
  description:
    "Explore verified growth projects with real revenue, CTR, and organic reach numbers from TiTi Studio clients.",
};

export default async function CaseStudiesPage() {
  const [caseStudiesResult, services] = await Promise.all([
    getCachedPublishedCaseStudies(),
    getCachedPublishedServices(),
  ]);

  const industries = Array.from(
    new Set(caseStudiesResult.data.map((cs) => cs.industry))
  );

  const serviceSummaries = services.map((s) => ({
    id: s.id,
    slug: s.slug,
    title: s.title,
  }));

  return (
    <div className="bg-[#070709] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <CaseStudiesExplorer
          initialCaseStudies={caseStudiesResult.data}
          industries={industries}
          services={serviceSummaries}
        />
      </div>
    </div>
  );
}
