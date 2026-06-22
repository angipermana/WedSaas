import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  TrendingUp, TrendingDown, Mail, Users, MessageSquare, Eye,
  PlusCircle, ArrowRight, Clock, CheckCircle2, XCircle, Heart,
  Sparkles, Building2
} from "lucide-react";

// ── Stat Card Component ──────────────────────────────────────────────────────
function StatCard({
  title, value, change, changeLabel, icon: Icon, color
}: {
  title: string;
  value: string | number;
  change?: number;
  changeLabel?: string;
  icon: React.ElementType;
  color: "indigo" | "purple" | "pink" | "emerald";
}) {
  const colorMap = {
    indigo: {
      icon: "from-indigo-500 to-indigo-600",
      glow: "shadow-indigo-500/20",
      dot: "bg-indigo-400",
      text: "text-indigo-400",
    },
    purple: {
      icon: "from-purple-500 to-purple-600",
      glow: "shadow-purple-500/20",
      dot: "bg-purple-400",
      text: "text-purple-400",
    },
    pink: {
      icon: "from-pink-500 to-rose-500",
      glow: "shadow-pink-500/20",
      dot: "bg-pink-400",
      text: "text-pink-400",
    },
    emerald: {
      icon: "from-emerald-500 to-teal-500",
      glow: "shadow-emerald-500/20",
      dot: "bg-emerald-400",
      text: "text-emerald-400",
    },
  };
  const c = colorMap[color];
  const isPositive = (change ?? 0) >= 0;

  return (
    <div className="glass-card rounded-2xl p-5 hover:border-white/15 transition-all duration-300 group">
      <div className="flex items-start justify-between mb-4">
        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${c.icon} flex items-center justify-center shadow-lg ${c.glow} group-hover:scale-110 transition-transform duration-300`}>
          <Icon className="w-5 h-5 text-white" />
        </div>
        {change !== undefined && (
          <div className={`flex items-center gap-1 text-xs font-medium ${isPositive ? "text-emerald-400" : "text-red-400"}`}>
            {isPositive ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
            {isPositive ? "+" : ""}{change}%
          </div>
        )}
      </div>
      <div>
        <p className="text-white/40 text-xs font-medium uppercase tracking-wider mb-1">{title}</p>
        <h3 className="text-3xl font-bold text-white tracking-tight">{value}</h3>
        {changeLabel && <p className="text-white/30 text-xs mt-1">{changeLabel}</p>}
      </div>
    </div>
  );
}

// ── RSVP Row ─────────────────────────────────────────────────────────────────
function RsvpRow({ name, type, guests, status }: {
  name: string; type: string; guests: number; status: "confirmed" | "declined" | "pending";
}) {
  const statusConfig = {
    confirmed: { label: "Confirmed", class: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20", icon: CheckCircle2 },
    declined:  { label: "Declined",  class: "text-red-400 bg-red-400/10 border-red-400/20",           icon: XCircle },
    pending:   { label: "Pending",   class: "text-amber-400 bg-amber-400/10 border-amber-400/20",     icon: Clock },
  };
  const s = statusConfig[status];

  return (
    <div className="flex items-center justify-between py-3 border-b border-white/[0.04] last:border-0">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-400/20 to-purple-400/20 border border-white/10 flex items-center justify-center text-white/60 text-xs font-bold">
          {name.charAt(0)}
        </div>
        <div>
          <p className="text-white text-sm font-medium">{name}</p>
          <p className="text-white/40 text-xs">{type} · {guests} {guests > 1 ? "guests" : "guest"}</p>
        </div>
      </div>
      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${s.class}`}>
        <s.icon className="w-3 h-3" />
        {s.label}
      </span>
    </div>
  );
}

// ── Message Row ───────────────────────────────────────────────────────────────
function MessageRow({ name, message, time }: { name: string; message: string; time: string }) {
  return (
    <div className="py-3 border-b border-white/[0.04] last:border-0">
      <div className="flex items-center justify-between mb-1">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-400/20 to-pink-400/20 border border-white/10 flex items-center justify-center text-white/60 text-[10px] font-bold">
            {name.charAt(0)}
          </div>
          <p className="text-white text-sm font-medium">{name}</p>
        </div>
        <span className="text-white/30 text-xs">{time}</span>
      </div>
      <p className="text-white/50 text-sm italic pl-8 line-clamp-1">"{message}"</p>
    </div>
  );
}

