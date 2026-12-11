import { NextRequest } from "next/server";
import { apiError, apiSuccess, handleRouteError } from "@/lib/api-response";
import { checkRateLimit } from "@/lib/rate-limit";
import { publicReviewSchema } from "@/lib/validators/testimonial";
import {
  createPublicReview,
  listTestimonials,
} from "@/lib/services/testimonials.service";

export async function GET() {
  try {
    const reviews = await listTestimonials({ includeUnpublished: false });
    return apiSuccess(reviews);
  } catch (error) {
    return handleRouteError(error);
  }
}

export async function POST(request: NextRequest) {
  try {
    const forwardedFor = request.headers.get("x-forwarded-for");
    const clientIp =
      forwardedFor?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "local";

    const rateCheck = checkRateLimit(`review:${clientIp}`, 5, 60_000);
    if (!rateCheck.allowed) {
      return apiError(
        429,
        "RATE_LIMITED",
        `Bạn gửi đánh giá quá nhanh. Vui lòng thử lại sau ${rateCheck.retryAfterSeconds} giây.`
      );
    }

    const body = await request.json();
    const input = publicReviewSchema.parse(body);
    const created = await createPublicReview(input);

    return apiSuccess(created, 201);
  } catch (error) {
    return handleRouteError(error);
  }
}
