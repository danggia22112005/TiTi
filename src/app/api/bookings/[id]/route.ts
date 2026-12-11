import { NextRequest } from "next/server";
import { requireAdminSession } from "@/lib/auth";
import { apiSuccess, handleRouteError } from "@/lib/api-response";
import { updateBookingSchema } from "@/lib/validators/booking";
import {
  deleteBooking,
  getBookingById,
  updateBooking,
} from "@/lib/services/bookings.service";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(_request: NextRequest, context: RouteContext) {
  try {
    await requireAdminSession();
    const { id } = await context.params;
    const item = await getBookingById(id);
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
    const input = updateBookingSchema.parse(body);
    const updated = await updateBooking(id, input);
    return apiSuccess(updated);
  } catch (error) {
    return handleRouteError(error);
  }
}

export async function DELETE(_request: NextRequest, context: RouteContext) {
  try {
    await requireAdminSession();
    const { id } = await context.params;
    const result = await deleteBooking(id);
    return apiSuccess(result);
  } catch (error) {
    return handleRouteError(error);
  }
}
