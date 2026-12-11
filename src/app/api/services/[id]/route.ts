import { NextRequest } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { CACHE_TAGS } from "@/lib/cache";
import { getAdminSession, requireAdminSession } from "@/lib/auth";
import { apiSuccess, handleRouteError } from "@/lib/api-response";
import { updateServiceSchema } from "@/lib/validators/service";
import {
  deleteService,
  getServiceByIdOrSlug,
  updateService,
} from "@/lib/services/services.service";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(_request: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params;
    const session = await getAdminSession();
    const service = await getServiceByIdOrSlug(id, Boolean(session));
    return apiSuccess(service);
  } catch (error) {
    return handleRouteError(error);
  }
}

export async function PUT(request: NextRequest, context: RouteContext) {
  try {
    await requireAdminSession();
    const { id } = await context.params;
    const body = await request.json();
    const input = updateServiceSchema.parse(body);
    const updated = await updateService(id, input);

    revalidateTag(CACHE_TAGS.services);
    revalidatePath("/");
    revalidatePath("/services");
    revalidatePath("/contact");

    return apiSuccess(updated);
  } catch (error) {
    return handleRouteError(error);
  }
}

export async function DELETE(_request: NextRequest, context: RouteContext) {
  try {
    await requireAdminSession();
    const { id } = await context.params;
    const result = await deleteService(id);

    revalidateTag(CACHE_TAGS.services);
    revalidatePath("/");
    revalidatePath("/services");
    revalidatePath("/contact");

    return apiSuccess(result);
  } catch (error) {
    return handleRouteError(error);
  }
}
