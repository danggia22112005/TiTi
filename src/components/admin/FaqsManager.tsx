"use client";

import { FormEvent, useState } from "react";
import { Loader2, Pencil, Plus, Trash2, X } from "lucide-react";
import { FAQ_CATEGORIES, type FaqCategory, type FaqItemDTO } from "@/types";

interface FaqFormState {
  question: string;
  answer: string;
  category: FaqCategory;
  displayOrder: number;
  isPublished: boolean;
}

const EMPTY_FORM: FaqFormState = {
  question: "",
  answer: "",
  category: "GENERAL",
  displayOrder: 0,
  isPublished: true,
};

export function FaqsManager({ initialFaqs }: { initialFaqs: FaqItemDTO[] }) {
  const [items, setItems] = useState<FaqItemDTO[]>(initialFaqs);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<FaqFormState>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function openCreate() {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setError(null);
    setModalOpen(true);
  }

  function openEdit(faq: FaqItemDTO) {
    setEditingId(faq.id);
    setForm({
      question: faq.question,
      answer: faq.answer,
      category: faq.category,
      displayOrder: faq.displayOrder,
      isPublished: faq.isPublished,
    });
    setError(null);
    setModalOpen(true);
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);

    try {
      const url = editingId ? `/api/faqs/${editingId}` : "/api/faqs";
      const res = await fetch(url, {
        method: editingId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json?.error?.message || "Lưu FAQ thất bại.");
        return;
      }

      const saved: FaqItemDTO = json.data;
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

  async function handleDelete(faq: FaqItemDTO) {
    if (!window.confirm(`Xóa câu hỏi "${faq.question}"?`)) return;
    const res = await fetch(`/api/faqs/${faq.id}`, { method: "DELETE" });
    if (res.ok) {
      setItems((prev) => prev.filter((it) => it.id !== faq.id));
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-bold text-zinc-950 sm:text-3xl">
            Quản lý FAQs
          </h1>
          <p className="mt-1 text-sm text-zinc-600">
            Thêm, sửa hoặc sắp xếp các câu hỏi thường gặp hiển thị trên trang
            chủ.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 rounded-full bg-zinc-950 px-5 py-2.5 text-xs font-semibold text-white hover:bg-zinc-800"
        >
          <Plus className="h-4 w-4" />
          <span>Thêm FAQ</span>
        </button>
      </div>

      <div className="space-y-3">
        {items.map((faq) => (
          <div
            key={faq.id}
            className="flex flex-col justify-between gap-4 rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm sm:flex-row sm:items-start"
          >
            <div>
              <div className="flex items-center gap-2">
                <span className="rounded-md border border-zinc-200 bg-zinc-100 px-2 py-0.5 font-mono text-[10px] font-medium text-zinc-800">
                  {faq.category}
                </span>
                <span className="font-mono text-[11px] text-zinc-500">
                  Order #{faq.displayOrder}
                </span>
              </div>
              <h2 className="mt-2 font-display text-base font-bold text-zinc-950">
                {faq.question}
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-600">
                {faq.answer}
              </p>
            </div>

            <div className="flex shrink-0 gap-2">
              <button
                type="button"
                onClick={() => openEdit(faq)}
                className="rounded-lg border border-zinc-200 p-1.5 text-zinc-700 hover:bg-zinc-100"
              >
                <Pencil className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => handleDelete(faq)}
                className="rounded-lg border border-red-200 bg-red-50 p-1.5 text-red-600 hover:bg-red-100"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-xl overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-zinc-200 px-6 py-4">
              <h2 className="font-display text-lg font-bold text-zinc-950">
                {editingId ? "Sửa FAQ" : "Thêm FAQ mới"}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg border border-zinc-200 p-1.5 text-zinc-500"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 p-6">
              {error && (
                <div className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-xs text-red-700">
                  {error}
                </div>
              )}

              <div>
                <label className="mb-1 block text-xs text-zinc-700">
                  Câu hỏi *
                </label>
                <input
                  required
                  value={form.question}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, question: e.target.value }))
                  }
                  className="w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2 text-sm text-zinc-950"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs text-zinc-700">
                  Câu trả lời *
                </label>
                <textarea
                  rows={4}
                  required
                  value={form.answer}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, answer: e.target.value }))
                  }
                  className="w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2 text-sm text-zinc-950"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-xs text-zinc-700">
                    Danh mục
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) =>
                      setForm((p) => ({
                        ...p,
                        category: e.target.value as FaqCategory,
                      }))
                    }
                    className="w-full rounded-xl border border-zinc-300 bg-white px-3 py-2 text-xs text-zinc-950"
                  >
                    {FAQ_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs text-zinc-700">
                    Thứ tự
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
                    className="w-full rounded-xl border border-zinc-300 bg-white px-3 py-2 text-xs text-zinc-950"
                  />
                </div>
                <label className="flex items-center gap-2 pt-5 text-xs text-zinc-700">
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
                  <span>{editingId ? "Cập nhật" : "Thêm FAQ"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
