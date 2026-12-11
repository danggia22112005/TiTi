"use client";

import { useState } from "react";
import {
  Calendar,
  ExternalLink,
  Loader2,
  Mail,
  Search,
  Trash2,
  X,
} from "lucide-react";
import { cn, formatDateTime } from "@/lib/cn";
import {
  BOOKING_STATUSES,
  type BookingInquiryDTO,
  type BookingStatus,
} from "@/types";

const STATUS_STYLE: Record<BookingStatus, string> = {
  NEW: "border-emerald-500/35 bg-emerald-500/15 text-emerald-300",
  CONTACTED: "border-sky-500/35 bg-sky-500/15 text-sky-300",
  SCHEDULED: "border-amber-500/35 bg-amber-500/15 text-amber-300",
  QUALIFIED: "border-violet-500/35 bg-violet-500/15 text-violet-300",
  CLOSED_WON: "border-green-500/35 bg-green-500/15 text-green-300",
  CLOSED_LOST: "border-zinc-500/35 bg-zinc-500/15 text-zinc-300",
  SPAM: "border-red-500/35 bg-red-500/15 text-red-300",
};

export function LeadsManager({
  initialBookings,
}: {
  initialBookings: BookingInquiryDTO[];
}) {
  const [bookings, setBookings] = useState<BookingInquiryDTO[]>(initialBookings);
  const [statusFilter, setStatusFilter] = useState<string>("");
  const [typeFilter, setTypeFilter] = useState<string>("");
  const [search, setSearch] = useState<string>("");
  const [selected, setSelected] = useState<BookingInquiryDTO | null>(null);
  const [editStatus, setEditStatus] = useState<BookingStatus>("NEW");
  const [editNotes, setEditNotes] = useState<string>("");
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const filtered = bookings.filter((b) => {
    if (statusFilter && b.status !== statusFilter) return false;
    if (typeFilter && b.type !== typeFilter) return false;
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      const hay = `${b.fullName} ${b.email} ${b.companyOrBrand ?? ""} ${b.message}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  function openDetail(b: BookingInquiryDTO) {
    setSelected(b);
    setEditStatus(b.status);
    setEditNotes(b.adminNotes ?? "");
  }

  async function handleSave() {
    if (!selected) return;
    setSaving(true);
    try {
      const res = await fetch(`/api/bookings/${selected.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status: editStatus,
          adminNotes: editNotes || null,
        }),
      });
      if (res.ok) {
        const json = await res.json();
        const updated: BookingInquiryDTO = json.data;
        setBookings((prev) =>
          prev.map((item) => (item.id === updated.id ? updated : item))
        );
        setSelected(updated);
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    if (!window.confirm("Bạn có chắc muốn xóa yêu cầu này không?")) return;
    setDeletingId(id);
    try {
      const res = await fetch(`/api/bookings/${id}`, { method: "DELETE" });
      if (res.ok) {
        setBookings((prev) => prev.filter((item) => item.id !== id));
        if (selected?.id === id) setSelected(null);
      }
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">
          Leads &amp; Đặt Lịch Discovery Call
        </h1>
        <p className="mt-1 text-sm text-zinc-400">
          Theo dõi, phân loại trạng thái CRM và ghi chú xử lý từng khách hàng
          tiềm năng.
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 rounded-2xl border border-white/[0.08] bg-[#111114] p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-500" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Tìm theo tên, email, thương hiệu..."
            className="w-full rounded-xl border border-white/10 bg-zinc-950 py-2 pr-3 pl-9 text-xs text-white placeholder-zinc-500 focus:border-emerald-500 focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-2.5">
          <select
            aria-label="Lọc theo loại"
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="rounded-xl border border-white/10 bg-zinc-950 px-3 py-2 text-xs text-zinc-200 focus:border-emerald-500 focus:outline-none"
          >
            <option value="">Tất cả loại</option>
            <option value="DISCOVERY_CALL">Discovery Call</option>
            <option value="GENERAL_CONTACT">Liên hệ chung</option>
          </select>

          <select
            aria-label="Lọc theo trạng thái"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-xl border border-white/10 bg-zinc-950 px-3 py-2 text-xs text-zinc-200 focus:border-emerald-500 focus:outline-none"
          >
            <option value="">Tất cả trạng thái</option>
            {BOOKING_STATUSES.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111114]">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-white/[0.06] font-mono text-[11px] uppercase text-zinc-500">
                <th className="px-5 py-3.5">Khách hàng</th>
                <th className="px-5 py-3.5">Loại &amp; Dịch vụ</th>
                <th className="px-5 py-3.5">Trạng thái</th>
                <th className="px-5 py-3.5">Ngày gửi</th>
                <th className="px-5 py-3.5 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.05]">
              {filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="px-5 py-10 text-center text-sm text-zinc-500"
                  >
                    Không có lead nào phù hợp bộ lọc.
                  </td>
                </tr>
              ) : (
                filtered.map((b) => (
                  <tr key={b.id} className="hover:bg-white/[0.02]">
                    <td className="px-5 py-4">
                      <div className="font-semibold text-white">
                        {b.fullName}
                      </div>
                      <div className="text-xs text-zinc-400">{b.email}</div>
                      {b.companyOrBrand && (
                        <div className="mt-0.5 text-xs text-zinc-500">
                          {b.companyOrBrand}
                        </div>
                      )}
                    </td>
                    <td className="px-5 py-4">
                      <div className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-200">
                        {b.type === "DISCOVERY_CALL" ? (
                          <Calendar className="h-3.5 w-3.5 text-emerald-400" />
                        ) : (
                          <Mail className="h-3.5 w-3.5 text-zinc-400" />
                        )}
                        <span>
                          {b.type === "DISCOVERY_CALL"
                            ? "Discovery Call"
                            : "Contact"}
                        </span>
                      </div>
                      <div className="mt-1 text-xs text-zinc-500">
                        {b.serviceInterest?.title || "Chưa chọn dịch vụ"}
                        {b.budgetRange ? ` • ${b.budgetRange}` : ""}
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={cn(
                          "inline-block rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium",
                          STATUS_STYLE[b.status]
                        )}
                      >
                        {b.status}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-xs text-zinc-400">
                      {formatDateTime(b.createdAt)}
                    </td>
                    <td className="px-5 py-4 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => openDetail(b)}
                          className="rounded-lg border border-white/10 px-3 py-1.5 text-xs font-medium text-zinc-200 transition hover:bg-white/10"
                        >
                          Chi tiết
                        </button>
                        <button
                          type="button"
                          disabled={deletingId === b.id}
                          onClick={() => handleDelete(b.id)}
                          aria-label={`Xóa lead ${b.fullName}`}
                          className="rounded-lg border border-red-500/25 bg-red-500/10 p-1.5 text-red-400 transition hover:bg-red-500/20 disabled:opacity-50"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Slide-over Detail Drawer */}
      {selected && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm">
          <div className="flex h-full w-full max-w-lg flex-col border-l border-white/10 bg-[#111114]">
            <div className="flex items-center justify-between border-b border-white/[0.08] px-6 py-4">
              <div>
                <h2 className="font-display text-lg font-bold text-white">
                  {selected.fullName}
                </h2>
                <p className="text-xs text-zinc-400">{selected.email}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-lg border border-white/10 p-1.5 text-zinc-400 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 space-y-5 overflow-y-auto p-6 text-sm">
              <div className="grid grid-cols-2 gap-3 rounded-xl border border-white/[0.06] bg-zinc-950/60 p-4 text-xs">
                <div>
                  <span className="text-zinc-500">Loại:</span>
                  <p className="mt-0.5 font-semibold text-white">
                    {selected.type}
                  </p>
                </div>
                <div>
                  <span className="text-zinc-500">Ngân sách:</span>
                  <p className="mt-0.5 font-semibold text-white">
                    {selected.budgetRange || "—"}
                  </p>
                </div>
                <div>
                  <span className="text-zinc-500">Thương hiệu:</span>
                  <p className="mt-0.5 font-semibold text-white">
                    {selected.companyOrBrand || "—"}
                  </p>
                </div>
                <div>
                  <span className="text-zinc-500">Điện thoại:</span>
                  <p className="mt-0.5 font-semibold text-white">
                    {selected.phone || "—"}
                  </p>
                </div>
                <div>
                  <span className="text-zinc-500">Lịch hẹn mong muốn:</span>
                  <p className="mt-0.5 font-semibold text-emerald-300">
                    {formatDateTime(selected.preferredDate)}
                  </p>
                </div>
                <div>
                  <span className="text-zinc-500">Múi giờ:</span>
                  <p className="mt-0.5 font-semibold text-white">
                    {selected.timezone || "—"}
                  </p>
                </div>
              </div>

              {selected.websiteOrSocialUrl && (
                <div>
                  <p className="text-xs font-medium text-zinc-400">
                    Website / Social
                  </p>
                  <a
                    href={selected.websiteOrSocialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 inline-flex items-center gap-1 text-xs text-emerald-400 hover:underline"
                  >
                    <span>{selected.websiteOrSocialUrl}</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              )}

              <div>
                <p className="text-xs font-medium text-zinc-400">
                  Nội dung yêu cầu
                </p>
                <div className="mt-1.5 rounded-xl border border-white/[0.06] bg-zinc-950/70 p-4 text-sm leading-relaxed text-zinc-200">
                  {selected.message}
                </div>
              </div>

              <div className="border-t border-white/[0.08] pt-5">
                <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                  Trạng thái xử lý
                </label>
                <select
                  value={editStatus}
                  onChange={(e) =>
                    setEditStatus(e.target.value as BookingStatus)
                  }
                  className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3.5 py-2.5 text-sm text-white focus:border-emerald-500 focus:outline-none"
                >
                  {BOOKING_STATUSES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                  Ghi chú nội bộ (Admin Notes)
                </label>
                <textarea
                  rows={4}
                  value={editNotes}
                  onChange={(e) => setEditNotes(e.target.value)}
                  placeholder="Ghi nhận lịch gọi Google Meet, mức độ phù hợp..."
                  className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3.5 py-2.5 text-sm text-white placeholder-zinc-600 focus:border-emerald-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 border-t border-white/[0.08] px-6 py-4">
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-full border border-white/15 px-4 py-2 text-xs font-semibold text-zinc-300 hover:bg-white/10"
              >
                Đóng
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={handleSave}
                className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-5 py-2 text-xs font-semibold text-zinc-950 hover:bg-emerald-400 disabled:opacity-60"
              >
                {saving && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                <span>Lưu thay đổi</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
