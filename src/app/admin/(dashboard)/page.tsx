import Link from "next/link";
import {
  ArrowUpRight,
  Briefcase,
  Inbox,
  Layers,
  MessageSquareQuote,
} from "lucide-react";
import { getAdminDashboardStats } from "@/lib/services/admin-stats.service";
import { formatDateTime } from "@/lib/cn";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const stats = await getAdminDashboardStats();

  const cards = [
    {
      label: "Leads mới (NEW)",
      value: stats.counts.bookingsNew,
      sub: `Tổng ${stats.counts.bookingsTotal} yêu cầu • ${stats.counts.bookingsScheduled} đã hẹn`,
      href: "/admin/bookings",
      icon: Inbox,
      highlight: true,
    },
    {
      label: "Case Studies",
      value: stats.counts.caseStudiesPublished,
      sub: `${stats.counts.caseStudiesTotal} tổng số bản ghi`,
      href: "/admin/case-studies",
      icon: Briefcase,
    },
    {
      label: "Services đang mở",
      value: stats.counts.servicesPublished,
      sub: "Hiển thị trên Landing & /services",
      href: "/admin/services",
      icon: Layers,
    },
    {
      label: "Reviews & Testimonials",
      value: stats.counts.testimonialsPublished,
      sub:
        stats.counts.testimonialsPending > 0
          ? `${stats.counts.testimonialsPending} đánh giá đang chờ duyệt`
          : "Tất cả đánh giá đã duyệt",
      href: "/admin/testimonials",
      icon: MessageSquareQuote,
      highlight: stats.counts.testimonialsPending > 0,
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-bold text-zinc-950 sm:text-3xl">
            Dashboard Tổng Quan
          </h1>
          <p className="mt-1 text-sm text-zinc-600">
            Theo dõi nhanh Leads mới và cập nhật nội dung portfolio của TiTi
            Studio.
          </p>
        </div>
        <div className="flex gap-3">
          <Link
            href="/admin/case-studies"
            className="rounded-full bg-zinc-950 px-4 py-2 text-xs font-semibold text-white transition hover:bg-zinc-800"
          >
            + Quản lý Case Studies
          </Link>
          <Link
            href="/admin/bookings"
            className="rounded-full border border-zinc-300 bg-white px-4 py-2 text-xs font-semibold text-zinc-800 transition hover:border-zinc-950"
          >
            Xem tất cả Leads
          </Link>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.label}
              href={card.href}
              className="group rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:border-zinc-950"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-zinc-500">
                  {card.label}
                </span>
                <Icon
                  className={
                    card.highlight
                      ? "h-4 w-4 text-zinc-950"
                      : "h-4 w-4 text-zinc-400 group-hover:text-zinc-950"
                  }
                />
              </div>
              <div className="mt-3 font-display text-3xl font-bold text-zinc-950">
                {card.value}
              </div>
              <p className="mt-1 text-xs text-zinc-500">{card.sub}</p>
            </Link>
          );
        })}
      </div>

      {/* Recent Leads */}
      <div className="rounded-2xl border border-zinc-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-zinc-200 px-6 py-4">
          <h2 className="font-display text-base font-bold text-zinc-950">
            Yêu cầu đặt lịch &amp; liên hệ gần nhất
          </h2>
          <Link
            href="/admin/bookings"
            className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-900 underline underline-offset-4 hover:text-zinc-600"
          >
            <span>Quản lý Leads</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-zinc-200 bg-zinc-50 font-mono text-[11px] uppercase text-zinc-500">
                <th className="px-6 py-3">Khách hàng</th>
                <th className="px-6 py-3">Loại</th>
                <th className="px-6 py-3">Trạng thái</th>
                <th className="px-6 py-3">Thời gian gửi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              {stats.recentBookings.length === 0 ? (
                <tr>
                  <td
                    colSpan={4}
                    className="px-6 py-8 text-center text-zinc-500"
                  >
                    Chưa có yêu cầu đặt lịch hoặc liên hệ nào.
                  </td>
                </tr>
              ) : (
                stats.recentBookings.map((b) => (
                  <tr key={b.id} className="hover:bg-zinc-50">
                    <td className="px-6 py-3.5">
                      <div className="font-medium text-zinc-950">{b.fullName}</div>
                      <div className="text-xs text-zinc-500">
                        {b.email}
                        {b.companyOrBrand ? ` • ${b.companyOrBrand}` : ""}
                      </div>
                    </td>
                    <td className="px-6 py-3.5 font-mono text-xs text-zinc-700">
                      {b.type === "DISCOVERY_CALL" ? "Discovery Call" : "Contact"}
                    </td>
                    <td className="px-6 py-3.5">
                      <span className="rounded-full border border-zinc-300 bg-zinc-100 px-2.5 py-0.5 font-mono text-[11px] font-medium text-zinc-800">
                        {b.status}
                      </span>
                    </td>
                    <td className="px-6 py-3.5 text-xs text-zinc-500">
                      {formatDateTime(b.createdAt)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
