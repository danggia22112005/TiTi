import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#09090B] px-4 text-center">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">
        404 • NOT FOUND
      </p>
      <h1 className="mt-3 font-display text-4xl font-bold text-white sm:text-5xl">
        Không tìm thấy trang bạn yêu cầu
      </h1>
      <p className="mt-3 max-w-md text-sm text-zinc-400">
        Liên kết có thể đã thay đổi hoặc nội dung chưa được xuất bản.
      </p>
      <Link
        href="/"
        className="mt-7 inline-flex items-center gap-2 rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-emerald-400"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Quay về trang chủ</span>
      </Link>
    </main>
  );
}
