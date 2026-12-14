import type { Metadata } from "next";
import { getCachedPublishedServices } from "@/lib/cache";
import { ServicesPageContent } from "@/components/services/ServicesPageContent";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Services — TiTi Studio",
  description:
    "Explore TiTi Studio's content strategy, high-retention video production, thumbnail optimization, and conversion funnel services.",
};

export default async function ServicesPage() {
  const services = await getCachedPublishedServices();

  return <ServicesPageContent services={services} />;
}
