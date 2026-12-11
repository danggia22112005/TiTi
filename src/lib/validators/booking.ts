import { z } from "zod";
import { BOOKING_STATUSES, BOOKING_TYPES, BUDGET_RANGES } from "@/types";
import { optionalUrlOrPathSchema } from "./common";

export const createBookingSchema = z
  .object({
    type: z.enum(BOOKING_TYPES).default("DISCOVERY_CALL"),
    fullName: z.string().trim().min(2, "Họ tên tối thiểu 2 ký tự").max(120),
    email: z.string().trim().email("Email không hợp lệ").toLowerCase(),
    phone: z
      .union([z.string().trim().max(40), z.null()])
      .optional()
      .transform((v) => (v === "" ? null : v)),
    companyOrBrand: z
      .union([z.string().trim().max(120), z.null()])
      .optional()
      .transform((v) => (v === "" ? null : v)),
    websiteOrSocialUrl: optionalUrlOrPathSchema,
    serviceInterestId: z
      .union([z.string().trim().min(1), z.literal(""), z.null()])
      .optional()
      .transform((v) => (v === "" ? null : v)),
    budgetRange: z
      .union([z.enum(BUDGET_RANGES), z.literal(""), z.null()])
      .optional()
      .transform((v) => (v === "" ? null : v)),
    preferredDate: z
      .union([z.string().datetime({ offset: true }), z.literal(""), z.null()])
      .optional()
      .transform((v) => (v ? new Date(v) : null)),
    timezone: z
      .union([z.string().trim().max(80), z.null()])
      .optional()
      .transform((v) => (v === "" ? null : v)),
    message: z
      .string()
      .trim()
      .min(10, "Vui lòng mô tả mục tiêu ít nhất 10 ký tự")
      .max(2000),
    source: z.string().trim().max(60).default("WEBSITE_FORM"),
    websiteHp: z.string().optional(),
  })
  .superRefine((data, ctx) => {
    if (
      data.type === "DISCOVERY_CALL" &&
      data.preferredDate &&
      data.preferredDate.getTime() < Date.now() - 5 * 60 * 1000
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["preferredDate"],
        message: "Thời gian đặt lịch phải ở tương lai",
      });
    }
  });

export const updateBookingSchema = z.object({
  status: z.enum(BOOKING_STATUSES).optional(),
  preferredDate: z
    .union([z.string().datetime({ offset: true }), z.literal(""), z.null()])
    .optional()
    .transform((v) => (v === "" ? null : v ? new Date(v) : v)),
  timezone: z
    .union([z.string().trim().max(80), z.null()])
    .optional()
    .transform((v) => (v === "" ? null : v)),
  adminNotes: z
    .union([z.string().trim().max(4000), z.null()])
    .optional()
    .transform((v) => (v === "" ? null : v)),
});

export type CreateBookingInput = z.infer<typeof createBookingSchema>;
export type UpdateBookingInput = z.infer<typeof updateBookingSchema>;
