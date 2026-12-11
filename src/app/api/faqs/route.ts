import { NextRequest } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { CACHE_TAGS } from "@/lib/cache";
import { getAdminSession, requireAdminSession } from "@/lib/auth";
import { apiSuccess, handleRouteError } from "@/lib/api-response";
import { createFaqSchema } from "@/lib/validators/faq";
import { createFaq, listFaqs } from "@/lib/services/faqs.service";
import { FAQ_CATEGORIES, type FaqCategory } from "@/types";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const categoryParam = searchParams.get("category");
    const includeUnpublishedParam = searchParams.get("includeUnpublished") === "true";

    let includeUnpublished = false;
    if (includeUnpublishedParam) {
      const session = await getAdminSession();
      includeUnpublished = Boolean(session);
    }

    const category =
      categoryParam &&
      (FAQ_CATEGORIES as readonly string[]).includes(categoryParam)
        ? (categoryParam as FaqCategory)
        : undefined;

    const faqs = await listFaqs({ category, includeUnpublished });
    return apiSuccess(faqs);
  } catch (error) {
    return handleRouteError(error);
  }
}

export async function POST(request: NextRequest) {
  try {
    await requireAdminSession();
    const body = await request.json();
    const input = createFaqSchema.parse(body);
    const created = await createFaq(input);

    revalidateTag(CACHE_TAGS.faqs);
    revalidatePath("/");

    return apiSuccess(created, 201);
  } catch (error) {
    return handleRouteError(error);
  }
}