// ── Main Page ─────────────────────────────────────────────────────────────────
export default function OverviewPage() {
  // In production: detect isAgency from Supabase subscription plan
  const isAgency = false;

  return (
    <div className="space-y-8 max-w-7xl">

      {/* ── Page Header ──────────────────────────────────────────────────────── */}
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2 mb-2">
            {isAgency
              ? <Building2 className="w-5 h-5 text-indigo-400" />
              : <Heart className="w-5 h-5 text-pink-400" fill="currentColor" />
            }
            <span className="text-indigo-400 text-sm font-medium">
              {isAgency ? "Agency Overview" : "Personal Dashboard"}
            </span>
          </div>
          <h1 className="text-3xl font-bold text-white tracking-tight">
            Welcome back, <span className="text-gradient">Admin</span> 👋
          </h1>
          <p className="text-white/40 mt-1 text-sm">
            {isAgency
              ? "Monitor all your client invitations and agency performance."
              : "Track your wedding invitation engagement and guest activity."}
          </p>
        </div>
        <Link href="/builder">
          <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-white text-sm font-medium bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 transition-all duration-300 hover:-translate-y-0.5">
            <PlusCircle className="w-4 h-4" />
            {isAgency ? "New Client Invitation" : "Create Invitation"}
          </button>
        </Link>
      </div>

      {/* ── Stat Cards ───────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {isAgency ? (
          <>
            <StatCard title="Total Clients"      value="12"     change={+20}   changeLabel="vs last month" icon={Building2}     color="indigo" />
            <StatCard title="Total Invitations"  value="48"     change={+15}   changeLabel="vs last month" icon={Mail}          color="purple" />
            <StatCard title="Total RSVP"         value="2,841"  change={+8.3}  changeLabel="across all"    icon={Users}         color="pink" />
            <StatCard title="Total Views"        value="18,420" change={+32.1} changeLabel="last 30 days"  icon={Eye}           color="emerald" />
          </>
        ) : (
          <>
            <StatCard title="Total Invitations" value="2"     change={0}     changeLabel="your invitations"  icon={Mail}          color="indigo" />
            <StatCard title="Total RSVP"        value="145"   change={+12.5} changeLabel="vs last week"      icon={Users}         color="purple" />
            <StatCard title="Guest Messages"    value="89"    change={+5}    changeLabel="new messages"       icon={MessageSquare} color="pink" />
            <StatCard title="Invitation Views"  value="1,204" change={+24.8} changeLabel="last 7 days"       icon={Eye}           color="emerald" />
          </>
        )}
      </div>

      {/* ── Active Invitation Banner (Personal only) ─────────────────────────── */}
      {!isAgency && (
        <div className="rounded-2xl p-5 flex items-center justify-between"
             style={{
               background: "linear-gradient(135deg, rgba(99,102,241,0.15), rgba(168,85,247,0.1))",
               border: "1px solid rgba(99,102,241,0.2)"
             }}>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-white font-semibold">Pernikahan Angi & Putri</p>
              <p className="text-white/50 text-sm flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  Published
                </span>
                <span>·</span>
                <span>angi-putri.wedsaas.com</span>
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="px-4 py-2 rounded-lg text-white/60 hover:text-white text-sm border border-white/10 hover:bg-white/5 transition-all">
              Edit
            </button>
            <button className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-indigo-300 text-sm border border-indigo-500/30 hover:bg-indigo-500/10 transition-all">
              View Live <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* ── Bottom Grid: Recent RSVPs + Messages ─────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Recent RSVPs */}
        <div className="glass-card rounded-2xl p-6">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-white font-semibold">Recent RSVPs</h2>
              <p className="text-white/40 text-xs mt-0.5">Latest guest confirmations</p>
            </div>
            <Link href="/rsvps" className="flex items-center gap-1 text-indigo-400 hover:text-indigo-300 text-xs font-medium transition-colors">
              View all <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="space-y-0">
            <RsvpRow name="Budi Santoso"      type="Attending"     guests={2} status="confirmed" />
            <RsvpRow name="Andi Wijaya"       type="Not Attending" guests={0} status="declined" />
            <RsvpRow name="Sari Dewi"         type="Attending"     guests={4} status="confirmed" />
            <RsvpRow name="Hendra Kurniawan"  type="Maybe"         guests={2} status="pending" />
          </div>
        </div>

        {/* Guest Messages */}
        <div className="glass-card rounded-2xl p-6">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-white font-semibold">Guest Messages</h2>
              <p className="text-white/40 text-xs mt-0.5">Latest wishes from guests</p>
            </div>
            <Link href="/messages" className="flex items-center gap-1 text-indigo-400 hover:text-indigo-300 text-xs font-medium transition-colors">
              View all <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="space-y-0">
            <MessageRow name="Siti Aminah"        message="Selamat menempuh hidup baru! Semoga samawa dan selalu bahagia." time="2j lalu" />
            <MessageRow name="Keluarga Besar Joko" message="Doa terbaik untuk kalian berdua, semoga langgeng."             time="5j lalu" />
            <MessageRow name="Rizki Pratama"       message="Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma..."  time="1h lalu" />
            <MessageRow name="Dewi Rahayu"         message="Semoga menjadi keluarga yang sakinah mawaddah warahmah."        time="2h lalu" />
          </div>
        </div>
      </div>

    </div>
  );
}
