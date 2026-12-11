"use client";

import { ReactNode, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Briefcase,
  ExternalLink,
  HelpCircle,
  Inbox,
  Layers,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquareQuote,
  X,
} from "lucide-react";
import { cn } from "@/lib/cn";

const ADMIN_NAV = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { href: "/admin/bookings", label: "Leads & Bookings", icon: Inbox },
  { href: "/admin/case-studies", label: "Case Studies", icon: Briefcase },
  { href: "/admin/services", label: "Services", icon: Layers },
  {
    href: "/admin/testimonials",
    label: "Reviews & Testimonials",
    icon: MessageSquareQuote,
  },
  { href: "/admin/faqs", label: "FAQs", icon: HelpCircle },
];

export function AdminShell({
  userEmail,
  userName,
  children,
}: {
  userEmail: string;
  userName: string;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-950 lg:flex">
      {/* Mobile Topbar */}
      <div className="flex h-14 items-center justify-between border-b border-zinc-200 bg-white px-4 lg:hidden">
        <Link
          href="/admin"
          className="font-display text-base font-bold text-zinc-950"
        >
          TiTi<span className="font-normal text-zinc-500">CMS</span>
        </Link>
        <button
          type="button"
          onClick={() => setSidebarOpen((p) => !p)}
          aria-label="Toggle admin sidebar"
          className="rounded-lg border border-zinc-200 p-2 text-zinc-700"
        >
          {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-zinc-200 bg-white transition-transform lg:static lg:translate-x-0",
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex h-16 items-center justify-between border-b border-zinc-200 px-5">
          <Link
            href="/admin"
            className="flex items-center gap-2.5 font-display text-base font-bold text-zinc-950"
          >
            <span className="h-2.5 w-2.5 rounded-sm bg-zinc-950" />
            <span>
              TiTi<span className="font-normal text-zinc-500">Studio</span> CMS
            </span>
          </Link>
        </div>

        <nav className="flex-1 space-y-1 p-3">
          {ADMIN_NAV.map((item) => {
            const Icon = item.icon;
            const active = item.exact
              ? pathname === item.href
              : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition",
                  active
                    ? "bg-zinc-950 text-white"
                    : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950"
                )}
              >
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-zinc-200 p-4">
          <div className="mb-3 rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2.5">
            <p className="truncate text-xs font-semibold text-zinc-950">
              {userName}
            </p>
            <p className="truncate font-mono text-[11px] text-zinc-500">
              {userEmail}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/"
              className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-zinc-300 bg-white py-2 text-xs font-medium text-zinc-700 transition hover:bg-zinc-100"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>Website</span>
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-red-200 bg-red-50 py-2 text-xs font-medium text-red-700 transition hover:bg-red-100"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Thoát</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Overlay for mobile sidebar */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-30 bg-black/40 lg:hidden"
        />
      )}

      {/* Main Content */}
      <div className="flex-1 overflow-x-hidden">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
          {children}
        </div>
      </div>
    </div>
  );
}
