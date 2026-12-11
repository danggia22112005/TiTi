import { requireAdminSession } from "@/lib/auth";
import { apiSuccess, handleRouteError } from "@/lib/api-response";
import { getAdminDashboardStats } from "@/lib/services/admin-stats.service";

export async function GET() {
  try {
    await requireAdminSession();
    const stats = await getAdminDashboardStats();
    return apiSuccess(stats);
  } catch (error) {
    return handleRouteError(error);
  }
}
