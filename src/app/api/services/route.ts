import { NextRequest } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { CACHE_TAGS } from "@/lib/cache";
import { getAdminSession, requireAdminSession } from "@/lib/auth";
import { apiSuccess, handleRouteError } from "@/lib/api-response";
import { createServiceSchema } from "@/lib/validators/service";
import { createService, listServices } from "@/lib/services/services.service";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const featuredParam = searchParams.get("featured");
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

    const services = await listServices({ featured, includeUnpublished });
    return apiSuccess(services);
  } catch (error) {
    return handleRouteError(error);
  }
}

export async function POST(request: NextRequest) {
  try {
    await requireAdminSession();
    const body = await request.json();
    const input = createServiceSchema.parse(body);
    const created = await createService(input);

    revalidateTag(CACHE_TAGS.services);
    revalidatePath("/");
    revalidatePath("/services");
    revalidatePath("/contact");

    return apiSuccess(created, 201);
  } catch (error) {
    return handleRouteError(error);
  }
}
