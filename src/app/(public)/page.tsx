import { listServices } from "@/lib/services/services.service";
import { listCaseStudies } from "@/lib/services/case-studies.service";
import { listTestimonials } from "@/lib/services/testimonials.service";
import { listFaqs } from "@/lib/services/faqs.service";
import { HeroSection } from "@/components/sections/HeroSection";
import { TrustMetricsSection } from "@/components/sections/TrustMetricsSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { CaseStudiesSection } from "@/components/sections/CaseStudiesSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { BookingCtaSection } from "@/components/sections/BookingCtaSection";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [services, caseStudiesResult, testimonials, faqs] = await Promise.all([
    listServices({ featured: true }),
    listCaseStudies({ featured: true, limit: 4 }),
    listTestimonials({ featured: true }),
    listFaqs(),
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
