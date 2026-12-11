import { unstable_cache } from "next/cache";
import { listServices } from "@/lib/services/services.service";
import {
  getCaseStudyByIdOrSlug,
  listCaseStudies,
} from "@/lib/services/case-studies.service";
import { listTestimonials } from "@/lib/services/testimonials.service";
import { listFaqs } from "@/lib/services/faqs.service";

export const CACHE_TAGS = {
  services: "services",
  caseStudies: "case-studies",
  testimonials: "testimonials",
  faqs: "faqs",
} as const;

const DEFAULT_REVALIDATE_SECONDS = 300; // 5 minutes (invalidated instantly on Admin updates)

export const getCachedFeaturedServices = unstable_cache(
  async () => listServices({ featured: true }),
  ["public-featured-services"],
  { revalidate: DEFAULT_REVALIDATE_SECONDS, tags: [CACHE_TAGS.services] }
);

export const getCachedPublishedServices = unstable_cache(
  async () => listServices(),
  ["public-published-services"],
  { revalidate: DEFAULT_REVALIDATE_SECONDS, tags: [CACHE_TAGS.services] }
);

export const getCachedFeaturedCaseStudies = unstable_cache(
  async () => listCaseStudies({ featured: true, limit: 4 }),
  ["public-featured-case-studies"],
  { revalidate: DEFAULT_REVALIDATE_SECONDS, tags: [CACHE_TAGS.caseStudies] }
);

export const getCachedPublishedCaseStudies = unstable_cache(
  async () => listCaseStudies({ limit: 24 }),
  ["public-published-case-studies"],
  { revalidate: DEFAULT_REVALIDATE_SECONDS, tags: [CACHE_TAGS.caseStudies] }
);

export async function getCachedCaseStudyBySlug(slug: string) {
  const fn = unstable_cache(
    async () => getCaseStudyByIdOrSlug(slug),
    ["public-case-study-detail", slug],
    {
      revalidate: DEFAULT_REVALIDATE_SECONDS,
      tags: [CACHE_TAGS.caseStudies, CACHE_TAGS.testimonials],
    }
  );
  return fn();
}

export const getCachedApprovedTestimonials = unstable_cache(
  async () => listTestimonials({ featured: true }),
  ["public-approved-testimonials"],
  { revalidate: DEFAULT_REVALIDATE_SECONDS, tags: [CACHE_TAGS.testimonials] }
);

export const getCachedPublishedFaqs = unstable_cache(
  async () => listFaqs(),
  ["public-published-faqs"],
  { revalidate: DEFAULT_REVALIDATE_SECONDS, tags: [CACHE_TAGS.faqs] }
);
