import { listFaqs } from "@/lib/services/faqs.service";
import { FaqsManager } from "@/components/admin/FaqsManager";

export const dynamic = "force-dynamic";

export default async function AdminFaqsPage() {
  const faqs = await listFaqs({ includeUnpublished: true });
  return <FaqsManager initialFaqs={faqs} />;
}
