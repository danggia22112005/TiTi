"use client";

import { FormEvent, useState } from "react";
import { Loader2, Pencil, Plus, Star, Trash2, X } from "lucide-react";
import type { TestimonialDTO } from "@/types";

interface TestimonialFormState {
  authorName: string;
  authorRole: string;
  companyName: string;
  avatarUrl: string;
  quote: string;
  highlightMetric: string;
  rating: number;
  caseStudyId: string;
  isFeatured: boolean;
  isPublished: boolean;
  displayOrder: number;
}

const EMPTY_FORM: TestimonialFormState = {
  authorName: "",
  authorRole: "",
  companyName: "",
  avatarUrl: "",
  quote: "",
  highlightMetric: "",
  rating: 5,
  caseStudyId: "",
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
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<TestimonialFormState>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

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
      isFeatured: t.isFeatured,
      isPublished: t.isPublished,
      displayOrder: t.displayOrder,
    });
    setError(null);
    setModalOpen(true);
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
          <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">
            Quản lý Testimonials
          </h1>
          <p className="mt-1 text-sm text-zinc-400">
            Cập nhật phản hồi khách hàng và gắn liên kết tới Case Study tương
            ứng.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-5 py-2.5 text-xs font-semibold text-zinc-950 hover:bg-emerald-400"
        >
          <Plus className="h-4 w-4" />
          <span>Thêm Testimonial</span>
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {items.map((t) => (
          <div
            key={t.id}
            className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#111114] p-5"
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-0.5 text-emerald-400">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
                {t.highlightMetric && (
                  <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
                    {t.highlightMetric}
                  </span>
                )}
              </div>
              <p className="mt-3 text-sm text-zinc-300">&ldquo;{t.quote}&rdquo;</p>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-white/[0.06] pt-4">
              <div>
                <p className="text-xs font-semibold text-white">
                  {t.authorName}
                </p>
                <p className="text-[11px] text-zinc-500">
                  {t.authorRole} • {t.companyName}
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => openEdit(t)}
                  className="rounded-lg border border-white/10 p-1.5 text-zinc-300 hover:bg-white/10"
                >
                  <Pencil className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(t)}
                  className="rounded-lg border border-red-500/25 bg-red-500/10 p-1.5 text-red-400 hover:bg-red-500/20"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div className="flex max-h-[90vh] w-full max-w-xl flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#111114]">
            <div className="flex items-center justify-between border-b border-white/[0.08] px-6 py-4">
              <h2 className="font-display text-lg font-bold text-white">
                {editingId ? "Sửa Testimonial" : "Thêm Testimonial"}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg border border-white/10 p-1.5 text-zinc-400"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form
              onSubmit={handleSubmit}
              className="flex-1 space-y-4 overflow-y-auto p-6"
            >
              {error && (
                <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-xs text-red-300">
                  {error}
                </div>
              )}

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs text-zinc-300">
                    Tên khách hàng *
                  </label>
                  <input
                    required
                    value={form.authorName}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, authorName: e.target.value }))
                    }
                    className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3.5 py-2 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-zinc-300">
                    Chức danh *
                  </label>
                  <input
                    required
                    value={form.authorRole}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, authorRole: e.target.value }))
                    }
                    className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3.5 py-2 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-zinc-300">
                    Công ty *
                  </label>
                  <input
                    required
                    value={form.companyName}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, companyName: e.target.value }))
                    }
                    className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3.5 py-2 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-zinc-300">
                    Highlight Metric
                  </label>
                  <input
                    value={form.highlightMetric}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, highlightMetric: e.target.value }))
                    }
                    placeholder="+240% Monthly Revenue"
                    className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3.5 py-2 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-zinc-300">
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
                    className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3.5 py-2 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-zinc-300">
                    Liên kết Case Study
                  </label>
                  <select
                    value={form.caseStudyId}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, caseStudyId: e.target.value }))
                    }
                    className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3 py-2 text-xs text-white"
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
                <label className="mb-1 block text-xs text-zinc-300">
                  Avatar URL (tùy chọn)
                </label>
                <input
                  value={form.avatarUrl}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, avatarUrl: e.target.value }))
                  }
                  className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3.5 py-2 text-xs text-white"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs text-zinc-300">
                  Lời đánh giá (Quote) *
                </label>
                <textarea
                  rows={4}
                  required
                  value={form.quote}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, quote: e.target.value }))
                  }
                  className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3.5 py-2 text-sm text-white"
                />
              </div>

              <div className="flex gap-6">
                <label className="flex items-center gap-2 text-xs text-zinc-200">
                  <input
                    type="checkbox"
                    checked={form.isFeatured}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, isFeatured: e.target.checked }))
                    }
                    className="h-4 w-4 accent-emerald-500"
                  />
                  <span>Featured</span>
                </label>
                <label className="flex items-center gap-2 text-xs text-zinc-200">
                  <input
                    type="checkbox"
                    checked={form.isPublished}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, isPublished: e.target.checked }))
                    }
                    className="h-4 w-4 accent-emerald-500"
                  />
                  <span>Published</span>
                </label>
              </div>

              <div className="flex justify-end gap-3 border-t border-white/[0.08] pt-4">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-full border border-white/15 px-4 py-2 text-xs text-zinc-300"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-5 py-2 text-xs font-semibold text-zinc-950"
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
