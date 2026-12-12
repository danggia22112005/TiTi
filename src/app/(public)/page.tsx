import {
  getCachedApprovedTestimonials,
  getCachedFeaturedCaseStudies,
  getCachedFeaturedServices,
  getCachedPublishedFaqs,
} from "@/lib/cache";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProblemSection } from "@/components/sections/ProblemSection";
import { FixSection } from "@/components/sections/FixSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { SystemRunsSection } from "@/components/sections/SystemRunsSection";
import { CaseStudiesSection } from "@/components/sections/CaseStudiesSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { GuaranteeBannerSection } from "@/components/sections/GuaranteeBannerSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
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
      <ProblemSection />
      <FixSection />
      <ServicesSection services={services} />
      <SystemRunsSection />
      <CaseStudiesSection caseStudies={caseStudiesResult.data} />
      <TestimonialsSection testimonials={testimonials} />
      <GuaranteeBannerSection />
      <FaqSection faqs={faqs} />
      <FinalCtaSection />
      <BookingCtaSection services={serviceSummaries} />
    </>
  );
}
