import { requireAdminSession } from "@/lib/auth";
import { apiSuccess, handleRouteError } from "@/lib/api-response";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const session = await requireAdminSession();
    return apiSuccess({
      user: {
        id: session.sub,
        email: session.email,
        name: session.name,
        role: session.role,
      },
    });
  } catch (error) {
    return handleRouteError(error);
  }
}
