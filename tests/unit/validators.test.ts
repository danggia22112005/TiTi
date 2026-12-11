import { describe, expect, it } from "vitest";
import { loginSchema } from "@/lib/validators/auth";
import { createServiceSchema, updateServiceSchema } from "@/lib/validators/service";
import {
  createCaseStudySchema,
  updateCaseStudySchema,
} from "@/lib/validators/case-study";
import {
  createTestimonialSchema,
  publicReviewSchema,
} from "@/lib/validators/testimonial";
import {
  createBookingSchema,
  updateBookingSchema,
} from "@/lib/validators/booking";
import { createFaqSchema } from "@/lib/validators/faq";

describe("Zod Validators", () => {
  describe("loginSchema", () => {
    it("accepts valid email and password and normalizes email to lowercase", () => {
      const parsed = loginSchema.parse({
        email: "  Admin@TiTiStudio.com ",
        password: "Password123!",
      });
      expect(parsed.email).toBe("admin@titistudio.com");
      expect(parsed.password).toBe("Password123!");
    });

    it("rejects invalid email and short password", () => {
      const res = loginSchema.safeParse({
        email: "not-an-email",
        password: "123",
      });
      expect(res.success).toBe(false);
    });
  });

  describe("serviceSchema", () => {
    it("accepts valid service payload", () => {
      const parsed = createServiceSchema.parse({
        title: "YouTube Growth Engine",
        slug: "youtube-growth-engine",
        shortDescription: "End-to-end YouTube growth and retention editing.",
        description:
          "We handle strategy, scripting, editing, packaging and funnel attribution for YouTube channels.",
        icon: "Video",
        deliverables: ["4 Long-form videos/mo", "16 Shorts/mo"],
        startingPrice: "$4,000/mo",
        badge: "Popular",
      });
      expect(parsed.slug).toBe("youtube-growth-engine");
      expect(parsed.deliverables).toHaveLength(2);
    });

    it("rejects invalid slug with spaces or uppercase", () => {
      const res = createServiceSchema.safeParse({
        title: "Bad Slug Service",
        slug: "Invalid Slug!",
        shortDescription: "Short description with enough length.",
        description: "Detailed description with more than twenty characters.",
      });
      expect(res.success).toBe(false);
    });

    it("allows partial updates via updateServiceSchema", () => {
      const parsed = updateServiceSchema.parse({
        startingPrice: "$5,000/mo",
        isFeatured: false,
      });
      expect(parsed.startingPrice).toBe("$5,000/mo");
      expect(parsed.isFeatured).toBe(false);
    });
  });

  describe("caseStudySchema", () => {
    it("accepts valid case study with metrics and serviceIds", () => {
      const parsed = createCaseStudySchema.parse({
        title: "Scaling NovaFX to $150K/mo",
        slug: "scaling-novafx-150k",
        clientName: "NovaFX",
        industry: "Trading Education",
        summary: "Full organic YouTube funnel overhaul in 90 days.",
        challenge: "Low watch time and high paid acquisition costs.",
        solution: "High-retention editing paired with VSL funnel.",
        results: "Tripled monthly qualified discovery calls in 3 months.",
        metrics: [{ label: "Revenue", value: "$150K", delta: "+200%" }],
        coverImageUrl: "/images/novafx.jpg",
        serviceIds: ["srv-1", "srv-2"],
        status: "PUBLISHED",
      });
      expect(parsed.metrics).toHaveLength(1);
      expect(parsed.serviceIds).toEqual(["srv-1", "srv-2"]);
    });

    it("rejects invalid coverImageUrl and invalid status", () => {
      const res = createCaseStudySchema.safeParse({
        title: "Invalid URL Case Study",
        slug: "invalid-url-cs",
        clientName: "Acme",
        industry: "SaaS",
        summary: "Summary with enough characters.",
        challenge: "Challenge with enough characters.",
        solution: "Solution with enough characters.",
        results: "Results with enough characters.",
        coverImageUrl: "ftp://invalid-scheme.com/img.png",
        status: "UNKNOWN_STATUS",
      });
      expect(res.success).toBe(false);
    });

    it("supports partial update via updateCaseStudySchema", () => {
      const parsed = updateCaseStudySchema.parse({
        status: "ARCHIVED",
        isFeatured: false,
      });
      expect(parsed.status).toBe("ARCHIVED");
    });
  });

  describe("testimonialSchema", () => {
    it("validates rating bounds 1..5", () => {
      const tooHigh = createTestimonialSchema.safeParse({
        authorName: "Alex",
        authorRole: "CEO",
        companyName: "FinCo",
        quote: "Fantastic work by the entire production and funnel team!",
        rating: 6,
      });
      expect(tooHigh.success).toBe(false);

      const valid = createTestimonialSchema.safeParse({
        authorName: "Alex",
        authorRole: "CEO",
        companyName: "FinCo",
        quote: "Fantastic work by the entire production and funnel team!",
        rating: 5,
      });
      expect(valid.success).toBe(true);
    });

    it("validates public review submission with default role and company", () => {
      const parsed = publicReviewSchema.parse({
        authorName: "Minh Anh",
        rating: 5,
        quote: "Đội ngũ làm việc đúng tiến độ và chất lượng video rất tốt!",
      });
      expect(parsed.authorRole).toBe("Khách hàng");
      expect(parsed.companyName).toBe("Verified Client");

      const invalid = publicReviewSchema.safeParse({
        authorName: "A",
        rating: 0,
        quote: "short",
      });
      expect(invalid.success).toBe(false);
    });
  });

  describe("bookingSchema", () => {
    it("accepts valid future Discovery Call booking", () => {
      const futureIso = new Date(Date.now() + 86_400_000 * 7).toISOString();
      const parsed = createBookingSchema.parse({
        type: "DISCOVERY_CALL",
        fullName: "Minh Quan",
        email: "quan@brand.vn",
        preferredDate: futureIso,
        timezone: "Asia/Ho_Chi_Minh",
        budgetRange: "5K_10K",
        message: "We want to scale our YouTube channel and VSL conversion funnel.",
      });
      expect(parsed.preferredDate).toBeInstanceOf(Date);
      expect(parsed.budgetRange).toBe("5K_10K");
    });

    it("rejects Discovery Call with preferredDate in the past", () => {
      const res = createBookingSchema.safeParse({
        type: "DISCOVERY_CALL",
        fullName: "Past Date User",
        email: "past@brand.vn",
        preferredDate: "2020-01-01T10:00:00.000Z",
        message: "This booking date is deliberately set in the past.",
      });
      expect(res.success).toBe(false);
      if (!res.success) {
        expect(
          res.error.issues.some((i) => i.path.includes("preferredDate"))
        ).toBe(true);
      }
    });

    it("validates booking CRM update payload", () => {
      const parsed = updateBookingSchema.parse({
        status: "SCHEDULED",
        adminNotes: "Confirmed Google Meet link.",
      });
      expect(parsed.status).toBe("SCHEDULED");
    });
  });

  describe("faqSchema", () => {
    it("accepts valid FAQ item and rejects short question", () => {
      const ok = createFaqSchema.safeParse({
        question: "How quickly do we start?",
        answer: "Onboarding completes within 5 business days.",
        category: "PROCESS",
      });
      expect(ok.success).toBe(true);

      const bad = createFaqSchema.safeParse({
        question: "Hi?",
        answer: "Short",
      });
      expect(bad.success).toBe(false);
    });
  });
});
