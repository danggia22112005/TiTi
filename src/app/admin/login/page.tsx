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
      className="mt-8 space-y-5 rounded-3xl border border-zinc-200 bg-white p-7 shadow-sm sm:p-8"
    >
      <div>
        <label
          htmlFor="admin-email"
          className="mb-1.5 block text-xs font-medium text-zinc-700"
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
          className="w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 placeholder-zinc-400 focus:border-zinc-950 focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="admin-password"
          className="mb-1.5 block text-xs font-medium text-zinc-700"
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
          className="w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 placeholder-zinc-400 focus:border-zinc-950 focus:outline-none"
        />
      </div>

      <button
        type="submit"
        disabled={isBusy}
        className="flex w-full items-center justify-center gap-2 rounded-full bg-zinc-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-zinc-800 disabled:opacity-60"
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
          className="flex items-start gap-2.5 rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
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
    <main className="flex min-h-screen items-center justify-center bg-zinc-50 px-4 py-16 text-zinc-950">
      <div className="w-full max-w-md">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500 transition hover:text-zinc-950"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Quay lại trang chủ</span>
        </Link>

        <div className="mt-6 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-zinc-950 text-white">
            <Lock className="h-5 w-5" />
          </div>
          <div>
            <h1 className="font-display text-2xl font-bold text-zinc-950">
              TiTi Studio CMS
            </h1>
            <p className="text-xs text-zinc-500">
              Đăng nhập để quản lý Leads, Case Studies &amp; Nội dung
            </p>
          </div>
        </div>

        <Suspense
          fallback={
            <div className="mt-8 rounded-3xl border border-zinc-200 bg-white p-8 text-center text-sm text-zinc-500">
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
