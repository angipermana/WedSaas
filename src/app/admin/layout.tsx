import Link from "next/link";
import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";
import {
  LayoutDashboard, Users, CreditCard, Settings,
  ShieldCheck, LogOut, BarChart3, ChevronRight
} from "lucide-react";
import { logout } from "@/app/(auth)/actions";

const adminNavItems = [
  { href: "/admin",         icon: LayoutDashboard, label: "Overview" },
  { href: "/admin/users",   icon: Users,           label: "Users & Subscribers" },
  { href: "/admin/revenue", icon: CreditCard,      label: "Revenue" },
  { href: "/admin/stats",   icon: BarChart3,       label: "Analytics" },
  { href: "/admin/settings",icon: Settings,        label: "Settings" },
];

// Daftar email admin yang diizinkan akses
const ADMIN_EMAILS = [
  "angi.permana@gmail.com",   // ← email kamu
  // tambahkan email admin lain di bawah sini
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  // Proteksi: harus login & harus admin
  if (!user) redirect("/login");
  if (!ADMIN_EMAILS.includes(user.email ?? "")) {
    // Bukan admin — redirect ke dashboard user biasa
    redirect("/overview");
  }

  return (
    <div className="flex min-h-screen" style={{ background: "var(--background)" }}>
      {/* ── Admin Sidebar ─────────────────────────────────────────────────────── */}
      <aside
        className="w-64 flex flex-col flex-shrink-0 border-r border-white/[0.06]"
        style={{ background: "rgba(5, 0, 15, 0.7)", backdropFilter: "blur(20px)" }}
      >
        {/* Logo */}
        <div className="h-16 flex items-center gap-2.5 px-6 border-b border-white/[0.06]">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-rose-500 to-orange-500 flex items-center justify-center shadow-lg shadow-rose-500/30">
            <ShieldCheck className="w-4 h-4 text-white" />
          </div>
          <div>
            <span className="text-white font-bold text-sm tracking-tight block">WedSaaS</span>
            <span className="text-rose-400 text-[10px] font-semibold tracking-widest uppercase">Admin Panel</span>
          </div>
        </div>

        {/* Admin Badge */}
        <div className="px-4 py-3 border-b border-white/[0.06]">
          <div
            className="flex items-center gap-2 px-3 py-2 rounded-lg"
            style={{ background: "rgba(244,63,94,0.08)", border: "1px solid rgba(244,63,94,0.2)" }}
          >
            <div className="w-1.5 h-1.5 rounded-full bg-rose-400 animate-pulse" />
            <span className="text-rose-300 text-xs font-semibold tracking-wide">SUPER ADMIN</span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-4 px-3">
          <div className="mb-2 px-3">
            <p className="text-white/30 text-[10px] uppercase tracking-widest font-semibold">Management</p>
          </div>
          <ul className="space-y-1">
            {adminNavItems.map(({ href, icon: Icon, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="group flex items-center gap-3 px-3 py-2.5 rounded-lg text-white/50 hover:text-white hover:bg-white/[0.06] transition-all duration-200 text-sm font-medium"
                >
                  <Icon className="w-4 h-4 flex-shrink-0" />
                  <span className="flex-1">{label}</span>
                  <ChevronRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-50 transition-opacity" />
                </Link>
              </li>
            ))}
          </ul>

          {/* Divider */}
          <div className="my-4 px-3">
            <div className="h-px bg-white/[0.06]" />
          </div>

          {/* Back to App */}
          <div className="px-3">
            <p className="text-white/30 text-[10px] uppercase tracking-widest font-semibold mb-2">Quick Links</p>
            <Link
              href="/overview"
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-white/30 hover:text-white/60 hover:bg-white/[0.04] transition-all text-sm"
            >
              <LayoutDashboard className="w-4 h-4" />
              Back to App
            </Link>
          </div>
        </nav>

        {/* Admin User Footer */}
        <div className="p-4 border-t border-white/[0.06]">
          <div className="flex items-center gap-3 px-3 py-2 mb-1">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-rose-400 to-orange-500 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
              {user.email?.charAt(0).toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white text-xs font-medium truncate">Administrator</p>
              <p className="text-white/40 text-[10px] truncate">{user.email}</p>
            </div>
          </div>
          <form action={logout}>
            <button
              type="submit"
              className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-white/40 hover:text-red-400 hover:bg-red-500/[0.06] transition-all text-xs font-medium"
            >
              <LogOut className="w-3.5 h-3.5" />
              Sign Out
            </button>
          </form>
        </div>
      </aside>

      {/* ── Main Content ──────────────────────────────────────────────────────── */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header
          className="h-16 flex items-center justify-between px-8 border-b border-white/[0.06] flex-shrink-0"
          style={{ background: "rgba(3, 0, 20, 0.5)", backdropFilter: "blur(10px)" }}
        >
          <div className="flex items-center gap-2 text-sm">
            <ShieldCheck className="w-4 h-4 text-rose-400" />
            <span className="text-white/50">Admin</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs text-rose-300 border border-rose-500/20"
               style={{ background: "rgba(244,63,94,0.06)" }}>
            <div className="w-1.5 h-1.5 rounded-full bg-rose-400 animate-pulse" />
            Live Data
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-auto p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
