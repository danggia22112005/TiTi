import type { Metadata } from "next";
import { getCachedPublishedServices } from "@/lib/cache";
import { ContactPageContent } from "@/components/contact/ContactPageContent";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Book a Discovery Call, Contact & Reviews — TiTi Studio",
  description:
    "Book a 1-on-1 Discovery Call, send a contact inquiry, or share your verified review with TiTi Studio.",
};

export default async function ContactPage() {
  const services = await getCachedPublishedServices();

  const serviceSummaries = services.map((s) => ({
    id: s.id,
    slug: s.slug,
    title: s.title,
  }));

  return <ContactPageContent services={serviceSummaries} />;
}
