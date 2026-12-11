import { NextRequest } from "next/server";
import { revalidatePath } from "next/cache";
import { getAdminSession, requireAdminSession } from "@/lib/auth";
import { apiSuccess, handleRouteError } from "@/lib/api-response";
import { createTestimonialSchema } from "@/lib/validators/testimonial";
import {
  createTestimonial,
  listTestimonials,
} from "@/lib/services/testimonials.service";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const featuredParam = searchParams.get("featured");
    const caseStudyId = searchParams.get("caseStudyId") || undefined;
    const includeUnpublishedParam = searchParams.get("includeUnpublished") === "true";

    let includeUnpublished = false;
    if (includeUnpublishedParam) {
      const session = await getAdminSession();
      includeUnpublished = Boolean(session);
    }

    const featured =
      featuredParam === "true"
        ? true
        : featuredParam === "false"
          ? false
          : undefined;

    const testimonials = await listTestimonials({
      featured,
      caseStudyId,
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

    revalidatePath("/");
    revalidatePath("/case-studies");

    return apiSuccess(created, 201);
  } catch (error) {
    return handleRouteError(error);
  }
}
