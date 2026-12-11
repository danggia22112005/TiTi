"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import {
  ExternalLink,
  Loader2,
  Pencil,
  Plus,
  Search,
  Trash2,
  X,
} from "lucide-react";
import { cn, slugify } from "@/lib/cn";
import {
  CASE_STUDY_STATUSES,
  type CaseStudyDTO,
  type CaseStudyMetric,
  type CaseStudyStatus,
  type ServiceSummaryDTO,
} from "@/types";

interface CaseStudyFormState {
  title: string;
  slug: string;
  clientName: string;
  industry: string;
  summary: string;
  challenge: string;
  solution: string;
  results: string;
  coverImageUrl: string;
  projectDuration: string;
  status: CaseStudyStatus;
  isFeatured: boolean;
  displayOrder: number;
  serviceIds: string[];
  metrics: CaseStudyMetric[];
}

const EMPTY_FORM: CaseStudyFormState = {
  title: "",
  slug: "",
  clientName: "",
  industry: "Trading Education",
  summary: "",
  challenge: "",
  solution: "",
  results: "",
  coverImageUrl:
    "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
  projectDuration: "90 Days",
  status: "PUBLISHED",
  isFeatured: true,
  displayOrder: 0,
  serviceIds: [],
  metrics: [{ label: "Monthly Revenue", value: "$80K", delta: "+180%" }],
};

