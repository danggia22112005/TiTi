import { listTestimonials } from "@/lib/services/testimonials.service";
import { listCaseStudies } from "@/lib/services/case-studies.service";
import { TestimonialsManager } from "@/components/admin/TestimonialsManager";

export const dynamic = "force-dynamic";

export default async function AdminTestimonialsPage() {
  const [testimonials, csResult] = await Promise.all([
    listTestimonials({ includeUnpublished: true }),
    listCaseStudies({ includeAllStatuses: true, limit: 50 }),
  ]);

  return (
    <TestimonialsManager
      initialTestimonials={testimonials}
      caseStudyOptions={csResult.data.map((cs) => ({
        id: cs.id,
        title: cs.title,
      }))}
    />
  );
}
