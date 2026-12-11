export const ADMIN_ROLES = ["SUPER_ADMIN", "ADMIN", "EDITOR"] as const;
export type AdminRole = (typeof ADMIN_ROLES)[number];

export const CASE_STUDY_STATUSES = ["DRAFT", "PUBLISHED", "ARCHIVED"] as const;
export type CaseStudyStatus = (typeof CASE_STUDY_STATUSES)[number];

export const BOOKING_TYPES = ["DISCOVERY_CALL", "GENERAL_CONTACT"] as const;
export type BookingType = (typeof BOOKING_TYPES)[number];

export const BOOKING_STATUSES = [
  "NEW",
  "CONTACTED",
  "SCHEDULED",
  "QUALIFIED",
  "CLOSED_WON",
  "CLOSED_LOST",
  "SPAM",
] as const;
export type BookingStatus = (typeof BOOKING_STATUSES)[number];

export const BUDGET_RANGES = ["UNDER_3K", "3K_5K", "5K_10K", "10K_PLUS"] as const;
export type BudgetRange = (typeof BUDGET_RANGES)[number];

export const FAQ_CATEGORIES = ["GENERAL", "PROCESS", "PRICING", "RESULTS"] as const;
export type FaqCategory = (typeof FAQ_CATEGORIES)[number];

export const REVIEW_STATUSES = ["pending", "approved"] as const;
export type ReviewStatus = (typeof REVIEW_STATUSES)[number];

export interface CaseStudyMetric {
  label: string;
  value: string;
  delta?: string;
}

export interface AdminUserDTO {
  id: string;
  email: string;
  name: string;
  role: AdminRole;
}

export interface ServiceSummaryDTO {
  id: string;
  slug: string;
  title: string;
}

export interface ServiceDTO {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  icon: string;
  deliverables: string[];
  startingPrice: string | null;
  badge: string | null;
  displayOrder: number;
  isFeatured: boolean;
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface TestimonialDTO {
  id: string;
  authorName: string;
  authorRole: string;
  companyName: string;
  avatarUrl: string | null;
  quote: string;
  highlightMetric: string | null;
  rating: number;
  videoUrl: string | null;
  caseStudyId: string | null;
  status: ReviewStatus;
  isFeatured: boolean;
  isPublished: boolean;
  displayOrder: number;
  createdAt: string;
  updatedAt: string;
}

export interface CaseStudyDTO {
  id: string;
  slug: string;
  title: string;
  clientName: string;
  clientLogoUrl: string | null;
  industry: string;
  summary: string;
  challenge: string;
  solution: string;
  results: string;
  metrics: CaseStudyMetric[];
  coverImageUrl: string;
  videoUrl: string | null;
  galleryUrls: string[];
  projectDuration: string | null;
  status: CaseStudyStatus;
  isFeatured: boolean;
  displayOrder: number;
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
  services: ServiceSummaryDTO[];
  testimonials?: TestimonialDTO[];
}

export interface BookingInquiryDTO {
  id: string;
  type: BookingType;
  fullName: string;
  email: string;
  phone: string | null;
  companyOrBrand: string | null;
  websiteOrSocialUrl: string | null;
  serviceInterestId: string | null;
  serviceInterest?: ServiceSummaryDTO | null;
  budgetRange: BudgetRange | null;
  preferredDate: string | null;
  timezone: string | null;
  message: string;
  status: BookingStatus;
  adminNotes: string | null;
  source: string;
  createdAt: string;
  updatedAt: string;
}

export interface FaqItemDTO {
  id: string;
  question: string;
  answer: string;
  category: FaqCategory;
  displayOrder: number;
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}
