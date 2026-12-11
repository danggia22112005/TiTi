import { NextRequest } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { CACHE_TAGS } from "@/lib/cache";
import { getAdminSession, requireAdminSession } from "@/lib/auth";
import { apiPaginated, apiSuccess, handleRouteError } from "@/lib/api-response";
import { createCaseStudySchema } from "@/lib/validators/case-study";
import {
  createCaseStudy,
  listCaseStudies,
} from "@/lib/services/case-studies.service";
import { CASE_STUDY_STATUSES, type CaseStudyStatus } from "@/types";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const industry = searchParams.get("industry") || undefined;
    const serviceId = searchParams.get("serviceId") || undefined;
    const search = searchParams.get("search") || undefined;
    const featuredParam = searchParams.get("featured");
    const statusParam = searchParams.get("status");
    const includeAllParam = searchParams.get("includeAll") === "true";

    const page = Number.parseInt(searchParams.get("page") || "1", 10);
    const limit = Number.parseInt(searchParams.get("limit") || "10", 10);

    const featured =
      featuredParam === "true"
        ? true
        : featuredParam === "false"
          ? false
          : undefined;

    const session = await getAdminSession();
    const isAdmin = Boolean(session);

    let status: CaseStudyStatus | undefined;
    if (
      statusParam &&
      (CASE_STUDY_STATUSES as readonly string[]).includes(statusParam)
    ) {
      status = isAdmin ? (statusParam as CaseStudyStatus) : "PUBLISHED";
    }

    const result = await listCaseStudies({
      industry,
      serviceId,
      search,
      featured,
      status,
      includeAllStatuses: isAdmin && includeAllParam,
      page: Number.isNaN(page) ? 1 : page,
      limit: Number.isNaN(limit) ? 10 : limit,
    });

    return apiPaginated(result.data, result.meta);
  } catch (error) {
    return handleRouteError(error);
  }
}

export async function POST(request: NextRequest) {
  try {
    await requireAdminSession();
    const body = await request.json();
    const input = createCaseStudySchema.parse(body);
    const created = await createCaseStudy(input);

    revalidateTag(CACHE_TAGS.caseStudies);
    revalidatePath("/");
    revalidatePath("/case-studies");
    revalidatePath(`/case-studies/${created.slug}`);

    return apiSuccess(created, 201);
  } catch (error) {
    return handleRouteError(error);
  }
}
