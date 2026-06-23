import { createClient } from "@/utils/supabase/server";
import { MessageSquare, Search, Eye, EyeOff, Heart } from "lucide-react";

// ── Mock messages (fallback) ──────────────────────────────────────────────────
const mockMessages = [
  { id: "1", name: "Siti Aminah", message: "Selamat menempuh hidup baru! Semoga samawa dan selalu bahagia bersama. Doa kami selalu menyertai kalian berdua.", is_hidden: false, created_at: "2024-12-15T08:00:00Z" },
  { id: "2", name: "Keluarga Besar Joko", message: "Doa terbaik untuk kalian berdua, semoga langgeng dan dikaruniai keturunan yang sholeh/sholehah.", is_hidden: false, created_at: "2024-12-14T10:30:00Z" },
  { id: "3", name: "Rizki Pratama", message: "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khoirin. Aamiin ya Robbal'alamiin.", is_hidden: false, created_at: "2024-12-13T09:00:00Z" },
  { id: "4", name: "Dewi Rahayu", message: "Semoga menjadi keluarga yang sakinah mawaddah warahmah. Selamat berbahagia!", is_hidden: false, created_at: "2024-12-12T14:00:00Z" },
  { id: "5", name: "Ahmad Fauzi", message: "Selamat ya! Semoga pernikahan kalian penuh berkah dan kebahagiaan selalu.", is_hidden: true, created_at: "2024-12-11T16:00:00Z" },
];

export default async function MessagesPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  // Fetch invitations for this user
  const { data: invitations } = await supabase
    .from("invitations")
    .select("id, title")
    .eq("user_id", user?.id ?? "");

  const invitationIds = invitations?.map((i) => i.id) ?? [];

  // Fetch messages
  let messages: any[] = [];
  if (invitationIds.length > 0) {
    const { data } = await supabase
      .from("guest_messages")
      .select("*, invitations(title)")
      .in("invitation_id", invitationIds)
      .order("created_at", { ascending: false });
    messages = data ?? [];
  }

  const displayMessages = messages.length > 0 ? messages : mockMessages;
  const visibleCount = displayMessages.filter((m) => !m.is_hidden).length;
  const hiddenCount = displayMessages.filter((m) => m.is_hidden).length;

  return (
    <div className="space-y-6 max-w-7xl">

      {/* ── Header ─────────────────────────────────────────────────────────── */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Pesan Tamu</h1>
          <p className="text-white/40 mt-1 text-sm">Ucapan dan doa restu dari tamu undangan Anda.</p>
        </div>
      </div>

      {/* ── Stats ─────────────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="glass-card rounded-2xl p-5">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20 mb-3">
            <MessageSquare className="w-5 h-5 text-white" />
          </div>
          <p className="text-white/40 text-xs font-medium uppercase tracking-wider mb-1">Total Pesan</p>
          <h3 className="text-3xl font-bold text-white">{displayMessages.length}</h3>
        </div>
        <div className="glass-card rounded-2xl p-5">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center shadow-lg shadow-emerald-500/20 mb-3">
            <Eye className="w-5 h-5 text-white" />
          </div>
          <p className="text-white/40 text-xs font-medium uppercase tracking-wider mb-1">Ditampilkan</p>
          <h3 className="text-3xl font-bold text-white">{visibleCount}</h3>
        </div>
        <div className="glass-card rounded-2xl p-5">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-slate-500 to-slate-600 flex items-center justify-center shadow-lg mb-3">
            <EyeOff className="w-5 h-5 text-white" />
          </div>
          <p className="text-white/40 text-xs font-medium uppercase tracking-wider mb-1">Disembunyikan</p>
          <h3 className="text-3xl font-bold text-white">{hiddenCount}</h3>
        </div>
      </div>

      {/* ── Search ────────────────────────────────────────────────────────────── */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
          <input
            type="text"
            placeholder="Cari ucapan tamu..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.08] text-white placeholder-white/30 text-sm focus:outline-none focus:border-indigo-500/50 focus:bg-white/[0.06] transition-all"
          />
        </div>
      </div>

      {/* ── Messages Grid ─────────────────────────────────────────────────────── */}
      {displayMessages.length === 0 ? (
        <div className="glass-card rounded-2xl p-12 text-center">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-white/10 flex items-center justify-center mx-auto mb-5">
            <MessageSquare className="w-7 h-7 text-indigo-400" />
          </div>
          <h3 className="text-white font-semibold text-lg mb-2">Belum ada pesan</h3>
          <p className="text-white/40 text-sm max-w-xs mx-auto">
            Tamu yang membuka undangan dan mengirim ucapan akan muncul di sini.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {displayMessages.map((msg: any) => (
            <div
              key={msg.id}
              className={`glass-card rounded-2xl p-5 flex flex-col gap-3 relative group hover:border-white/15 transition-all duration-300 ${
                msg.is_hidden ? "opacity-50" : ""
              }`}
            >
              {msg.is_hidden && (
                <div className="absolute top-3 right-3">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] text-white/40 bg-white/[0.04] border border-white/[0.08]">
                    <EyeOff className="w-2.5 h-2.5" />
                    Tersembunyi
                  </span>
                </div>
              )}

              {/* Avatar + Name */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-400/20 to-purple-400/20 border border-white/10 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                  {msg.name?.charAt(0)?.toUpperCase() ?? "?"}
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">{msg.name}</p>
                  <p className="text-white/30 text-xs">
                    {new Date(msg.created_at).toLocaleDateString("id-ID", {
                      day: "numeric", month: "short", year: "numeric",
                    })}
                  </p>
                </div>
              </div>

              {/* Message */}
              <div className="flex-1">
                <Heart className="w-3 h-3 text-rose-500/50 fill-rose-500/50 mb-2" />
                <p className="text-white/60 text-sm italic leading-relaxed line-clamp-4">
                  &ldquo;{msg.message}&rdquo;
                </p>
              </div>

              {/* Invitation label (if multiple invitations) */}
              {msg.invitations?.title && (
                <p className="text-indigo-400/50 text-[10px] pt-2 border-t border-white/[0.04]">
                  📨 {msg.invitations.title}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
