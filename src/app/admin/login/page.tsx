"use client";

import { FormEvent, Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AlertCircle, ArrowLeft, Loader2, Lock } from "lucide-react";

function getSafeRedirectPath(raw: string | null): string {
  if (!raw || !raw.startsWith("/") || raw.startsWith("//")) {
    return "/admin";
  }
  return raw;
}

function AdminLoginForm() {
  const searchParams = useSearchParams();
  const redirectTo = getSafeRedirectPath(searchParams.get("redirect"));

  const isDev = process.env.NODE_ENV !== "production";
  const [email, setEmail] = useState(isDev ? "admin@titistudio.com" : "");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [redirecting, setRedirecting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        cache: "no-store",
        body: JSON.stringify({ email: email.trim(), password }),
      });

      const rawText = await res.text();
      let json: {
        error?: { message?: string; details?: Record<string, string[]> };
      } | null = null;
      try {
        json = rawText ? JSON.parse(rawText) : null;
      } catch {
        json = null;
      }

      if (!res.ok) {
        const detailText = json?.error?.details
          ? Object.values(json.error.details).flat().join(" • ")
          : null;
        const msg =
          detailText ||
          json?.error?.message ||
          (res.status >= 500
            ? `Lỗi máy chủ (${res.status}). Cơ sở dữ liệu có thể đang khởi động lại, vui lòng thử lại.`
            : `Đăng nhập thất bại (HTTP ${res.status}). Vui lòng kiểm tra lại thông tin.`);
        setError(msg);
        setSubmitting(false);
        return;
      }

      // Dùng full navigation để trình duyệt gửi chắc chắn cookie HttpOnly vừa set,
      // tránh race-condition với client router cache trên Next.js App Router
      setRedirecting(true);
      window.location.assign(redirectTo);
    } catch {
      setError(
        "Không thể kết nối tới máy chủ (lỗi mạng hoặc timeout). Vui lòng thử lại."
      );
      setSubmitting(false);
    }
  }

  const isBusy = submitting || redirecting;

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-8 space-y-5 rounded-3xl border border-white/[0.08] bg-[#111114] p-7 sm:p-8"
    >
      <div>
        <label
          htmlFor="admin-email"
          className="mb-1.5 block text-xs font-medium text-zinc-300"
        >
          Email quản trị
        </label>
        <input
          id="admin-email"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="admin@titistudio.com"
          className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3.5 py-2.5 text-sm text-white placeholder-zinc-600 focus:border-emerald-500 focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="admin-password"
          className="mb-1.5 block text-xs font-medium text-zinc-300"
        >
          Mật khẩu
        </label>
        <input
          id="admin-password"
          type="password"
          required
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••••••••"
          className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3.5 py-2.5 text-sm text-white placeholder-zinc-600 focus:border-emerald-500 focus:outline-none"
        />
      </div>

      <button
        type="submit"
        disabled={isBusy}
        className="flex w-full items-center justify-center gap-2 rounded-full bg-emerald-500 px-5 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-emerald-400 disabled:opacity-60"
      >
        {isBusy ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>
              {redirecting ? "Đang vào trang quản trị..." : "Đang xác thực..."}
            </span>
          </>
        ) : (
          <span>Đăng nhập Admin CMS</span>
        )}
      </button>

      {error && (
        <div
          role="alert"
          aria-live="assertive"
          className="flex items-start gap-2.5 rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
          <span>{error}</span>
        </div>
      )}

      {isDev && (
        <p className="text-center font-mono text-[11px] text-zinc-500">
          Dev Seed: admin@titistudio.com / AdminPassword123!
        </p>
      )}
    </form>
  );
}

export default function AdminLoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#09090B] px-4 py-16">
      <div className="w-full max-w-md">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 transition hover:text-emerald-400"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Quay lại trang chủ</span>
        </Link>

        <div className="mt-6 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
            <Lock className="h-5 w-5" />
          </div>
          <div>
            <h1 className="font-display text-2xl font-bold text-white">
              TiTi Studio CMS
            </h1>
            <p className="text-xs text-zinc-400">
              Đăng nhập để quản lý Leads, Case Studies &amp; Nội dung
            </p>
          </div>
        </div>

        <Suspense
          fallback={
            <div className="mt-8 rounded-3xl border border-white/10 bg-[#111114] p-8 text-center text-sm text-zinc-400">
              Đang tải...
            </div>
          }
        >
          <AdminLoginForm />
        </Suspense>
      </div>
    </main>
  );
}
