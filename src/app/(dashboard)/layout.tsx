import Link from "next/link";
import { logout } from "@/app/(auth)/actions";
import { createClient } from "@/utils/supabase/server";
import {
  LayoutDashboard, Mail, Users, Settings, CreditCard, Palette,
  MessageSquare, Building2, Globe, LogOut, ChevronRight, Sparkles, Heart
} from "lucide-react";

// ─── Sidebar Nav Items ─────────────────────────────────────────────────────────
const userNavItems = [
  { href: "/overview",     icon: LayoutDashboard, label: "Overview" },
  { href: "/invitations",  icon: Mail,            label: "My Invitations" },
  { href: "/rsvps",        icon: Users,           label: "RSVP & Guests" },
  { href: "/messages",     icon: MessageSquare,   label: "Guest Messages" },
  { href: "/theme",        icon: Palette,         label: "Theme & Design" },
  { href: "/subscription", icon: CreditCard,      label: "Subscription" },
  { href: "/settings",     icon: Settings,        label: "Account Settings" },
];

const agencyNavItems = [
  { href: "/overview",     icon: LayoutDashboard, label: "Agency Overview" },
  { href: "/invitations",  icon: Mail,            label: "All Invitations" },
  { href: "/clients",      icon: Building2,       label: "Clients / Couples" },
  { href: "/white-label",  icon: Globe,           label: "White Label" },
  { href: "/subscription", icon: CreditCard,      label: "Billing" },
  { href: "/settings",     icon: Settings,        label: "Agency Settings" },
];

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  // Fetch real user data
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, plan")
    .eq("id", user?.id ?? "")
    .single();

  const { data: subscription } = await supabase
    .from("subscriptions")
    .select("plan, status")
    .eq("user_id", user?.id ?? "")
    .eq("status", "ACTIVE")
    .single();

  const displayName = profile?.full_name || user?.user_metadata?.full_name || "User";
  const displayEmail = user?.email || "";
  const displayInitial = displayName.charAt(0).toUpperCase();
  const activePlan = subscription?.plan || profile?.plan || "FREE";
  const isAgency = activePlan === "BUSINESS";
  const navItems = isAgency ? agencyNavItems : userNavItems;

  return (
    <div className="flex min-h-screen" style={{ background: "var(--background)" }}>
      {/* ── Sidebar ──────────────────────────────────────────────────────────── */}
      <aside className="w-64 flex flex-col flex-shrink-0 border-r border-white/[0.06]"
             style={{ background: "rgba(10, 10, 20, 0.6)", backdropFilter: "blur(20px)" }}>

        {/* Logo */}
        <div className="h-16 flex items-center gap-2.5 px-6 border-b border-white/[0.06]">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
            <Heart className="w-4 h-4 text-white" fill="white" />
          </div>
          <span className="text-white font-bold text-lg tracking-tight">WedSaaS</span>
        </div>

        {/* Plan Badge */}
        <div className="px-4 py-3 border-b border-white/[0.06]">
          <div className="flex items-center gap-2 px-3 py-2 rounded-lg"
               style={{ background: "rgba(99, 102, 241, 0.1)", border: "1px solid rgba(99, 102, 241, 0.2)" }}>
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
            <span className="text-indigo-300 text-xs font-semibold tracking-wide">
              {isAgency ? "BUSINESS PLAN" : `${activePlan} PLAN`}
            </span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-4 px-3">
          <div className="mb-2 px-3">
            <p className="text-white/30 text-[10px] uppercase tracking-widest font-semibold">
              {isAgency ? "Agency" : "Personal"}
            </p>
          </div>
          <ul className="space-y-1">
            {navItems.map(({ href, icon: Icon, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="group flex items-center gap-3 px-3 py-2.5 rounded-lg text-white/50 hover:text-white hover:bg-white/[0.06] transition-all duration-200 text-sm font-medium"
                >
                  <Icon className="w-4 h-4 flex-shrink-0 transition-colors" />
                  <span className="flex-1">{label}</span>
                  <ChevronRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-50 transition-opacity" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* User Footer */}
        <div className="p-4 border-t border-white/[0.06]">
          <div className="flex items-center gap-3 px-3 py-2 mb-1">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
              {displayInitial}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white text-sm font-medium truncate">{displayName}</p>
              <p className="text-white/40 text-xs truncate">{displayEmail}</p>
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

      {/* ── Main Content ─────────────────────────────────────────────────────── */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="h-16 flex items-center justify-between px-8 border-b border-white/[0.06] flex-shrink-0"
                style={{ background: "rgba(3, 0, 20, 0.5)", backdropFilter: "blur(10px)" }}>
          <div className="text-white/40 text-sm">
            <span className="text-white/70">Dashboard</span>
          </div>
          <div className="flex items-center gap-3">
            {/* Plan indicator */}
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs text-white/50 border border-white/10"
                 style={{ background: "rgba(255,255,255,0.03)" }}>
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              {isAgency ? "Agency Mode" : "Personal Mode"}
            </div>
            <Link href="/settings">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white font-bold text-sm shadow-lg shadow-indigo-500/20 cursor-pointer hover:scale-105 transition-transform">
                {displayInitial}
              </div>
            </Link>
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
