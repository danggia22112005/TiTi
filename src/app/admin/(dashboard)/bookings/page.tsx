import { listBookings } from "@/lib/services/bookings.service";
import { LeadsManager } from "@/components/admin/LeadsManager";

export const dynamic = "force-dynamic";

export default async function AdminBookingsPage() {
  const result = await listBookings({ limit: 50 });
  return <LeadsManager initialBookings={result.data} />;
}