export function CaseStudiesManager({
  initialCaseStudies,
  services,
}: {
  initialCaseStudies: CaseStudyDTO[];
  services: ServiceSummaryDTO[];
}) {
  const [items, setItems] = useState<CaseStudyDTO[]>(initialCaseStudies);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<CaseStudyFormState>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const filtered = items.filter((cs) => {
    if (statusFilter && cs.status !== statusFilter) return false;
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      if (
        !`${cs.title} ${cs.clientName} ${cs.industry}`.toLowerCase().includes(q)
      ) {
        return false;
      }
    }
    return true;
  });

  function openCreate() {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setError(null);
    setModalOpen(true);
  }

  function openEdit(cs: CaseStudyDTO) {
    setEditingId(cs.id);
    setForm({
      title: cs.title,
      slug: cs.slug,
      clientName: cs.clientName,
      industry: cs.industry,
      summary: cs.summary,
      challenge: cs.challenge,
      solution: cs.solution,
      results: cs.results,
      coverImageUrl: cs.coverImageUrl,
      projectDuration: cs.projectDuration ?? "",
      status: cs.status,
      isFeatured: cs.isFeatured,
      displayOrder: cs.displayOrder,
      serviceIds: cs.services.map((s) => s.id),
      metrics:
        cs.metrics.length > 0
          ? cs.metrics
          : [{ label: "", value: "", delta: "" }],
    });
    setError(null);
    setModalOpen(true);
  }

  function toggleService(serviceId: string) {
    setForm((prev) => ({
      ...prev,
      serviceIds: prev.serviceIds.includes(serviceId)
        ? prev.serviceIds.filter((id) => id !== serviceId)
        : [...prev.serviceIds, serviceId],
    }));
  }

  function updateMetric(
    index: number,
    field: keyof CaseStudyMetric,
    value: string
  ) {
    setForm((prev) => {
      const next = [...prev.metrics];
      next[index] = { ...next[index], [field]: value };
      return { ...prev, metrics: next };
    });
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);

    const cleanMetrics = form.metrics.filter(
      (m) => m.label.trim() && m.value.trim()
    );

    const payload = {
      ...form,
      slug: form.slug.trim() || slugify(form.title),
      projectDuration: form.projectDuration || null,
      metrics: cleanMetrics,
    };

    try {
      const url = editingId
        ? `/api/case-studies/${editingId}`
        : "/api/case-studies";
      const method = editingId ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const json = await res.json();
      if (!res.ok) {
        const detailMsg = json?.error?.details
          ? Object.values(json.error.details as Record<string, string[]>)
              .flat()
              .join(" • ")
          : null;
        setError(detailMsg || json?.error?.message || "Lưu thất bại.");
        return;
      }

      const saved: CaseStudyDTO = json.data;
      if (editingId) {
        setItems((prev) =>
          prev.map((item) => (item.id === saved.id ? saved : item))
        );
      } else {
        setItems((prev) => [saved, ...prev]);
      }
      setModalOpen(false);
    } catch {
      setError("Không thể kết nối máy chủ.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(cs: CaseStudyDTO) {
    if (!window.confirm(`Xóa Case Study "${cs.title}"?`)) return;
    const res = await fetch(`/api/case-studies/${cs.id}`, { method: "DELETE" });
    if (res.ok) {
      setItems((prev) => prev.filter((item) => item.id !== cs.id));
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">
            Quản lý Case Studies
          </h1>
          <p className="mt-1 text-sm text-zinc-400">
            Thêm mới, chỉnh sửa KPI và quản lý trạng thái hiển thị dự án trên
            trang chủ.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-5 py-2.5 text-xs font-semibold text-zinc-950 transition hover:bg-emerald-400"
        >
          <Plus className="h-4 w-4" />
          <span>Thêm Case Study</span>
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 rounded-2xl border border-white/[0.08] bg-[#111114] p-4 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-500" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Tìm theo tiêu đề, khách hàng, ngành..."
            className="w-full rounded-xl border border-white/10 bg-zinc-950 py-2 pr-3 pl-9 text-xs text-white placeholder-zinc-500 focus:border-emerald-500 focus:outline-none"
          />
        </div>
        <select
          aria-label="Lọc theo trạng thái"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-xl border border-white/10 bg-zinc-950 px-3 py-2 text-xs text-zinc-200 focus:border-emerald-500 focus:outline-none"
        >
          <option value="">Tất cả trạng thái</option>
          {CASE_STUDY_STATUSES.map((st) => (
            <option key={st} value={st}>
              {st}
            </option>
          ))}
        </select>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111114]">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-white/[0.06] font-mono text-[11px] uppercase text-zinc-500">
                <th className="px-5 py-3.5">Dự án</th>
                <th className="px-5 py-3.5">Ngành</th>
                <th className="px-5 py-3.5">Trạng thái</th>
                <th className="px-5 py-3.5 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.05]">
              {filtered.map((cs) => (
                <tr key={cs.id} className="hover:bg-white/[0.02]">
                  <td className="px-5 py-4">
                    <div className="font-semibold text-white">{cs.title}</div>
                    <div className="mt-0.5 text-xs text-zinc-400">
                      {cs.clientName} • /{cs.slug}
                      {cs.isFeatured && (
                        <span className="ml-2 font-mono text-[10px] text-emerald-400">
                          ★ Featured
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-5 py-4 text-xs text-zinc-300">
                    {cs.industry}
                  </td>
                  <td className="px-5 py-4">
                    <span
                      className={cn(
                        "rounded-full border px-2.5 py-0.5 font-mono text-[11px]",
                        cs.status === "PUBLISHED"
                          ? "border-emerald-500/35 bg-emerald-500/15 text-emerald-300"
                          : cs.status === "DRAFT"
                            ? "border-amber-500/35 bg-amber-500/15 text-amber-300"
                            : "border-zinc-600 bg-zinc-800 text-zinc-400"
                      )}
                    >
                      {cs.status}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-right">
                    <div className="inline-flex items-center gap-2">
                      {cs.status === "PUBLISHED" && (
                        <Link
                          href={`/case-studies/${cs.slug}`}
                          target="_blank"
                          className="rounded-lg border border-white/10 p-1.5 text-zinc-400 hover:text-white"
                          title="Xem trên website"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                        </Link>
                      )}
                      <button
                        type="button"
                        onClick={() => openEdit(cs)}
                        aria-label={`Sửa ${cs.title}`}
                        className="rounded-lg border border-white/10 p-1.5 text-zinc-300 hover:bg-white/10"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(cs)}
                        aria-label={`Xóa ${cs.title}`}
                        className="rounded-lg border border-red-500/25 bg-red-500/10 p-1.5 text-red-400 hover:bg-red-500/20"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create / Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#111114]">
            <div className="flex items-center justify-between border-b border-white/[0.08] px-6 py-4">
              <h2 className="font-display text-lg font-bold text-white">
                {editingId ? "Chỉnh sửa Case Study" : "Thêm Case Study mới"}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg border border-white/10 p-1.5 text-zinc-400 hover:text-white"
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
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs text-zinc-300">
                    Tiêu đề Case Study *
                  </label>
                  <input
                    required
                    value={form.title}
                    onChange={(e) => {
                      const title = e.target.value;
                      setForm((prev) => ({
                        ...prev,
                        title,
                        slug: editingId ? prev.slug : slugify(title),
                      }));
                    }}
                    className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3.5 py-2 text-sm text-white focus:border-emerald-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs text-zinc-300">
                    Slug URL *
                  </label>
                  <input
                    required
                    value={form.slug}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, slug: e.target.value }))
                    }
                    className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3.5 py-2 font-mono text-xs text-white focus:border-emerald-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs text-zinc-300">
                    Tên khách hàng *
                  </label>
                  <input
                    required
                    value={form.clientName}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, clientName: e.target.value }))
                    }
                    className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3.5 py-2 text-sm text-white focus:border-emerald-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs text-zinc-300">
                    Ngành hàng *
                  </label>
                  <input
                    required
                    value={form.industry}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, industry: e.target.value }))
                    }
                    className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3.5 py-2 text-sm text-white focus:border-emerald-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs text-zinc-300">
                    Thời lượng dự án
                  </label>
                  <input
                    value={form.projectDuration}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, projectDuration: e.target.value }))
                    }
                    placeholder="90 Days"
                    className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3.5 py-2 text-sm text-white focus:border-emerald-500 focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs text-zinc-300">
                    Cover Image URL *
                  </label>
                  <input
                    required
                    value={form.coverImageUrl}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, coverImageUrl: e.target.value }))
                    }
                    className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3.5 py-2 text-xs text-white focus:border-emerald-500 focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs text-zinc-300">
                    Tóm tắt ngắn (Summary) *
                  </label>
                  <textarea
                    rows={2}
                    required
                    value={form.summary}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, summary: e.target.value }))
                    }
                    className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3.5 py-2 text-sm text-white focus:border-emerald-500 focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs text-zinc-300">
                    Challenge (Bài toán) *
                  </label>
                  <textarea
                    rows={2}
                    required
                    value={form.challenge}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, challenge: e.target.value }))
                    }
                    className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3.5 py-2 text-sm text-white focus:border-emerald-500 focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs text-zinc-300">
                    Solution (Giải pháp) *
                  </label>
                  <textarea
                    rows={2}
                    required
                    value={form.solution}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, solution: e.target.value }))
                    }
                    className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3.5 py-2 text-sm text-white focus:border-emerald-500 focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs text-zinc-300">
                    Results (Kết quả chi tiết) *
                  </label>
                  <textarea
                    rows={2}
                    required
                    value={form.results}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, results: e.target.value }))
                    }
                    className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3.5 py-2 text-sm text-white focus:border-emerald-500 focus:outline-none"
                  />
                </div>
              </div>

              {/* KPI Metrics Builder */}
              <div className="rounded-2xl border border-white/[0.08] bg-zinc-950/60 p-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-zinc-300">
                    Chỉ số KPI nổi bật (Metrics)
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setForm((p) => ({
                        ...p,
                        metrics: [
                          ...p.metrics,
                          { label: "", value: "", delta: "" },
                        ],
                      }))
                    }
                    className="text-xs font-semibold text-emerald-400 hover:text-emerald-300"
                  >
                    + Thêm KPI
                  </button>
                </div>
                <div className="mt-3 space-y-2">
                  {form.metrics.map((m, idx) => (
                    <div key={idx} className="grid grid-cols-12 gap-2">
                      <input
                        placeholder="Label (vd: Monthly Revenue)"
                        value={m.label}
                        onChange={(e) =>
                          updateMetric(idx, "label", e.target.value)
                        }
                        className="col-span-5 rounded-lg border border-white/10 bg-zinc-900 px-2.5 py-1.5 text-xs text-white"
                      />
                      <input
                        placeholder="Value ($120K)"
                        value={m.value}
                        onChange={(e) =>
                          updateMetric(idx, "value", e.target.value)
                        }
                        className="col-span-3 rounded-lg border border-white/10 bg-zinc-900 px-2.5 py-1.5 text-xs text-white"
                      />
                      <input
                        placeholder="Delta (+240%)"
                        value={m.delta ?? ""}
                        onChange={(e) =>
                          updateMetric(idx, "delta", e.target.value)
                        }
                        className="col-span-3 rounded-lg border border-white/10 bg-zinc-900 px-2.5 py-1.5 text-xs text-white"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setForm((p) => ({
                            ...p,
                            metrics: p.metrics.filter((_, i) => i !== idx),
                          }))
                        }
                        className="col-span-1 flex items-center justify-center rounded-lg border border-white/10 text-zinc-400 hover:text-red-400"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Linked Services */}
              <div>
                <p className="mb-2 text-xs font-medium text-zinc-300">
                  Dịch vụ đã triển khai
                </p>
                <div className="flex flex-wrap gap-2">
                  {services.map((srv) => {
                    const checked = form.serviceIds.includes(srv.id);
                    return (
                      <button
                        key={srv.id}
                        type="button"
                        onClick={() => toggleService(srv.id)}
                        className={cn(
                          "rounded-full border px-3 py-1 text-xs font-medium transition",
                          checked
                            ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-300"
                            : "border-white/10 text-zinc-400 hover:text-white"
                        )}
                      >
                        {srv.title}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Status & Featured */}
              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-xs text-zinc-300">
                    Trạng thái
                  </label>
                  <select
                    value={form.status}
                    onChange={(e) =>
                      setForm((p) => ({
                        ...p,
                        status: e.target.value as CaseStudyStatus,
                      }))
                    }
                    className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3 py-2 text-xs text-white"
                  >
                    {CASE_STUDY_STATUSES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs text-zinc-300">
                    Thứ tự hiển thị
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={form.displayOrder}
                    onChange={(e) =>
                      setForm((p) => ({
                        ...p,
                        displayOrder: Number(e.target.value) || 0,
                      }))
                    }
                    className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3 py-2 text-xs text-white"
                  />
                </div>

                <label className="flex items-center gap-2 pt-5 text-xs text-zinc-200">
                  <input
                    type="checkbox"
                    checked={form.isFeatured}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, isFeatured: e.target.checked }))
                    }
                    className="h-4 w-4 accent-emerald-500"
                  />
                  <span>Hiển thị nổi bật trên Trang chủ</span>
                </label>
              </div>

              <div className="flex items-center justify-end gap-3 border-t border-white/[0.08] pt-4">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-full border border-white/15 px-4 py-2 text-xs font-semibold text-zinc-300"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-5 py-2 text-xs font-semibold text-zinc-950 hover:bg-emerald-400 disabled:opacity-60"
                >
                  {saving && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                  <span>{editingId ? "Cập nhật" : "Tạo Case Study"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
