import { createClient } from "@/utils/supabase/server";
import {
  Users, CheckCircle2, XCircle, Clock, Search, Download,
  Filter, TrendingUp, UserCheck
} from "lucide-react";

// ── Status Badge ──────────────────────────────────────────────────────────────
function StatusBadge({ status }: { status: string }) {
  const config: Record<string, { label: string; class: string; icon: React.ElementType }> = {
    attending: {
      label: "Hadir",
      class: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
      icon: CheckCircle2,
    },
    confirmed: {
      label: "Hadir",
      class: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
      icon: CheckCircle2,
    },
    not_attending: {
      label: "Tidak Hadir",
      class: "text-red-400 bg-red-400/10 border-red-400/20",
      icon: XCircle,
    },
    declined: {
      label: "Tidak Hadir",
      class: "text-red-400 bg-red-400/10 border-red-400/20",
      icon: XCircle,
    },
    pending: {
      label: "Belum Konfirmasi",
      class: "text-amber-400 bg-amber-400/10 border-amber-400/20",
      icon: Clock,
    },
  };
  const c = config[status] ?? config["pending"];
  const Icon = c.icon;
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${c.class}`}>
      <Icon className="w-3 h-3" />
      {c.label}
    </span>
  );
}

// ── Mock RSVP data (fallback) ─────────────────────────────────────────────────
const mockRsvps = [
  { id: "1", name: "Budi Santoso", whatsapp: "081234567890", status: "attending", guest_count: 2, message: "Selamat berbahagia!", created_at: "2024-12-15T08:00:00Z" },
  { id: "2", name: "Andi Wijaya", whatsapp: "082345678901", status: "not_attending", guest_count: 0, message: "Maaf tidak bisa hadir, selamat ya!", created_at: "2024-12-14T10:30:00Z" },
  { id: "3", name: "Sari Dewi", whatsapp: "083456789012", status: "attending", guest_count: 4, message: "Kami sekeluarga akan hadir!", created_at: "2024-12-13T14:00:00Z" },
  { id: "4", name: "Hendra Kurniawan", whatsapp: "084567890123", status: "attending", guest_count: 2, message: "Semoga langgeng!", created_at: "2024-12-12T09:00:00Z" },
  { id: "5", name: "Maya Pertiwi", whatsapp: "085678901234", status: "not_attending", guest_count: 0, message: null, created_at: "2024-12-11T16:00:00Z" },
];

export default async function RsvpsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  // Fetch invitations for this user
  const { data: invitations } = await supabase
    .from("invitations")
    .select("id, title")
    .eq("user_id", user?.id ?? "");

  const invitationIds = invitations?.map((i) => i.id) ?? [];

  // Fetch RSVPs from those invitations
  let rsvps: any[] = [];
  if (invitationIds.length > 0) {
    const { data } = await supabase
      .from("rsvps")
      .select("*, invitations(title)")
      .in("invitation_id", invitationIds)
      .order("created_at", { ascending: false });
    rsvps = data ?? [];
  }

  const displayRsvps = rsvps.length > 0 ? rsvps : mockRsvps;

  // Stats
  const totalAttending = displayRsvps.filter((r) =>
    r.status === "attending" || r.status === "confirmed"
  ).length;
  const totalNotAttending = displayRsvps.filter((r) =>
    r.status === "not_attending" || r.status === "declined"
  ).length;
  const totalGuests = displayRsvps
    .filter((r) => r.status === "attending" || r.status === "confirmed")
    .reduce((sum: number, r: any) => sum + (r.guest_count || 1), 0);

  return (
    <div className="space-y-6 max-w-7xl">

      {/* ── Header ─────────────────────────────────────────────────────────── */}
      <div>
        <h1 className="text-3xl font-bold text-white tracking-tight">RSVP & Tamu</h1>
        <p className="text-white/40 mt-1 text-sm">Daftar konfirmasi kehadiran dari tamu undangan Anda.</p>
      </div>

      {/* ── Stat Cards ───────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-card rounded-2xl p-5">
          <div className="flex items-start justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <Users className="w-5 h-5 text-white" />
            </div>
          </div>
          <p className="text-white/40 text-xs font-medium uppercase tracking-wider mb-1">Total RSVP</p>
          <h3 className="text-3xl font-bold text-white">{displayRsvps.length}</h3>
        </div>

        <div className="glass-card rounded-2xl p-5">
          <div className="flex items-start justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <CheckCircle2 className="w-5 h-5 text-white" />
            </div>
          </div>
          <p className="text-white/40 text-xs font-medium uppercase tracking-wider mb-1">Hadir</p>
          <h3 className="text-3xl font-bold text-white">{totalAttending}</h3>
        </div>

        <div className="glass-card rounded-2xl p-5">
          <div className="flex items-start justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-500 to-rose-500 flex items-center justify-center shadow-lg shadow-red-500/20">
              <XCircle className="w-5 h-5 text-white" />
            </div>
          </div>
          <p className="text-white/40 text-xs font-medium uppercase tracking-wider mb-1">Tidak Hadir</p>
          <h3 className="text-3xl font-bold text-white">{totalNotAttending}</h3>
        </div>

        <div className="glass-card rounded-2xl p-5">
          <div className="flex items-start justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center shadow-lg shadow-purple-500/20">
              <UserCheck className="w-5 h-5 text-white" />
            </div>
          </div>
          <p className="text-white/40 text-xs font-medium uppercase tracking-wider mb-1">Total Tamu Hadir</p>
          <h3 className="text-3xl font-bold text-white">{totalGuests}</h3>
        </div>
      </div>

      {/* ── Attendance Progress ───────────────────────────────────────────────── */}
      {displayRsvps.length > 0 && (
        <div className="glass-card rounded-2xl p-5">
          <div className="flex items-center justify-between mb-3">
            <p className="text-white/60 text-sm font-medium">Tingkat Kehadiran</p>
            <span className="text-white font-bold text-sm">
              {Math.round((totalAttending / displayRsvps.length) * 100)}%
            </span>
          </div>
          <div className="w-full h-2 bg-white/[0.06] rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full transition-all duration-700"
              style={{ width: `${Math.round((totalAttending / displayRsvps.length) * 100)}%` }}
            />
          </div>
          <div className="flex items-center justify-between mt-2 text-xs text-white/30">
            <span>{totalAttending} hadir</span>
            <span>{totalNotAttending} tidak hadir</span>
          </div>
        </div>
      )}

      {/* ── Search & Filter ───────────────────────────────────────────────────── */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
          <input
            type="text"
            placeholder="Cari nama tamu..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.08] text-white placeholder-white/30 text-sm focus:outline-none focus:border-indigo-500/50 focus:bg-white/[0.06] transition-all"
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-white/50 hover:text-white text-sm border border-white/[0.08] hover:bg-white/[0.04] transition-all">
          <Filter className="w-4 h-4" />
          Filter Status
        </button>
        <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-white/50 hover:text-white text-sm border border-white/[0.08] hover:bg-white/[0.04] transition-all">
          <Download className="w-4 h-4" />
          Export CSV
        </button>
      </div>

      {/* ── Table ─────────────────────────────────────────────────────────────── */}
      <div className="glass-card rounded-2xl overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-white/[0.06]" style={{ background: "rgba(255,255,255,0.02)" }}>
              <th className="px-6 py-4 text-white/40 font-medium text-xs uppercase tracking-wider">Nama Tamu</th>
              <th className="px-6 py-4 text-white/40 font-medium text-xs uppercase tracking-wider">WhatsApp</th>
              <th className="px-6 py-4 text-white/40 font-medium text-xs uppercase tracking-wider">Status</th>
              <th className="px-6 py-4 text-white/40 font-medium text-xs uppercase tracking-wider">Jml. Tamu</th>
              <th className="px-6 py-4 text-white/40 font-medium text-xs uppercase tracking-wider">Ucapan</th>
              <th className="px-6 py-4 text-white/40 font-medium text-xs uppercase tracking-wider">Tanggal</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/[0.04]">
            {displayRsvps.map((rsvp: any) => (
              <tr key={rsvp.id} className="hover:bg-white/[0.02] transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-400/20 to-purple-400/20 border border-white/10 flex items-center justify-center text-white/60 text-xs font-bold flex-shrink-0">
                      {rsvp.name?.charAt(0)?.toUpperCase() ?? "?"}
                    </div>
                    <span className="text-white font-medium">{rsvp.name}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-white/50 text-sm">{rsvp.whatsapp || "—"}</td>
                <td className="px-6 py-4"><StatusBadge status={rsvp.status} /></td>
                <td className="px-6 py-4 text-white/60 text-sm">{rsvp.guest_count || 1} orang</td>
                <td className="px-6 py-4">
                  {rsvp.message ? (
                    <span className="text-white/50 text-xs italic line-clamp-1 max-w-[200px]">
                      &ldquo;{rsvp.message}&rdquo;
                    </span>
                  ) : (
                    <span className="text-white/20 text-xs">—</span>
                  )}
                </td>
                <td className="px-6 py-4 text-white/40 text-sm">
                  {new Date(rsvp.created_at).toLocaleDateString("id-ID", {
                    day: "numeric", month: "short", year: "numeric",
                  })}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="px-6 py-4 border-t border-white/[0.06] flex items-center justify-between" style={{ background: "rgba(255,255,255,0.01)" }}>
          <p className="text-white/30 text-xs">{displayRsvps.length} total RSVP</p>
          <div className="flex items-center gap-2 text-xs text-white/30">
            <TrendingUp className="w-3 h-3 text-emerald-400" />
            <span className="text-emerald-400">{totalAttending}</span> akan hadir &middot;
            <span className="text-red-400">{totalNotAttending}</span> tidak hadir
          </div>
        </div>
      </div>
    </div>
  );
}
