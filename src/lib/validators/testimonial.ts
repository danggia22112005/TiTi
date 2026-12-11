import { z } from "zod";
import { REVIEW_STATUSES } from "@/types";
import { optionalUrlOrPathSchema } from "./common";

export const createTestimonialSchema = z.object({
  authorName: z.string().trim().min(2, "Tên tác giả tối thiểu 2 ký tự").max(100),
  authorRole: z
    .string()
    .trim()
    .min(2, "Chức vụ tối thiểu 2 ký tự")
    .max(120)
    .default("Khách hàng"),
  companyName: z
    .string()
    .trim()
    .min(2, "Tên công ty tối thiểu 2 ký tự")
    .max(120)
    .default("Verified Client"),
  avatarUrl: optionalUrlOrPathSchema,
  quote: z.string().trim().min(10, "Nội dung đánh giá tối thiểu 10 ký tự").max(1200),
  highlightMetric: z
    .union([z.string().trim().max(80), z.null()])
    .optional()
    .transform((v) => (v === "" ? null : v)),
  rating: z.coerce.number().int().min(1).max(5).default(5),
  videoUrl: optionalUrlOrPathSchema,
  caseStudyId: z
    .union([z.string().trim().min(1), z.literal(""), z.null()])
    .optional()
    .transform((v) => (v === "" ? null : v)),
  status: z.enum(REVIEW_STATUSES).default("approved"),
  isFeatured: z.boolean().default(false),
  isPublished: z.boolean().default(true),
  displayOrder: z.coerce.number().int().min(0).default(0),
});

export const updateTestimonialSchema = createTestimonialSchema.partial();

export const publicReviewSchema = z.object({
  authorName: z
    .string()
    .trim()
    .min(2, "Vui lòng nhập tên tối thiểu 2 ký tự")
    .max(100),
  authorRole: z
    .union([z.string().trim().max(120), z.literal(""), z.null()])
    .optional()
    .transform((v) => (v && v.length > 0 ? v : "Khách hàng")),
  companyName: z
    .union([z.string().trim().max(120), z.literal(""), z.null()])
    .optional()
    .transform((v) => (v && v.length > 0 ? v : "Verified Client")),
  rating: z.coerce
    .number()
    .int("Số sao phải là số nguyên")
    .min(1, "Số sao tối thiểu là 1")
    .max(5, "Số sao tối đa là 5"),
  quote: z
    .string()
    .trim()
    .min(10, "Nội dung đánh giá tối thiểu 10 ký tự")
    .max(1200, "Nội dung đánh giá tối đa 1200 ký tự"),
  websiteHp: z.string().optional(),
});

export type CreateTestimonialInput = z.infer<typeof createTestimonialSchema>;
export type UpdateTestimonialInput = z.infer<typeof updateTestimonialSchema>;
export type PublicReviewInput = z.infer<typeof publicReviewSchema>;
