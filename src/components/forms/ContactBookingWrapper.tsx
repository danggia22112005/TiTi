"use client";

import { useSearchParams } from "next/navigation";
import { BookingContactForm } from "@/components/forms/BookingContactForm";
import type { ServiceSummaryDTO } from "@/types";

export function ContactBookingWrapper({
  services,
}: {
  services: ServiceSummaryDTO[];
}) {
  const searchParams = useSearchParams();
  const defaultServiceId = searchParams.get("service") || "";

  return (
    <BookingContactForm
      key={defaultServiceId}
      services={services}
      defaultServiceId={defaultServiceId}
      source="CONTACT_PAGE"
    />
  );
}
