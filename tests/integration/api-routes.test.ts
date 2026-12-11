import { afterAll, beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { SESSION_COOKIE_NAME } from "@/lib/jwt";
import { clearRateLimitStore } from "@/lib/rate-limit";

// Mock Next.js server helpers so Route Handlers can execute directly in Vitest
let mockSessionCookie: string | undefined;

vi.mock("next/cache", () => ({
  revalidatePath: vi.fn(),
  revalidateTag: vi.fn(),
  unstable_cache: <T extends (...args: never[]) => unknown>(fn: T) => fn,
}));

vi.mock("next/headers", () => ({
  cookies: vi.fn(async () => ({
    get: (name: string) =>
      name === SESSION_COOKIE_NAME && mockSessionCookie
        ? { name, value: mockSessionCookie }
        : undefined,
  })),
}));

import { POST as loginPOST } from "@/app/api/auth/login/route";
import { POST as logoutPOST } from "@/app/api/auth/logout/route";
import { GET as meGET } from "@/app/api/auth/me/route";
import {
  GET as servicesGET,
  POST as servicesPOST,
} from "@/app/api/services/route";
import {
  DELETE as serviceByIdDELETE,
  GET as serviceByIdGET,
  PUT as serviceByIdPUT,
} from "@/app/api/services/[id]/route";
import {
  GET as caseStudiesGET,
  POST as caseStudiesPOST,
} from "@/app/api/case-studies/route";
import {
  DELETE as caseStudyByIdDELETE,
  GET as caseStudyByIdGET,
  PUT as caseStudyByIdPUT,
} from "@/app/api/case-studies/[id]/route";
import {
  GET as testimonialsGET,
  POST as testimonialsPOST,
} from "@/app/api/testimonials/route";
import {
  GET as reviewsGET,
  POST as reviewsPOST,
} from "@/app/api/reviews/route";
import {
  DELETE as testimonialByIdDELETE,
  GET as testimonialByIdGET,
  PUT as testimonialByIdPUT,
} from "@/app/api/testimonials/[id]/route";
import {
  GET as bookingsGET,
  POST as bookingsPOST,
} from "@/app/api/bookings/route";
import {
  DELETE as bookingByIdDELETE,
  GET as bookingByIdGET,
  PUT as bookingByIdPUT,
} from "@/app/api/bookings/[id]/route";
import { GET as faqsGET, POST as faqsPOST } from "@/app/api/faqs/route";
import {
  DELETE as faqByIdDELETE,
  PUT as faqByIdPUT,
} from "@/app/api/faqs/[id]/route";
import { GET as adminStatsGET } from "@/app/api/admin/stats/route";

function makeJsonRequest(
  url: string,
  method: string,
  body?: unknown,
  headers?: Record<string, string>
) {
  return new NextRequest(url, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(headers ?? {}),
    },
    ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
  });
}

