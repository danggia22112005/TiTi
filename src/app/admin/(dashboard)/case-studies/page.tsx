import { listCaseStudies } from "@/lib/services/case-studies.service";
import { listServices } from "@/lib/services/services.service";
import { CaseStudiesManager } from "@/components/admin/CaseStudiesManager";

export const dynamic = "force-dynamic";

export default async function AdminCaseStudiesPage() {
  const [csResult, services] = await Promise.all([
    listCaseStudies({ includeAllStatuses: true, limit: 50 }),
    listServices({ includeUnpublished: true }),
  ]);

  return (
    <CaseStudiesManager
      initialCaseStudies={csResult.data}
      services={services.map((s) => ({
        id: s.id,
        slug: s.slug,
        title: s.title,
      }))}
    />
  );
}
