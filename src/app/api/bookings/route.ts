import { NextRequest } from "next/server";
import { requireAdminSession } from "@/lib/auth";
import {
  apiError,
  apiPaginated,
  apiSuccess,
  handleRouteError,
} from "@/lib/api-response";
import { checkRateLimit } from "@/lib/rate-limit";
import { createBookingSchema } from "@/lib/validators/booking";
import { createBooking, listBookings } from "@/lib/services/bookings.service";
import {
  BOOKING_STATUSES,
  BOOKING_TYPES,
  type BookingStatus,
  type BookingType,
} from "@/types";

export async function GET(request: NextRequest) {
  try {
    await requireAdminSession();
    const { searchParams } = new URL(request.url);
    const statusParam = searchParams.get("status");
    const typeParam = searchParams.get("type");
    const search = searchParams.get("search") || undefined;
    const page = Number.parseInt(searchParams.get("page") || "1", 10);
    const limit = Number.parseInt(searchParams.get("limit") || "20", 10);

    const status =
      statusParam && (BOOKING_STATUSES as readonly string[]).includes(statusParam)
        ? (statusParam as BookingStatus)
        : undefined;

    const type =
      typeParam && (BOOKING_TYPES as readonly string[]).includes(typeParam)
        ? (typeParam as BookingType)
        : undefined;

    const result = await listBookings({
      status,
      type,
      search,
      page: Number.isNaN(page) ? 1 : page,
      limit: Number.isNaN(limit) ? 20 : limit,
    });

    return apiPaginated(result.data, result.meta);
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

    const rateCheck = checkRateLimit(`booking:${clientIp}`, 10, 60_000);
    if (!rateCheck.allowed) {
      return apiError(
        429,
        "RATE_LIMITED",
        `Quá nhiều yêu cầu. Vui lòng thử lại sau ${rateCheck.retryAfterSeconds} giây.`
      );
    }

    const body = await request.json();
    const input = createBookingSchema.parse(body);
    const created = await createBooking(input);

    return apiSuccess(created, 201);
  } catch (error) {
    return handleRouteError(error);
  }
}
