import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { AppError } from "@/lib/api-response";
import { sendBookingEmails } from "@/lib/email";
import type {
  BookingInquiryDTO,
  BookingStatus,
  BookingType,
  BudgetRange,
  PaginationMeta,
} from "@/types";
import type {
  CreateBookingInput,
  UpdateBookingInput,
} from "@/lib/validators/booking";

const bookingInclude = {
  serviceInterest: {
    select: { id: true, slug: true, title: true },
  },
} satisfies Prisma.BookingInquiryInclude;

type BookingWithRelations = Prisma.BookingInquiryGetPayload<{
  include: typeof bookingInclude;
}>;

export function toBookingDTO(row: BookingWithRelations): BookingInquiryDTO {
  return {
    id: row.id,
    type: row.type as BookingType,
    fullName: row.fullName,
    email: row.email,
    phone: row.phone,
    companyOrBrand: row.companyOrBrand,
    websiteOrSocialUrl: row.websiteOrSocialUrl,
    serviceInterestId: row.serviceInterestId,
    serviceInterest: row.serviceInterest
      ? {
          id: row.serviceInterest.id,
          slug: row.serviceInterest.slug,
          title: row.serviceInterest.title,
        }
      : null,
    budgetRange: (row.budgetRange as BudgetRange | null) ?? null,
    preferredDate: row.preferredDate ? row.preferredDate.toISOString() : null,
    timezone: row.timezone,
    message: row.message,
    status: row.status as BookingStatus,
    adminNotes: row.adminNotes,
    source: row.source,
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
  };
}

export async function createBooking(input: CreateBookingInput) {
  if (input.websiteHp && input.websiteHp.trim().length > 0) {
    throw new AppError(400, "VALIDATION_ERROR", "Spam submission detected");
  }

  const row = await prisma.bookingInquiry.create({
    data: {
      type: input.type,
      fullName: input.fullName,
      email: input.email,
      phone: input.phone ?? null,
      companyOrBrand: input.companyOrBrand ?? null,
      websiteOrSocialUrl: input.websiteOrSocialUrl ?? null,
      serviceInterestId: input.serviceInterestId ?? null,
      budgetRange: input.budgetRange ?? null,
      preferredDate: input.preferredDate ?? null,
      timezone: input.timezone ?? null,
      message: input.message,
      status: "NEW",
      source: input.source,
    },
    include: bookingInclude,
  });

  const emailResult = await sendBookingEmails({
    id: row.id,
    type: row.type as BookingType,
    fullName: row.fullName,
    email: row.email,
    phone: row.phone,
    companyOrBrand: row.companyOrBrand,
    websiteOrSocialUrl: row.websiteOrSocialUrl,
    serviceTitle: row.serviceInterest?.title ?? null,
    budgetRange: row.budgetRange,
    preferredDate: row.preferredDate ? row.preferredDate.toISOString() : null,
    timezone: row.timezone,
    message: row.message,
  });

  return {
    id: row.id,
    type: row.type as BookingType,
    status: row.status as BookingStatus,
    emailSent: emailResult.userEmailSent,
    createdAt: row.createdAt.toISOString(),
  };
}

export async function listBookings(options?: {
  status?: BookingStatus;
  type?: BookingType;
  search?: string;
  page?: number;
  limit?: number;
}): Promise<{ data: BookingInquiryDTO[]; meta: PaginationMeta }> {
  const page = Math.max(1, options?.page ?? 1);
  const limit = Math.min(50, Math.max(1, options?.limit ?? 20));
  const skip = (page - 1) * limit;

  const where: Prisma.BookingInquiryWhereInput = {};
  if (options?.status) where.status = options.status;
  if (options?.type) where.type = options.type;
  if (options?.search && options.search.trim().length > 0) {
    const q = options.search.trim();
    where.OR = [
      { fullName: { contains: q } },
      { email: { contains: q } },
      { companyOrBrand: { contains: q } },
      { message: { contains: q } },
    ];
  }

  const [rows, total] = await Promise.all([
    prisma.bookingInquiry.findMany({
      where,
      include: bookingInclude,
      orderBy: { createdAt: "desc" },
      skip,
      take: limit,
    }),
    prisma.bookingInquiry.count({ where }),
  ]);

  return {
    data: rows.map(toBookingDTO),
    meta: {
      page,
      limit,
      total,
      totalPages: Math.max(1, Math.ceil(total / limit)),
    },
  };
}

export async function getBookingById(id: string): Promise<BookingInquiryDTO> {
  const row = await prisma.bookingInquiry.findUnique({
    where: { id },
    include: bookingInclude,
  });

  if (!row) {
    throw new AppError(404, "NOT_FOUND", "Booking inquiry not found");
  }

  return toBookingDTO(row);
}

export async function updateBooking(
  id: string,
  input: UpdateBookingInput
): Promise<BookingInquiryDTO> {
  const existing = await prisma.bookingInquiry.findUnique({ where: { id } });
  if (!existing) {
    throw new AppError(404, "NOT_FOUND", "Booking inquiry not found");
  }

  const data: Prisma.BookingInquiryUpdateInput = {};
  if (input.status !== undefined) data.status = input.status;
  if (input.preferredDate !== undefined) data.preferredDate = input.preferredDate;
  if (input.timezone !== undefined) data.timezone = input.timezone;
  if (input.adminNotes !== undefined) data.adminNotes = input.adminNotes;

  const updated = await prisma.bookingInquiry.update({
    where: { id },
    data,
    include: bookingInclude,
  });

  return toBookingDTO(updated);
}

export async function deleteBooking(
  id: string
): Promise<{ id: string; deleted: true }> {
  const existing = await prisma.bookingInquiry.findUnique({ where: { id } });
  if (!existing) {
    throw new AppError(404, "NOT_FOUND", "Booking inquiry not found");
  }

  await prisma.bookingInquiry.delete({ where: { id } });
  return { id, deleted: true };
}
