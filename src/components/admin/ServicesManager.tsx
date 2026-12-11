"use client";

import { FormEvent, useState } from "react";
import { Loader2, Pencil, Plus, Trash2, X } from "lucide-react";
import { slugify } from "@/lib/cn";
import { AVAILABLE_ICONS, ServiceIcon } from "@/components/ui/IconMap";
import type { ServiceDTO } from "@/types";

interface ServiceFormState {
  title: string;
  slug: string;
  shortDescription: string;
  description: string;
  icon: string;
  deliverablesText: string;
  startingPrice: string;
  badge: string;
  displayOrder: number;
  isFeatured: boolean;
  isPublished: boolean;
}

const EMPTY_FORM: ServiceFormState = {
  title: "",
  slug: "",
  shortDescription: "",
  description: "",
  icon: "Sparkles",
  deliverablesText: "",
  startingPrice: "Custom Proposal",
  badge: "",
  displayOrder: 0,
  isFeatured: true,
  isPublished: true,
};

export function ServicesManager({
  initialServices,
}: {
  initialServices: ServiceDTO[];
}) {
  const [items, setItems] = useState<ServiceDTO[]>(initialServices);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<ServiceFormState>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function openCreate() {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setError(null);
    setModalOpen(true);
  }

  function openEdit(s: ServiceDTO) {
    setEditingId(s.id);
    setForm({
      title: s.title,
      slug: s.slug,
      shortDescription: s.shortDescription,
      description: s.description,
      icon: s.icon,
      deliverablesText: s.deliverables.join("\n"),
      startingPrice: s.startingPrice ?? "",
      badge: s.badge ?? "",
      displayOrder: s.displayOrder,
      isFeatured: s.isFeatured,
      isPublished: s.isPublished,
    });
    setError(null);
    setModalOpen(true);
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);

    const deliverables = form.deliverablesText
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);

    const payload = {
      title: form.title,
      slug: form.slug.trim() || slugify(form.title),
      shortDescription: form.shortDescription,
      description: form.description,
      icon: form.icon,
      deliverables,
      startingPrice: form.startingPrice || null,
      badge: form.badge || null,
      displayOrder: form.displayOrder,
      isFeatured: form.isFeatured,
      isPublished: form.isPublished,
    };

    try {
      const url = editingId ? `/api/services/${editingId}` : "/api/services";
      const res = await fetch(url, {
        method: editingId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json?.error?.message || "Lưu dịch vụ thất bại.");
        return;
      }

      const saved: ServiceDTO = json.data;
      if (editingId) {
        setItems((prev) => prev.map((it) => (it.id === saved.id ? saved : it)));
      } else {
        setItems((prev) => [...prev, saved]);
      }
      setModalOpen(false);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(s: ServiceDTO) {
    if (!window.confirm(`Xóa dịch vụ "${s.title}"?`)) return;
    const res = await fetch(`/api/services/${s.id}`, { method: "DELETE" });
    if (res.ok) {
      setItems((prev) => prev.filter((it) => it.id !== s.id));
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">
            Quản lý Services
          </h1>
          <p className="mt-1 text-sm text-zinc-400">
            Cấu hình các gói dịch vụ, deliverables và mức giá tham khảo.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-5 py-2.5 text-xs font-semibold text-zinc-950 hover:bg-emerald-400"
        >
          <Plus className="h-4 w-4" />
          <span>Thêm Service</span>
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {items.map((s) => (
          <div
            key={s.id}
            className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#111114] p-5"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-500/25 bg-emerald-500/10 text-emerald-400">
                    <ServiceIcon name={s.icon} className="h-4 w-4" />
                  </div>
                  <div>
                    <h2 className="font-display text-base font-bold text-white">
                      {s.title}
                    </h2>
                    <p className="font-mono text-[11px] text-zinc-500">
                      /{s.slug} • Order #{s.displayOrder}
                    </p>
                  </div>
                </div>
                <span className="rounded-full border border-white/10 px-2.5 py-0.5 font-mono text-[10px] text-zinc-300">
                  {s.isPublished ? "PUBLISHED" : "HIDDEN"}
                </span>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-zinc-400">
                {s.shortDescription}
              </p>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-white/[0.06] pt-4">
              <span className="font-mono text-xs text-emerald-400">
                {s.startingPrice || "Custom"}
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => openEdit(s)}
                  className="rounded-lg border border-white/10 p-1.5 text-zinc-300 hover:bg-white/10"
                >
                  <Pencil className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(s)}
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
          <div className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#111114]">
            <div className="flex items-center justify-between border-b border-white/[0.08] px-6 py-4">
              <h2 className="font-display text-lg font-bold text-white">
                {editingId ? "Chỉnh sửa Service" : "Thêm Service mới"}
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
                    Tên dịch vụ *
                  </label>
                  <input
                    required
                    value={form.title}
                    onChange={(e) => {
                      const title = e.target.value;
                      setForm((p) => ({
                        ...p,
                        title,
                        slug: editingId ? p.slug : slugify(title),
                      }));
                    }}
                    className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3.5 py-2 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-zinc-300">
                    Slug *
                  </label>
                  <input
                    required
                    value={form.slug}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, slug: e.target.value }))
                    }
                    className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3.5 py-2 font-mono text-xs text-white"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-zinc-300">
                    Icon
                  </label>
                  <select
                    value={form.icon}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, icon: e.target.value }))
                    }
                    className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3 py-2 text-xs text-white"
                  >
                    {AVAILABLE_ICONS.map((icon) => (
                      <option key={icon} value={icon}>
                        {icon}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs text-zinc-300">
                    Giá tham khảo
                  </label>
                  <input
                    value={form.startingPrice}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, startingPrice: e.target.value }))
                    }
                    className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3.5 py-2 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-zinc-300">
                    Badge (tùy chọn)
                  </label>
                  <input
                    value={form.badge}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, badge: e.target.value }))
                    }
                    placeholder="Most Popular"
                    className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3.5 py-2 text-sm text-white"
                  />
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
                    className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3.5 py-2 text-sm text-white"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs text-zinc-300">
                  Mô tả ngắn *
                </label>
                <textarea
                  rows={2}
                  required
                  value={form.shortDescription}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, shortDescription: e.target.value }))
                  }
                  className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3.5 py-2 text-sm text-white"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs text-zinc-300">
                  Mô tả chi tiết *
                </label>
                <textarea
                  rows={3}
                  required
                  value={form.description}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, description: e.target.value }))
                  }
                  className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3.5 py-2 text-sm text-white"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs text-zinc-300">
                  Deliverables (mỗi dòng 1 mục)
                </label>
                <textarea
                  rows={4}
                  value={form.deliverablesText}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, deliverablesText: e.target.value }))
                  }
                  placeholder={"16 kịch bản Short-form/tháng\n4 video YouTube Long-form/tháng"}
                  className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3.5 py-2 text-xs text-white"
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
                  <span>Featured trên Trang chủ</span>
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
                  <span>{editingId ? "Cập nhật" : "Tạo Service"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
