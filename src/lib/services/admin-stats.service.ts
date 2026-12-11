import { prisma } from "@/lib/prisma";

export async function getAdminDashboardStats() {
  const [
    caseStudiesTotal,
    caseStudiesPublished,
    servicesPublished,
    testimonialsPublished,
    testimonialsPending,
    bookingsTotal,
    bookingsNew,
    bookingsScheduled,
    recentBookings,
  ] = await Promise.all([
    prisma.caseStudy.count(),
    prisma.caseStudy.count({ where: { status: "PUBLISHED" } }),
    prisma.service.count({ where: { isPublished: true } }),
    prisma.testimonial.count({ where: { isPublished: true, status: "approved" } }),
    prisma.testimonial.count({ where: { status: "pending" } }),
    prisma.bookingInquiry.count(),
    prisma.bookingInquiry.count({ where: { status: "NEW" } }),
    prisma.bookingInquiry.count({ where: { status: "SCHEDULED" } }),
    prisma.bookingInquiry.findMany({
      orderBy: { createdAt: "desc" },
      take: 5,
      select: {
        id: true,
        fullName: true,
        email: true,
        companyOrBrand: true,
        type: true,
        status: true,
        createdAt: true,
      },
    }),
  ]);

  return {
    counts: {
      caseStudiesTotal,
      caseStudiesPublished,
      servicesPublished,
      testimonialsPublished,
      testimonialsPending,
      bookingsTotal,
      bookingsNew,
      bookingsScheduled,
    },
    recentBookings: recentBookings.map((b) => ({
      ...b,
      createdAt: b.createdAt.toISOString(),
    })),
  };
}