describe("API Route Handlers Integration Tests", () => {
  const createdIds = {
    services: [] as string[],
    caseStudies: [] as string[],
    testimonials: [] as string[],
    bookings: [] as string[],
    faqs: [] as string[],
  };

  beforeEach(() => {
    clearRateLimitStore();
  });

  afterAll(async () => {
    // Cleanup any leftover records if an assertion failed mid-test
    if (createdIds.testimonials.length) {
      await prisma.testimonial.deleteMany({
        where: { id: { in: createdIds.testimonials } },
      });
    }
    if (createdIds.caseStudies.length) {
      await prisma.caseStudy.deleteMany({
        where: { id: { in: createdIds.caseStudies } },
      });
    }
    if (createdIds.bookings.length) {
      await prisma.bookingInquiry.deleteMany({
        where: { id: { in: createdIds.bookings } },
      });
    }
    if (createdIds.services.length) {
      await prisma.service.deleteMany({
        where: { id: { in: createdIds.services } },
      });
    }
    if (createdIds.faqs.length) {
      await prisma.faqItem.deleteMany({
        where: { id: { in: createdIds.faqs } },
      });
    }
    await prisma.$disconnect();
  });

  async function authenticateAsAdmin() {
    const email = process.env.ADMIN_SEED_EMAIL || "admin@titistudio.com";
    const password = process.env.ADMIN_SEED_PASSWORD || "AdminPassword123!";
    const res = await loginPOST(
      makeJsonRequest("http://localhost:3000/api/auth/login", "POST", {
        email,
        password,
      })
    );
    expect(res.status).toBe(200);
    const cookie = res.cookies.get(SESSION_COOKIE_NAME);
    expect(cookie?.value).toBeTruthy();
    mockSessionCookie = cookie?.value;
  }

  describe("Auth API (/api/auth/*)", () => {
    it("rejects invalid password with 401 and authenticates valid admin", async () => {
      mockSessionCookie = undefined;

      const badRes = await loginPOST(
        makeJsonRequest("http://localhost:3000/api/auth/login", "POST", {
          email: "admin@titistudio.com",
          password: "wrong-password",
        })
      );
      expect(badRes.status).toBe(401);

      const unauthMe = await meGET();
      expect(unauthMe.status).toBe(401);

      await authenticateAsAdmin();
      const authMe = await meGET();
      expect(authMe.status).toBe(200);
      const meJson = await authMe.json();
      expect(meJson.data.user.email).toBe("admin@titistudio.com");

      const logoutRes = await logoutPOST();
      expect(logoutRes.status).toBe(200);
      expect(logoutRes.cookies.get(SESSION_COOKIE_NAME)?.maxAge).toBe(0);
    });
  });

  describe("Services CRUD (/api/services)", () => {
    it("blocks unauthenticated POST, supports full CRUD, and returns 409 on duplicate slug", async () => {
      mockSessionCookie = undefined;
      const unauthRes = await servicesPOST(
        makeJsonRequest("http://localhost:3000/api/services", "POST", {
          title: "Unauthorized Service",
          slug: "unauth-service",
          shortDescription: "Should fail without admin cookie.",
          description: "Should fail without admin cookie in request.",
        })
      );
      expect(unauthRes.status).toBe(401);

      await authenticateAsAdmin();
      const uniqueSlug = `vitest-service-${Date.now()}`;

      // Create
      const createRes = await servicesPOST(
        makeJsonRequest("http://localhost:3000/api/services", "POST", {
          title: "Vitest Growth Service",
          slug: uniqueSlug,
          shortDescription: "Automated test service for verifying API CRUD.",
          description:
            "Detailed service description created inside Vitest integration suite.",
          icon: "Rocket",
          deliverables: ["Item 1", "Item 2"],
          startingPrice: "$2,500/mo",
        })
      );
      expect(createRes.status).toBe(201);
      const created = (await createRes.json()).data;
      createdIds.services.push(created.id);
      expect(created.deliverables).toEqual(["Item 1", "Item 2"]);

      // Duplicate slug -> 409
      const dupRes = await servicesPOST(
        makeJsonRequest("http://localhost:3000/api/services", "POST", {
          title: "Duplicate Service",
          slug: uniqueSlug,
          shortDescription: "Duplicate slug should return HTTP 409.",
          description: "Duplicate slug should return HTTP 409 conflict error.",
        })
      );
      expect(dupRes.status).toBe(409);

      // List
      const listRes = await servicesGET(
        new NextRequest("http://localhost:3000/api/services")
      );
      expect(listRes.status).toBe(200);
      const listJson = await listRes.json();
      expect(listJson.data.some((s: { id: string }) => s.id === created.id)).toBe(
        true
      );

      // Detail by slug
      const detailRes = await serviceByIdGET(
        new NextRequest(`http://localhost:3000/api/services/${uniqueSlug}`),
        { params: Promise.resolve({ id: uniqueSlug }) }
      );
      expect(detailRes.status).toBe(200);

      // Update
      const updateRes = await serviceByIdPUT(
        makeJsonRequest(
          `http://localhost:3000/api/services/${created.id}`,
          "PUT",
          { title: "Vitest Growth Service Updated", startingPrice: "$3,000/mo" }
        ),
        { params: Promise.resolve({ id: created.id }) }
      );
      expect(updateRes.status).toBe(200);
      expect((await updateRes.json()).data.title).toBe(
        "Vitest Growth Service Updated"
      );

      // Delete
      const delRes = await serviceByIdDELETE(
        new NextRequest(`http://localhost:3000/api/services/${created.id}`, {
          method: "DELETE",
        }),
        { params: Promise.resolve({ id: created.id }) }
      );
      expect(delRes.status).toBe(200);

      // Confirm 404 after delete
      const missingRes = await serviceByIdGET(
        new NextRequest(`http://localhost:3000/api/services/${created.id}`),
        { params: Promise.resolve({ id: created.id }) }
      );
      expect(missingRes.status).toBe(404);
    });
  });

  describe("Case Studies CRUD (/api/case-studies)", () => {
    it("creates with M:N services, filters, updates, and deletes cleanly", async () => {
      await authenticateAsAdmin();
      const firstService = await prisma.service.findFirst();
      expect(firstService).toBeTruthy();

      const uniqueSlug = `vitest-cs-${Date.now()}`;
      const createRes = await caseStudiesPOST(
        makeJsonRequest("http://localhost:3000/api/case-studies", "POST", {
          title: "Vitest Case Study Growth Engine",
          slug: uniqueSlug,
          clientName: "Vitest Client Co",
          industry: "Vitest FinTech",
          summary: "Summary for Vitest case study integration test.",
          challenge: "Challenge narrative for Vitest integration test.",
          solution: "Solution narrative for Vitest integration test.",
          results: "Results narrative for Vitest integration test.",
          metrics: [{ label: "CTR", value: "11.2%", delta: "+5%" }],
          coverImageUrl: "/images/test-cover.jpg",
          status: "PUBLISHED",
          isFeatured: false,
          serviceIds: firstService ? [firstService.id] : [],
        })
      );
      expect(createRes.status).toBe(201);
      const created = (await createRes.json()).data;
      createdIds.caseStudies.push(created.id);
      expect(created.services).toHaveLength(1);
      expect(created.metrics[0].value).toBe("11.2%");

      // Filter by industry & search
      const filterRes = await caseStudiesGET(
        new NextRequest(
          "http://localhost:3000/api/case-studies?industry=Vitest%20FinTech&search=Vitest"
        )
      );
      expect(filterRes.status).toBe(200);
      const filterJson = await filterRes.json();
      expect(filterJson.data).toHaveLength(1);
      expect(filterJson.meta.total).toBe(1);

      // Detail by slug
      const detailRes = await caseStudyByIdGET(
        new NextRequest(`http://localhost:3000/api/case-studies/${uniqueSlug}`),
        { params: Promise.resolve({ id: uniqueSlug }) }
      );
      expect(detailRes.status).toBe(200);

      // Update status & clear services
      const putRes = await caseStudyByIdPUT(
        makeJsonRequest(
          `http://localhost:3000/api/case-studies/${created.id}`,
          "PUT",
          { status: "ARCHIVED", serviceIds: [] }
        ),
        { params: Promise.resolve({ id: created.id }) }
      );
      expect(putRes.status).toBe(200);
      const updated = (await putRes.json()).data;
      expect(updated.status).toBe("ARCHIVED");
      expect(updated.services).toEqual([]);

      // Delete
      const delRes = await caseStudyByIdDELETE(
        new NextRequest(
          `http://localhost:3000/api/case-studies/${created.id}`,
          { method: "DELETE" }
        ),
        { params: Promise.resolve({ id: created.id }) }
      );
      expect(delRes.status).toBe(200);
    });
  });

  describe("Testimonials CRUD (/api/testimonials)", () => {
    it("performs full CRUD with validation", async () => {
      await authenticateAsAdmin();

      const badRes = await testimonialsPOST(
        makeJsonRequest("http://localhost:3000/api/testimonials", "POST", {
          authorName: "A",
          rating: 99,
        })
      );
      expect(badRes.status).toBe(400);

      const createRes = await testimonialsPOST(
        makeJsonRequest("http://localhost:3000/api/testimonials", "POST", {
          authorName: "Vitest Author",
          authorRole: "Founder",
          companyName: "TestLabs",
          quote:
            "Outstanding studio partner that tripled our qualified inbound leads.",
          highlightMetric: "+300% Leads",
          rating: 5,
        })
      );
      expect(createRes.status).toBe(201);
      const created = (await createRes.json()).data;
      createdIds.testimonials.push(created.id);

      const listRes = await testimonialsGET(
        new NextRequest("http://localhost:3000/api/testimonials")
      );
      expect(listRes.status).toBe(200);

      const getRes = await testimonialByIdGET(
        new NextRequest(`http://localhost:3000/api/testimonials/${created.id}`),
        { params: Promise.resolve({ id: created.id }) }
      );
      expect(getRes.status).toBe(200);

      const putRes = await testimonialByIdPUT(
        makeJsonRequest(
          `http://localhost:3000/api/testimonials/${created.id}`,
          "PUT",
          { highlightMetric: "+350% Leads" }
        ),
        { params: Promise.resolve({ id: created.id }) }
      );
      expect(putRes.status).toBe(200);
      expect((await putRes.json()).data.highlightMetric).toBe("+350% Leads");

      const delRes = await testimonialByIdDELETE(
        new NextRequest(
          `http://localhost:3000/api/testimonials/${created.id}`,
          { method: "DELETE" }
        ),
        { params: Promise.resolve({ id: created.id }) }
      );
      expect(delRes.status).toBe(200);
    });

    it("allows public customer review submission as pending, hides until approved, then displays after admin approval", async () => {
      mockSessionCookie = undefined;

      // Public submit without login
      const submitRes = await reviewsPOST(
        makeJsonRequest(
          "http://localhost:3000/api/reviews",
          "POST",
          {
            authorName: "Public Reviewer Test",
            rating: 5,
            quote: "Dịch vụ dựng video và tư vấn phễu cực kỳ chuyên nghiệp!",
          },
          { "x-forwarded-for": "10.9.0.1" }
        )
      );
      expect(submitRes.status).toBe(201);
      const pending = (await submitRes.json()).data;
      createdIds.testimonials.push(pending.id);
      expect(pending.status).toBe("pending");

      // Public GET must NOT expose pending review
      const publicBeforeRes = await reviewsGET();
      expect(publicBeforeRes.status).toBe(200);
      const publicBefore = (await publicBeforeRes.json()).data;
      expect(publicBefore.some((r: { id: string }) => r.id === pending.id)).toBe(
        false
      );

      // Admin sees pending review in moderation queue
      await authenticateAsAdmin();
      const pendingListRes = await testimonialsGET(
        new NextRequest("http://localhost:3000/api/testimonials?status=pending")
      );
      expect(pendingListRes.status).toBe(200);
      const pendingList = (await pendingListRes.json()).data;
      expect(pendingList.some((r: { id: string }) => r.id === pending.id)).toBe(
        true
      );

      // Admin approves review
      const approveRes = await testimonialByIdPUT(
        makeJsonRequest(
          `http://localhost:3000/api/testimonials/${pending.id}`,
          "PUT",
          { status: "approved", isPublished: true, isFeatured: true }
        ),
        { params: Promise.resolve({ id: pending.id }) }
      );
      expect(approveRes.status).toBe(200);

      // Public GET now includes approved review
      mockSessionCookie = undefined;
      const publicAfterRes = await reviewsGET();
      const publicAfter = (await publicAfterRes.json()).data;
      expect(publicAfter.some((r: { id: string }) => r.id === pending.id)).toBe(
        true
      );

      // Cleanup
      await authenticateAsAdmin();
      const delRes = await testimonialByIdDELETE(
        new NextRequest(
          `http://localhost:3000/api/testimonials/${pending.id}`,
          { method: "DELETE" }
        ),
        { params: Promise.resolve({ id: pending.id }) }
      );
      expect(delRes.status).toBe(200);
    });
  });

  describe("Bookings API & Edge Cases (/api/bookings)", () => {
    it("validates honeypot, malformed JSON, rate limit, and full admin CRM lifecycle", async () => {
      mockSessionCookie = undefined;

      // Unauthenticated GET blocked
      const unauthList = await bookingsGET(
        new NextRequest("http://localhost:3000/api/bookings")
      );
      expect(unauthList.status).toBe(401);

      // Malformed JSON -> 400
      const malformedRes = await bookingsPOST(
        new NextRequest("http://localhost:3000/api/bookings", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-forwarded-for": "10.0.0.1",
          },
          body: "{broken-json",
        })
      );
      expect(malformedRes.status).toBe(400);

      // Honeypot spam -> 400
      const spamRes = await bookingsPOST(
        makeJsonRequest(
          "http://localhost:3000/api/bookings",
          "POST",
          {
            type: "GENERAL_CONTACT",
            fullName: "Spam Bot",
            email: "bot@spam.test",
            message: "Buy cheap clicks from our automated bot network!",
            websiteHp: "https://spam-link.example",
          },
          { "x-forwarded-for": "10.0.0.2" }
        )
      );
      expect(spamRes.status).toBe(400);

      // Valid public submission -> 201
      const createRes = await bookingsPOST(
        makeJsonRequest(
          "http://localhost:3000/api/bookings",
          "POST",
          {
            type: "DISCOVERY_CALL",
            fullName: "Vitest Lead",
            email: "vitest.lead@example.com",
            companyOrBrand: "Vitest Capital",
            budgetRange: "5K_10K",
            preferredDate: new Date(Date.now() + 86_400_000 * 3).toISOString(),
            timezone: "Asia/Ho_Chi_Minh",
            message: "Interested in full YouTube production and funnel system.",
          },
          { "x-forwarded-for": "10.0.0.3" }
        )
      );
      expect(createRes.status).toBe(201);
      const created = (await createRes.json()).data;
      createdIds.bookings.push(created.id);
      expect(created.status).toBe("NEW");

      // Rate limit check (exceed 10 requests from same IP)
      let rateLimited = false;
      for (let i = 0; i < 12; i++) {
        const res = await bookingsPOST(
          makeJsonRequest(
            "http://localhost:3000/api/bookings",
            "POST",
            {
              type: "GENERAL_CONTACT",
              fullName: "X",
              email: "bad",
              message: "short",
            },
            { "x-forwarded-for": "10.0.0.99" }
          )
        );
        if (res.status === 429) {
          rateLimited = true;
          break;
        }
      }
      expect(rateLimited).toBe(true);

      // Admin reads, updates status & notes, then deletes
      await authenticateAsAdmin();
      const getOneRes = await bookingByIdGET(
        new NextRequest(`http://localhost:3000/api/bookings/${created.id}`),
        { params: Promise.resolve({ id: created.id }) }
      );
      expect(getOneRes.status).toBe(200);

      const updateRes = await bookingByIdPUT(
        makeJsonRequest(
          `http://localhost:3000/api/bookings/${created.id}`,
          "PUT",
          { status: "QUALIFIED", adminNotes: "Great fit for Full Growth offer" }
        ),
        { params: Promise.resolve({ id: created.id }) }
      );
      expect(updateRes.status).toBe(200);
      const updated = (await updateRes.json()).data;
      expect(updated.status).toBe("QUALIFIED");
      expect(updated.adminNotes).toBe("Great fit for Full Growth offer");

      const delRes = await bookingByIdDELETE(
        new NextRequest(`http://localhost:3000/api/bookings/${created.id}`, {
          method: "DELETE",
        }),
        { params: Promise.resolve({ id: created.id }) }
      );
      expect(delRes.status).toBe(200);
    });
  });

  describe("FAQs & Admin Stats API (/api/faqs, /api/admin/stats)", () => {
    it("performs FAQ CRUD and returns dashboard stats for authenticated admin", async () => {
      mockSessionCookie = undefined;
      const unauthStats = await adminStatsGET();
      expect(unauthStats.status).toBe(401);

      await authenticateAsAdmin();
      const statsRes = await adminStatsGET();
      expect(statsRes.status).toBe(200);
      const statsJson = await statsRes.json();
      expect(statsJson.data.counts.servicesPublished).toBeGreaterThanOrEqual(3);
      expect(statsJson.data.counts.caseStudiesPublished).toBeGreaterThanOrEqual(
        4
      );

      const createFaqRes = await faqsPOST(
        makeJsonRequest("http://localhost:3000/api/faqs", "POST", {
          question: "Vitest sample FAQ question?",
          answer: "Vitest sample FAQ answer with enough detailed content.",
          category: "GENERAL",
          displayOrder: 99,
        })
      );
      expect(createFaqRes.status).toBe(201);
      const createdFaq = (await createFaqRes.json()).data;
      createdIds.faqs.push(createdFaq.id);

      const listFaqRes = await faqsGET(
        new NextRequest("http://localhost:3000/api/faqs")
      );
      expect(listFaqRes.status).toBe(200);

      const updateFaqRes = await faqByIdPUT(
        makeJsonRequest(
          `http://localhost:3000/api/faqs/${createdFaq.id}`,
          "PUT",
          { category: "PRICING" }
        ),
        { params: Promise.resolve({ id: createdFaq.id }) }
      );
      expect(updateFaqRes.status).toBe(200);
      expect((await updateFaqRes.json()).data.category).toBe("PRICING");

      const delFaqRes = await faqByIdDELETE(
        new NextRequest(`http://localhost:3000/api/faqs/${createdFaq.id}`, {
          method: "DELETE",
        }),
        { params: Promise.resolve({ id: createdFaq.id }) }
      );
      expect(delFaqRes.status).toBe(200);
    });
  });
});
