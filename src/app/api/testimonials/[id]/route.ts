import { NextRequest } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { getAdminSession, requireAdminSession } from "@/lib/auth";
import { apiSuccess, handleRouteError } from "@/lib/api-response";
import { CACHE_TAGS } from "@/lib/cache";
import { updateTestimonialSchema } from "@/lib/validators/testimonial";
import {
  deleteTestimonial,
  getTestimonialById,
  updateTestimonial,
} from "@/lib/services/testimonials.service";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(_request: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params;
    const session = await getAdminSession();
    const item = await getTestimonialById(id, Boolean(session));
    return apiSuccess(item);
  } catch (error) {
    return handleRouteError(error);
  }
}

export async function PUT(request: NextRequest, context: RouteContext) {
  try {
    await requireAdminSession();
    const { id } = await context.params;
    const body = await request.json();
    const input = updateTestimonialSchema.parse(body);
    const updated = await updateTestimonial(id, input);

    revalidateTag(CACHE_TAGS.testimonials);
    revalidatePath("/");
    revalidatePath("/case-studies");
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
    const result = await deleteTestimonial(id);

    revalidateTag(CACHE_TAGS.testimonials);
    revalidatePath("/");
    revalidatePath("/case-studies");
    revalidatePath("/contact");

    return apiSuccess(result);
  } catch (error) {
    return handleRouteError(error);
  }
}
