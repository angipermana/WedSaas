import { createClient } from "@/utils/supabase/server";
import { Users, CreditCard, Mail, TrendingUp, ArrowRight, Building2, Heart } from "lucide-react";
import Link from "next/link";

function StatCard({
  title, value, sub, icon: Icon, color,
}: {
  title: string; value: string | number; sub: string;
  icon: React.ElementType; color: "rose" | "indigo" | "emerald" | "amber";
}) {
  const c = {
    rose:    { grad: "from-rose-500 to-orange-500",   glow: "shadow-rose-500/20",    text: "text-rose-400"    },
    indigo:  { grad: "from-indigo-500 to-purple-500", glow: "shadow-indigo-500/20",  text: "text-indigo-400"  },
    emerald: { grad: "from-emerald-500 to-teal-500",  glow: "shadow-emerald-500/20", text: "text-emerald-400" },
    amber:   { grad: "from-amber-500 to-yellow-500",  glow: "shadow-amber-500/20",   text: "text-amber-400"   },
  }[color];

  return (
    <div className="glass-card rounded-2xl p-5 hover:border-white/15 transition-all duration-300 group">
      <div className="flex items-start justify-between mb-4">
        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${c.grad} flex items-center justify-center shadow-lg ${c.glow} group-hover:scale-110 transition-transform duration-300`}>
          <Icon className="w-5 h-5 text-white" />
        </div>
      </div>
      <p className="text-white/40 text-xs font-medium uppercase tracking-wider mb-1">{title}</p>
      <h3 className="text-3xl font-bold text-white tracking-tight">{value}</h3>
      <p className="text-white/30 text-xs mt-1">{sub}</p>
    </div>
  );
}

export default async function AdminOverviewPage() {
  const supabase = await createClient();

  // ── Fetch data dari Supabase ─────────────────────────────────────────────
  const { data: profiles }      = await supabase.from("profiles").select("id, full_name, email, created_at");
  const { data: subscriptions } = await supabase.from("subscriptions").select("user_id, plan, status, created_at");
  const { data: invitations }   = await supabase.from("invitations").select("id, status, created_at");

  // ── Kalkulasi stats ───────────────────────────────────────────────────────
  const totalUsers     = profiles?.length ?? 0;
  const premiumUsers   = subscriptions?.filter((s) => s.plan === "PREMIUM"  && s.status === "ACTIVE").length ?? 0;
  const businessUsers  = subscriptions?.filter((s) => s.plan === "BUSINESS" && s.status === "ACTIVE").length ?? 0;
  const freeUsers      = subscriptions?.filter((s) => s.plan === "FREE").length ?? 0;
  const totalInvites   = invitations?.length ?? 0;
  const publishedInvs  = invitations?.filter((i) => i.status === "PUBLISHED").length ?? 0;

  // Estimasi revenue (hardcoded pricing: PREMIUM=99k, BUSINESS=299k/mo)
  const estimatedRevenue = (premiumUsers * 99000) + (businessUsers * 299000);
  const revenueFormatted = new Intl.NumberFormat("id-ID", {
    style: "currency", currency: "IDR", maximumFractionDigits: 0,
  }).format(estimatedRevenue);

  // ── Recent 5 subscribers ──────────────────────────────────────────────────
  const recentSubs = (subscriptions ?? [])
    .filter((s) => s.plan !== "FREE")
    .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
    .slice(0, 5)
    .map((s) => {
      const profile = profiles?.find((p) => p.id === s.user_id);
      return { ...s, profile };
    });

  return (
    <div className="space-y-8 max-w-7xl">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white tracking-tight">Admin Overview</h1>
        <p className="text-white/40 mt-1 text-sm">Ringkasan seluruh aktivitas platform WedSaaS.</p>
      </div>

      {/* ── Stat Cards ────────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Users"        value={totalUsers}     sub="Semua akun terdaftar"    icon={Users}      color="indigo"  />
        <StatCard title="Paying Subscribers" value={premiumUsers + businessUsers} sub={`${premiumUsers} Personal · ${businessUsers} Agency`} icon={CreditCard} color="rose"    />
        <StatCard title="Est. Revenue"       value={revenueFormatted} sub="Estimasi bulan ini"   icon={TrendingUp} color="emerald" />
        <StatCard title="Total Invitations"  value={totalInvites}   sub={`${publishedInvs} published`} icon={Mail} color="amber"   />
      </div>

      {/* ── Plan Breakdown ────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {[
          { label: "FREE",     count: freeUsers,     color: "border-white/10  bg-white/[0.02]",  text: "text-white/50",   badge: "text-white/40 bg-white/5 border-white/10" },
          { label: "PREMIUM",  count: premiumUsers,  color: "border-indigo-500/20 bg-indigo-500/[0.06]", text: "text-indigo-300", badge: "text-indigo-400 bg-indigo-400/10 border-indigo-400/20" },
          { label: "BUSINESS", count: businessUsers, color: "border-purple-500/20 bg-purple-500/[0.06]", text: "text-purple-300", badge: "text-purple-400 bg-purple-400/10 border-purple-400/20" },
        ].map(({ label, count, color, text, badge }) => (
          <div key={label} className={`rounded-2xl p-5 border ${color} flex items-center justify-between`}>
            <div className="flex items-center gap-3">
              {label === "BUSINESS"
                ? <Building2 className="w-5 h-5 text-purple-400" />
                : label === "PREMIUM"
                ? <Heart className="w-5 h-5 text-indigo-400" />
                : <Users className="w-5 h-5 text-white/30" />
              }
              <div>
                <p className={`font-semibold text-sm ${text}`}>{label}</p>
                <p className="text-white/30 text-xs">
                  {label === "FREE" ? "Tidak berbayar" : label === "PREMIUM" ? "Rp 99.000 / sekali" : "Rp 299.000 / bulan"}
                </p>
              </div>
            </div>
            <span className={`text-2xl font-bold px-3 py-1 rounded-xl border ${badge}`}>{count}</span>
          </div>
        ))}
      </div>

      {/* ── Recent Subscribers ────────────────────────────────────────────────── */}
      <div className="glass-card rounded-2xl p-6">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-white font-semibold">Subscriber Terbaru</h2>
            <p className="text-white/40 text-xs mt-0.5">User yang baru saja berlangganan</p>
          </div>
          <Link
            href="/admin/users"
            className="flex items-center gap-1 text-rose-400 hover:text-rose-300 text-xs font-medium transition-colors"
          >
            Lihat semua <ArrowRight className="w-3 h-3" />
          </Link>
        </div>

        {recentSubs.length === 0 ? (
          <div className="text-center py-10 text-white/30 text-sm">
            Belum ada subscriber. Coba daftar sebagai user dulu.
          </div>
        ) : (
          <div className="space-y-0">
            {recentSubs.map((sub, i) => (
              <div
                key={i}
                className="flex items-center justify-between py-3 border-b border-white/[0.04] last:border-0"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-400/20 to-purple-400/20 border border-white/10 flex items-center justify-center text-white/60 text-xs font-bold">
                    {sub.profile?.full_name?.charAt(0)?.toUpperCase() ?? "?"}
                  </div>
                  <div>
                    <p className="text-white text-sm font-medium">{sub.profile?.full_name ?? "Unknown"}</p>
                    <p className="text-white/40 text-xs">{sub.profile?.email ?? "-"}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium border ${
                    sub.plan === "BUSINESS"
                      ? "text-purple-400 bg-purple-400/10 border-purple-400/20"
                      : "text-indigo-400 bg-indigo-400/10 border-indigo-400/20"
                  }`}>
                    {sub.plan === "BUSINESS" ? <Building2 className="w-3 h-3" /> : <Heart className="w-3 h-3" />}
                    {sub.plan}
                  </span>
                  <span className="text-white/30 text-xs">
                    {new Date(sub.created_at).toLocaleDateString("id-ID", {
                      day: "numeric", month: "short", year: "numeric",
                    })}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
