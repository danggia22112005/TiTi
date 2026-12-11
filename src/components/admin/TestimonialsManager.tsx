"use client";

import { FormEvent, useState } from "react";
import {
  CheckCircle2,
  Clock,
  Loader2,
  Pencil,
  Plus,
  Star,
  Trash2,
  X,
} from "lucide-react";
import { cn } from "@/lib/cn";
import { REVIEW_STATUSES, type ReviewStatus, type TestimonialDTO } from "@/types";

interface TestimonialFormState {
  authorName: string;
  authorRole: string;
  companyName: string;
  avatarUrl: string;
  quote: string;
  highlightMetric: string;
  rating: number;
  caseStudyId: string;
  status: ReviewStatus;
  isFeatured: boolean;
  isPublished: boolean;
  displayOrder: number;
}

const EMPTY_FORM: TestimonialFormState = {
  authorName: "",
  authorRole: "Khách hàng",
  companyName: "Verified Client",
  avatarUrl: "",
  quote: "",
  highlightMetric: "",
  rating: 5,
  caseStudyId: "",
  status: "approved",
  isFeatured: true,
  isPublished: true,
  displayOrder: 0,
};

export function TestimonialsManager({
  initialTestimonials,
  caseStudyOptions,
}: {
  initialTestimonials: TestimonialDTO[];
  caseStudyOptions: { id: string; title: string }[];
}) {
  const [items, setItems] = useState<TestimonialDTO[]>(initialTestimonials);
  const [statusTab, setStatusTab] = useState<"all" | ReviewStatus>("all");
  const [approvingId, setApprovingId] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<TestimonialFormState>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const pendingCount = items.filter((t) => t.status === "pending").length;
  const approvedCount = items.filter((t) => t.status === "approved").length;

  const filteredItems = items.filter((t) => {
    if (statusTab === "all") return true;
    return t.status === statusTab;
  });

  function openCreate() {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setError(null);
    setModalOpen(true);
  }

  function openEdit(t: TestimonialDTO) {
    setEditingId(t.id);
    setForm({
      authorName: t.authorName,
      authorRole: t.authorRole,
      companyName: t.companyName,
      avatarUrl: t.avatarUrl ?? "",
      quote: t.quote,
      highlightMetric: t.highlightMetric ?? "",
      rating: t.rating,
      caseStudyId: t.caseStudyId ?? "",
      status: t.status,
      isFeatured: t.isFeatured,
      isPublished: t.isPublished,
      displayOrder: t.displayOrder,
    });
    setError(null);
    setModalOpen(true);
  }

  async function handleApprove(t: TestimonialDTO) {
    setApprovingId(t.id);
    try {
      const res = await fetch(`/api/testimonials/${t.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status: "approved",
          isPublished: true,
          isFeatured: true,
        }),
      });
      if (res.ok) {
        const json = await res.json();
        const updated: TestimonialDTO = json.data;
        setItems((prev) =>
          prev.map((it) => (it.id === updated.id ? updated : it))
        );
      }
    } finally {
      setApprovingId(null);
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);

    try {
      const url = editingId
        ? `/api/testimonials/${editingId}`
        : "/api/testimonials";
      const res = await fetch(url, {
        method: editingId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          avatarUrl: form.avatarUrl || null,
          highlightMetric: form.highlightMetric || null,
          caseStudyId: form.caseStudyId || null,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json?.error?.message || "Lưu đánh giá thất bại.");
        return;
      }

      const saved: TestimonialDTO = json.data;
      if (editingId) {
        setItems((prev) => prev.map((it) => (it.id === saved.id ? saved : it)));
      } else {
        setItems((prev) => [saved, ...prev]);
      }
      setModalOpen(false);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(t: TestimonialDTO) {
    if (!window.confirm(`Xóa đánh giá của "${t.authorName}"?`)) return;
    const res = await fetch(`/api/testimonials/${t.id}`, { method: "DELETE" });
    if (res.ok) {
      setItems((prev) => prev.filter((it) => it.id !== t.id));
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-bold text-zinc-950 sm:text-3xl">
            Quản lý Reviews &amp; Testimonials
          </h1>
          <p className="mt-1 text-sm text-zinc-600">
            Duyệt đánh giá khách hàng gửi từ trang /contact hoặc thêm mới phản
            hồi hiển thị trên trang chủ.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 rounded-full bg-zinc-950 px-5 py-2.5 text-xs font-semibold text-white hover:bg-zinc-800"
        >
          <Plus className="h-4 w-4" />
          <span>Thêm Testimonial</span>
        </button>
      </div>

      {/* Filter Tabs: All / Pending / Approved */}
      <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-zinc-200 bg-white p-2">
        <button
          type="button"
          onClick={() => setStatusTab("all")}
          className={cn(
            "rounded-xl px-4 py-2 text-xs font-semibold transition",
            statusTab === "all"
              ? "bg-zinc-950 text-white"
              : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950"
          )}
        >
          Tất cả ({items.length})
        </button>
        <button
          type="button"
          onClick={() => setStatusTab("pending")}
          className={cn(
            "inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition",
            statusTab === "pending"
              ? "bg-amber-100 text-amber-900 ring-1 ring-amber-300"
              : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950"
          )}
        >
          <Clock className="h-3.5 w-3.5" />
          <span>Chờ duyệt ({pendingCount})</span>
        </button>
        <button
          type="button"
          onClick={() => setStatusTab("approved")}
          className={cn(
            "inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition",
            statusTab === "approved"
              ? "bg-zinc-950 text-white"
              : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950"
          )}
        >
          <CheckCircle2 className="h-3.5 w-3.5" />
          <span>Đã duyệt ({approvedCount})</span>
        </button>
      </div>

      {filteredItems.length === 0 ? (
        <div className="rounded-2xl border border-zinc-200 bg-white p-10 text-center text-sm text-zinc-500">
          {statusTab === "pending"
            ? "Hiện không có đánh giá nào đang chờ duyệt."
            : "Chưa có đánh giá nào trong mục này."}
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filteredItems.map((t) => (
            <div
              key={t.id}
              className={cn(
                "flex flex-col justify-between rounded-2xl border bg-white p-5 shadow-sm transition",
                t.status === "pending"
                  ? "border-amber-300 bg-amber-50/40"
                  : "border-zinc-200"
              )}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-0.5 text-zinc-950">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className={cn(
                        "rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase",
                        t.status === "approved"
                          ? "border-zinc-900 bg-zinc-950 text-white"
                          : "border-amber-300 bg-amber-100 text-amber-900"
                      )}
                    >
                      {t.status === "approved" ? "Approved" : "Pending"}
                    </span>
                    {t.highlightMetric && (
                      <span className="rounded-full border border-zinc-200 bg-zinc-100 px-2.5 py-0.5 font-mono text-[11px] text-zinc-800">
                        {t.highlightMetric}
                      </span>
                    )}
                  </div>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-zinc-700">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-100 pt-4">
                <div>
                  <p className="text-xs font-semibold text-zinc-950">
                    {t.authorName}
                  </p>
                  <p className="text-[11px] text-zinc-500">
                    {t.authorRole} • {t.companyName}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  {t.status === "pending" && (
                    <button
                      type="button"
                      disabled={approvingId === t.id}
                      onClick={() => handleApprove(t)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-950 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-zinc-800 disabled:opacity-60"
                    >
                      {approvingId === t.id ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : (
                        <CheckCircle2 className="h-3.5 w-3.5" />
                      )}
                      <span>Duyệt</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => openEdit(t)}
                    aria-label={`Sửa đánh giá ${t.authorName}`}
                    className="rounded-lg border border-zinc-200 p-1.5 text-zinc-700 hover:bg-zinc-100"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(t)}
                    aria-label={`Xóa đánh giá ${t.authorName}`}
                    className="rounded-lg border border-red-200 bg-red-50 p-1.5 text-red-600 hover:bg-red-100"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
          <div className="flex max-h-[90vh] w-full max-w-xl flex-col overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-zinc-200 px-6 py-4">
              <h2 className="font-display text-lg font-bold text-zinc-950">
                {editingId ? "Sửa Testimonial" : "Thêm Testimonial"}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg border border-zinc-200 p-1.5 text-zinc-500"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form
              onSubmit={handleSubmit}
              className="flex-1 space-y-4 overflow-y-auto p-6"
            >
              {error && (
                <div className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-xs text-red-700">
                  {error}
                </div>
              )}

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs text-zinc-700">
                    Tên khách hàng *
                  </label>
                  <input
                    required
                    value={form.authorName}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, authorName: e.target.value }))
                    }
                    className="w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2 text-sm text-zinc-950"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-zinc-700">
                    Chức danh *
                  </label>
                  <input
                    required
                    value={form.authorRole}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, authorRole: e.target.value }))
                    }
                    className="w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2 text-sm text-zinc-950"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-zinc-700">
                    Công ty *
                  </label>
                  <input
                    required
                    value={form.companyName}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, companyName: e.target.value }))
                    }
                    className="w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2 text-sm text-zinc-950"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-zinc-700">
                    Highlight Metric
                  </label>
                  <input
                    value={form.highlightMetric}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, highlightMetric: e.target.value }))
                    }
                    placeholder="+240% Monthly Revenue"
                    className="w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2 text-sm text-zinc-950"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-zinc-700">
                    Rating (1–5)
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={5}
                    value={form.rating}
                    onChange={(e) =>
                      setForm((p) => ({
                        ...p,
                        rating: Number(e.target.value) || 5,
                      }))
                    }
                    className="w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2 text-sm text-zinc-950"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-zinc-700">
                    Trạng thái duyệt
                  </label>
                  <select
                    value={form.status}
                    onChange={(e) =>
                      setForm((p) => ({
                        ...p,
                        status: e.target.value as ReviewStatus,
                      }))
                    }
                    className="w-full rounded-xl border border-zinc-300 bg-white px-3 py-2 text-xs text-zinc-950"
                  >
                    {REVIEW_STATUSES.map((st) => (
                      <option key={st} value={st}>
                        {st === "approved" ? "Approved (Đã duyệt)" : "Pending (Chờ duyệt)"}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs text-zinc-700">
                    Liên kết Case Study
                  </label>
                  <select
                    value={form.caseStudyId}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, caseStudyId: e.target.value }))
                    }
                    className="w-full rounded-xl border border-zinc-300 bg-white px-3 py-2 text-xs text-zinc-950"
                  >
                    <option value="">-- Không liên kết --</option>
                    {caseStudyOptions.map((cs) => (
                      <option key={cs.id} value={cs.id}>
                        {cs.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs text-zinc-700">
                  Avatar URL (tùy chọn)
                </label>
                <input
                  value={form.avatarUrl}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, avatarUrl: e.target.value }))
                  }
                  className="w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2 text-xs text-zinc-950"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs text-zinc-700">
                  Lời đánh giá (Quote) *
                </label>
                <textarea
                  rows={4}
                  required
                  value={form.quote}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, quote: e.target.value }))
                  }
                  className="w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2 text-sm text-zinc-950"
                />
              </div>

              <div className="flex gap-6">
                <label className="flex items-center gap-2 text-xs text-zinc-700">
                  <input
                    type="checkbox"
                    checked={form.isFeatured}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, isFeatured: e.target.checked }))
                    }
                    className="h-4 w-4 accent-zinc-950"
                  />
                  <span>Featured</span>
                </label>
                <label className="flex items-center gap-2 text-xs text-zinc-700">
                  <input
                    type="checkbox"
                    checked={form.isPublished}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, isPublished: e.target.checked }))
                    }
                    className="h-4 w-4 accent-zinc-950"
                  />
                  <span>Published</span>
                </label>
              </div>

              <div className="flex justify-end gap-3 border-t border-zinc-200 pt-4">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-full border border-zinc-300 px-4 py-2 text-xs text-zinc-700"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 rounded-full bg-zinc-950 px-5 py-2 text-xs font-semibold text-white"
                >
                  {saving && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                  <span>{editingId ? "Cập nhật" : "Thêm mới"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
