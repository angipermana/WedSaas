import { createClient } from "@/utils/supabase/server";
import {
  Users, Building2, Heart, Search,
  Mail, Calendar, CheckCircle2, Clock, XCircle
} from "lucide-react";

// ── Plan Badge ────────────────────────────────────────────────────────────────
function PlanBadge({ plan }: { plan: string }) {
  const config: Record<string, { label: string; class: string; icon: React.ElementType }> = {
    BUSINESS: {
      label: "Agency",
      class: "text-purple-400 bg-purple-400/10 border-purple-400/20",
      icon: Building2,
    },
    PREMIUM: {
      label: "Personal",
      class: "text-indigo-400 bg-indigo-400/10 border-indigo-400/20",
      icon: Heart,
    },
    FREE: {
      label: "Free",
      class: "text-white/40 bg-white/5 border-white/10",
      icon: Users,
    },
  };
  const c = config[plan] ?? config["FREE"];
  const Icon = c.icon;
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${c.class}`}>
      <Icon className="w-3 h-3" />
      {c.label}
    </span>
  );
}

// ── Status Badge ──────────────────────────────────────────────────────────────
function StatusBadge({ status }: { status: string }) {
  const config: Record<string, { label: string; class: string; icon: React.ElementType }> = {
    ACTIVE: {
      label: "Active",
      class: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
      icon: CheckCircle2,
    },
    EXPIRED: {
      label: "Expired",
      class: "text-red-400 bg-red-400/10 border-red-400/20",
      icon: XCircle,
    },
    PENDING: {
      label: "Pending",
      class: "text-amber-400 bg-amber-400/10 border-amber-400/20",
      icon: Clock,
    },
  };
  const c = config[status] ?? config["ACTIVE"];
  const Icon = c.icon;
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${c.class}`}>
      <Icon className="w-3 h-3" />
      {c.label}
    </span>
  );
}

// ── Main Page ─────────────────────────────────────────────────────────────────
export default async function AdminUsersPage() {
  const supabase = await createClient();

  // Fetch profiles + subscriptions + invitation count per user
  const { data: profiles }      = await supabase.from("profiles").select("*").order("created_at", { ascending: false });
  const { data: subscriptions } = await supabase.from("subscriptions").select("*");
  const { data: invitations }   = await supabase.from("invitations").select("user_id");

  // Build merged user list
  const users = (profiles ?? []).map((profile) => {
    const sub = (subscriptions ?? []).find((s) => s.user_id === profile.id);
    const invCount = (invitations ?? []).filter((i) => i.user_id === profile.id).length;
    return { ...profile, subscription: sub, invCount };
  });

  // Stats
  const total     = users.length;
  const paying    = users.filter((u) => u.subscription?.plan !== "FREE" && u.subscription).length;
  const agency    = users.filter((u) => u.subscription?.plan === "BUSINESS").length;
  const personal  = users.filter((u) => u.subscription?.plan === "PREMIUM").length;

  return (
    <div className="space-y-6 max-w-7xl">

      {/* ── Header ─────────────────────────────────────────────────────────── */}
      <div>
        <h1 className="text-3xl font-bold text-white tracking-tight">Users & Subscribers</h1>
        <p className="text-white/40 mt-1 text-sm">Daftar lengkap semua pengguna platform.</p>
      </div>

      {/* ── Summary Cards ──────────────────────────────────────────────────── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: "Total Users",      value: total,   color: "border-white/10 bg-white/[0.02]",         text: "text-white" },
          { label: "Paying",           value: paying,  color: "border-rose-500/20 bg-rose-500/[0.05]",   text: "text-rose-300" },
          { label: "Personal (Premium)", value: personal, color: "border-indigo-500/20 bg-indigo-500/[0.05]", text: "text-indigo-300" },
          { label: "Agency (Business)", value: agency, color: "border-purple-500/20 bg-purple-500/[0.05]", text: "text-purple-300" },
        ].map(({ label, value, color, text }) => (
          <div key={label} className={`rounded-2xl p-4 border ${color}`}>
            <p className="text-white/40 text-xs mb-1">{label}</p>
            <p className={`text-2xl font-bold ${text}`}>{value}</p>
          </div>
        ))}
      </div>

      {/* ── Search Bar ─────────────────────────────────────────────────────── */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
          <input
            type="text"
            placeholder="Cari nama atau email..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.08] text-white placeholder-white/30 text-sm focus:outline-none focus:border-rose-500/50 focus:bg-white/[0.06] transition-all"
          />
        </div>
      </div>

      {/* ── User Table ─────────────────────────────────────────────────────── */}
      <div className="glass-card rounded-2xl overflow-hidden">
        {users.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-5">
              <Users className="w-7 h-7 text-white/30" />
            </div>
            <h3 className="text-white font-semibold mb-2">Belum ada user</h3>
            <p className="text-white/30 text-sm">User akan muncul di sini setelah mendaftar.</p>
          </div>
        ) : (
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-white/[0.06]" style={{ background: "rgba(255,255,255,0.02)" }}>
                <th className="px-6 py-4 text-white/40 font-medium text-xs uppercase tracking-wider">User</th>
                <th className="px-6 py-4 text-white/40 font-medium text-xs uppercase tracking-wider">Plan</th>
                <th className="px-6 py-4 text-white/40 font-medium text-xs uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-white/40 font-medium text-xs uppercase tracking-wider">Undangan</th>
                <th className="px-6 py-4 text-white/40 font-medium text-xs uppercase tracking-wider">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-3 h-3" />
                    Bergabung
                  </span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.04]">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-white/[0.02] transition-colors group">

                  {/* User Info */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-400/20 to-purple-400/20 border border-white/10 flex items-center justify-center text-white/70 text-sm font-bold flex-shrink-0">
                        {user.full_name?.charAt(0)?.toUpperCase() ?? user.email?.charAt(0)?.toUpperCase() ?? "?"}
                      </div>
                      <div>
                        <p className="text-white font-medium text-sm">{user.full_name ?? "—"}</p>
                        <p className="text-white/40 text-xs flex items-center gap-1">
                          <Mail className="w-3 h-3" />
                          {user.email}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* Plan */}
                  <td className="px-6 py-4">
                    <PlanBadge plan={user.subscription?.plan ?? "FREE"} />
                  </td>

                  {/* Status */}
                  <td className="px-6 py-4">
                    <StatusBadge status={user.subscription?.status ?? "ACTIVE"} />
                  </td>

                  {/* Invitation Count */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1.5 text-white/60">
                      <Mail className="w-3.5 h-3.5" />
                      <span>{user.invCount}</span>
                    </div>
                  </td>

                  {/* Joined Date */}
                  <td className="px-6 py-4 text-white/40 text-sm">
                    {new Date(user.created_at).toLocaleDateString("id-ID", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {/* Footer */}
        {users.length > 0 && (
          <div
            className="px-6 py-4 border-t border-white/[0.06] flex items-center justify-between"
            style={{ background: "rgba(255,255,255,0.01)" }}
          >
            <p className="text-white/30 text-xs">{users.length} user terdaftar</p>
            <p className="text-white/30 text-xs">{paying} berbayar · {users.length - paying} gratis</p>
          </div>
        )}
      </div>

    </div>
  );
}
