import { z } from "zod";
import { CASE_STUDY_STATUSES } from "@/types";
import { optionalUrlOrPathSchema, slugSchema, urlOrPathSchema } from "./common";

export const caseStudyMetricSchema = z.object({
  label: z.string().trim().min(1, "Nhãn chỉ số không được trống").max(80),
  value: z.string().trim().min(1, "Giá trị chỉ số không được trống").max(40),
  delta: z.string().trim().max(40).optional(),
});

export const createCaseStudySchema = z.object({
  title: z.string().trim().min(5, "Tiêu đề tối thiểu 5 ký tự").max(180),
  slug: slugSchema,
  clientName: z.string().trim().min(2, "Tên khách hàng tối thiểu 2 ký tự").max(120),
  clientLogoUrl: optionalUrlOrPathSchema,
  industry: z.string().trim().min(2, "Ngành hàng tối thiểu 2 ký tự").max(80),
  summary: z.string().trim().min(10, "Tóm tắt tối thiểu 10 ký tự").max(400),
  challenge: z.string().trim().min(10, "Nội dung Challenge tối thiểu 10 ký tự"),
  solution: z.string().trim().min(10, "Nội dung Solution tối thiểu 10 ký tự"),
  results: z.string().trim().min(10, "Nội dung Results tối thiểu 10 ký tự"),
  metrics: z.array(caseStudyMetricSchema).default([]),
  coverImageUrl: urlOrPathSchema,
  videoUrl: optionalUrlOrPathSchema,
  galleryUrls: z.array(urlOrPathSchema).default([]),
  projectDuration: z
    .union([z.string().trim().max(60), z.null()])
    .optional()
    .transform((v) => (v === "" ? null : v)),
  status: z.enum(CASE_STUDY_STATUSES).default("DRAFT"),
  isFeatured: z.boolean().default(false),
  displayOrder: z.coerce.number().int().min(0).default(0),
  publishedAt: z
    .union([z.string().datetime(), z.null()])
    .optional()
    .transform((v) => (v ? new Date(v) : v)),
  serviceIds: z.array(z.string().trim().min(1)).default([]),
});

export const updateCaseStudySchema = createCaseStudySchema.partial();

export type CreateCaseStudyInput = z.infer<typeof createCaseStudySchema>;
export type UpdateCaseStudyInput = z.infer<typeof updateCaseStudySchema>;
