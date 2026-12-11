import { NextRequest } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { getAdminSession, requireAdminSession } from "@/lib/auth";
import { apiSuccess, handleRouteError } from "@/lib/api-response";
import { CACHE_TAGS } from "@/lib/cache";
import { createTestimonialSchema } from "@/lib/validators/testimonial";
import {
  createTestimonial,
  listTestimonials,
} from "@/lib/services/testimonials.service";
import { REVIEW_STATUSES, type ReviewStatus } from "@/types";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const featuredParam = searchParams.get("featured");
    const caseStudyId = searchParams.get("caseStudyId") || undefined;
    const statusParam = searchParams.get("status");
    const includeUnpublishedParam =
      searchParams.get("includeUnpublished") === "true";

    const session = await getAdminSession();
    const isAdmin = Boolean(session);

    const includeUnpublished = isAdmin && (includeUnpublishedParam || Boolean(statusParam));

    const status =
      isAdmin &&
      statusParam &&
      (REVIEW_STATUSES as readonly string[]).includes(statusParam)
        ? (statusParam as ReviewStatus)
        : undefined;

    const featured =
      featuredParam === "true"
        ? true
        : featuredParam === "false"
          ? false
          : undefined;

    const testimonials = await listTestimonials({
      featured,
      caseStudyId,
      status,
      includeUnpublished,
    });

    return apiSuccess(testimonials);
  } catch (error) {
    return handleRouteError(error);
  }
}

export async function POST(request: NextRequest) {
  try {
    await requireAdminSession();
    const body = await request.json();
    const input = createTestimonialSchema.parse(body);
    const created = await createTestimonial(input);

    revalidateTag(CACHE_TAGS.testimonials);
    revalidatePath("/");
    revalidatePath("/case-studies");
    revalidatePath("/contact");

    return apiSuccess(created, 201);
  } catch (error) {
    return handleRouteError(error);
  }
}
