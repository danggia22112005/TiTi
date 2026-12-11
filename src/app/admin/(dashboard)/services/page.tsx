import { listServices } from "@/lib/services/services.service";
import { ServicesManager } from "@/components/admin/ServicesManager";

export const dynamic = "force-dynamic";

export default async function AdminServicesPage() {
  const services = await listServices({ includeUnpublished: true });
  return <ServicesManager initialServices={services} />;
}
