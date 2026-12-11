import {
  getCachedApprovedTestimonials,
  getCachedFeaturedCaseStudies,
  getCachedFeaturedServices,
  getCachedPublishedFaqs,
} from "@/lib/cache";
import { HeroSection } from "@/components/sections/HeroSection";
import { TrustMetricsSection } from "@/components/sections/TrustMetricsSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { CaseStudiesSection } from "@/components/sections/CaseStudiesSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { BookingCtaSection } from "@/components/sections/BookingCtaSection";

export const revalidate = 300;

export default async function HomePage() {
  const [services, caseStudiesResult, testimonials, faqs] = await Promise.all([
    getCachedFeaturedServices(),
    getCachedFeaturedCaseStudies(),
    getCachedApprovedTestimonials(),
    getCachedPublishedFaqs(),
  ]);

  const serviceSummaries = services.map((s) => ({
    id: s.id,
    slug: s.slug,
    title: s.title,
  }));

  return (
    <>
      <HeroSection />
      <TrustMetricsSection />
      <ServicesSection services={services} />
      <CaseStudiesSection caseStudies={caseStudiesResult.data} />
      <ProcessSection />
      <TestimonialsSection testimonials={testimonials} />
      <FaqSection faqs={faqs} />
      <BookingCtaSection services={serviceSummaries} />
    </>
  );
}
