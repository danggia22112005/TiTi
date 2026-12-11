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
    <div className="min-h-screen bg-[#070709] text-zinc-100 lg:flex">
      {/* Mobile Topbar */}
      <div className="flex h-14 items-center justify-between border-b border-white/[0.08] bg-[#111114] px-4 lg:hidden">
        <Link
          href="/admin"
          className="font-display text-base font-bold text-white"
        >
          TiTi<span className="text-amber-400">CMS</span>
        </Link>
        <button
          type="button"
          onClick={() => setSidebarOpen((p) => !p)}
          aria-label="Toggle admin sidebar"
          className="rounded-lg border border-white/10 p-2 text-zinc-300"
        >
          {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-white/[0.08] bg-[#111114] transition-transform lg:static lg:translate-x-0",
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex h-16 items-center justify-between border-b border-white/[0.06] px-5">
          <Link
            href="/admin"
            className="flex items-center gap-2.5 font-display text-base font-bold text-white"
          >
            <span className="h-2.5 w-2.5 rounded-sm bg-amber-400 shadow-[0_0_10px_rgba(250,204,21,0.7)]" />
            <span>
              TiTi<span className="text-amber-400">Studio</span> CMS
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
                    ? "bg-amber-400/15 text-amber-300 ring-1 ring-amber-400/35"
                    : "text-zinc-400 hover:bg-white/[0.04] hover:text-white"
                )}
              >
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-white/[0.06] p-4">
          <div className="mb-3 rounded-xl border border-white/[0.06] bg-zinc-950/60 px-3 py-2.5">
            <p className="truncate text-xs font-semibold text-white">
              {userName}
            </p>
            <p className="truncate font-mono text-[11px] text-zinc-500">
              {userEmail}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/"
              className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-white/10 py-2 text-xs font-medium text-zinc-300 transition hover:bg-white/5"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>Website</span>
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-red-500/25 bg-red-500/10 py-2 text-xs font-medium text-red-300 transition hover:bg-red-500/20"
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
          className="fixed inset-0 z-30 bg-black/60 lg:hidden"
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
