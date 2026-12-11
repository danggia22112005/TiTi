import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-zinc-50 text-zinc-900">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 font-display text-lg font-bold tracking-tight text-zinc-950"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-950 text-white">
                <span className="h-2.5 w-2.5 rounded-sm bg-white" />
              </span>
              <span>
                TiTi<span className="font-normal text-zinc-500">Studio</span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-zinc-600">
              Đối tác chiến lược nội dung, sản xuất video giữ chân cao và kiến
              trúc phễu chuyển đổi dành cho Trading Coaches, FinTech và thương
              hiệu dẫn đầu.
            </p>
            <div className="mt-6 flex items-center gap-4 text-xs text-zinc-500">
              <span>hello@titistudio.com</span>
              <span>•</span>
              <span>Ho Chi Minh City &amp; Global</span>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-900">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-zinc-600">
              <li>
                <Link href="/" className="transition hover:text-zinc-950">
                  Trang chủ
                </Link>
              </li>
              <li>
                <Link href="/services" className="transition hover:text-zinc-950">
                  Dịch vụ cốt lõi
                </Link>
              </li>
              <li>
                <Link
                  href="/case-studies"
                  className="transition hover:text-zinc-950"
                >
                  Case Studies
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-zinc-950">
                  Đặt lịch Discovery Call
                </Link>
              </li>
            </ul>
          </div>

          {/* CTA & Portal */}
          <div className="md:col-span-4">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-900">
              Sẵn sàng tăng trưởng?
            </h3>
            <p className="mt-4 text-sm text-zinc-600">
              Đặt lịch trao đổi 1-1 dài 30 phút để audit kênh nội dung và phễu
              chuyển đổi hiện tại của bạn.
            </p>
            <Link
              href="/contact"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-950 underline underline-offset-4 transition hover:text-zinc-700"
            >
              <span>Đặt lịch tư vấn ngay</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <div className="mt-6">
              <Link
                href="/admin"
                className="text-xs text-zinc-500 transition hover:text-zinc-950"
              >
                Admin CMS Portal →
              </Link>
            </div>
          </div>
        </div>

        {/* Disclaimer & Copyright */}
        <div className="mt-12 border-t border-zinc-200 pt-8 text-xs leading-relaxed text-zinc-500">
          <p>
            <strong className="text-zinc-700">Disclaimer:</strong> Các số liệu
            tăng trưởng, doanh thu và tỷ lệ chuyển đổi trong Case Studies phản
            ánh kết quả thực tế của từng khách hàng cụ thể và mang tính chất
            tham khảo. Kết quả thực tế phụ thuộc vào offer, thị trường, ngân
            sách và mức độ phối hợp triển khai. Nội dung trên website chỉ phục
            vụ mục đích marketing và giáo dục, không cấu thành lời khuyên đầu
            tư, tài chính hay pháp lý.
          </p>
          <div className="mt-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} TiTi Studio LLC. All rights reserved.</p>
            <p className="font-mono text-[11px] text-zinc-400">
              Built with Next.js App Router • Prisma • Framer Motion
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
