import { NextRequest } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { CACHE_TAGS } from "@/lib/cache";
import { requireAdminSession } from "@/lib/auth";
import { apiSuccess, handleRouteError } from "@/lib/api-response";
import { updateFaqSchema } from "@/lib/validators/faq";
import { deleteFaq, updateFaq } from "@/lib/services/faqs.service";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function PUT(request: NextRequest, context: RouteContext) {
  try {
    await requireAdminSession();
    const { id } = await context.params;
    const body = await request.json();
    const input = updateFaqSchema.parse(body);
    const updated = await updateFaq(id, input);

    revalidateTag(CACHE_TAGS.faqs);
    revalidatePath("/");

    return apiSuccess(updated);
  } catch (error) {
    return handleRouteError(error);
  }
}

export async function DELETE(_request: NextRequest, context: RouteContext) {
  try {
    await requireAdminSession();
    const { id } = await context.params;
    const result = await deleteFaq(id);

    revalidateTag(CACHE_TAGS.faqs);
    revalidatePath("/");

    return apiSuccess(result);
  } catch (error) {
    return handleRouteError(error);
  }
}
