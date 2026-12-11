import { NextRequest } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { CACHE_TAGS } from "@/lib/cache";
import { getAdminSession, requireAdminSession } from "@/lib/auth";
import { apiSuccess, handleRouteError } from "@/lib/api-response";
import { updateCaseStudySchema } from "@/lib/validators/case-study";
import {
  deleteCaseStudy,
  getCaseStudyByIdOrSlug,
  updateCaseStudy,
} from "@/lib/services/case-studies.service";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(_request: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params;
    const session = await getAdminSession();
    const item = await getCaseStudyByIdOrSlug(id, Boolean(session));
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
    const input = updateCaseStudySchema.parse(body);
    const updated = await updateCaseStudy(id, input);

    revalidateTag(CACHE_TAGS.caseStudies);
    revalidatePath("/");
    revalidatePath("/case-studies");
    revalidatePath(`/case-studies/${updated.slug}`);

    return apiSuccess(updated);
  } catch (error) {
    return handleRouteError(error);
  }
}

export async function DELETE(_request: NextRequest, context: RouteContext) {
  try {
    await requireAdminSession();
    const { id } = await context.params;
    const result = await deleteCaseStudy(id);

    revalidateTag(CACHE_TAGS.caseStudies);
    revalidatePath("/");
    revalidatePath("/case-studies");

    return apiSuccess(result);
  } catch (error) {
    return handleRouteError(error);
  }
}
