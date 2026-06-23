import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";
import { User, Mail, Lock, Bell, Shield, Trash2, Save } from "lucide-react";
import { logout } from "@/app/(auth)/actions";

export default async function SettingsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  // Fetch profile data
  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  const displayName = profile?.full_name || user.user_metadata?.full_name || "";
  const displayEmail = user.email || "";

  return (
    <div className="space-y-6 max-w-3xl">

      {/* ── Header ─────────────────────────────────────────────────────────── */}
      <div>
        <h1 className="text-3xl font-bold text-white tracking-tight">Pengaturan Akun</h1>
        <p className="text-white/40 mt-1 text-sm">Kelola profil dan preferensi akun Anda.</p>
      </div>

      {/* ── Profile Section ───────────────────────────────────────────────────── */}
      <div className="glass-card rounded-2xl overflow-hidden">
        <div className="p-5 border-b border-white/[0.06] flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-indigo-500/20 flex items-center justify-center">
            <User className="w-4 h-4 text-indigo-400" />
          </div>
          <h2 className="text-white font-semibold">Profil Saya</h2>
        </div>
        <form className="p-6 space-y-5">
          {/* Avatar Placeholder */}
          <div className="flex items-center gap-5">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white font-bold text-2xl shadow-lg shadow-indigo-500/20 flex-shrink-0">
              {displayName?.charAt(0)?.toUpperCase() || displayEmail?.charAt(0)?.toUpperCase() || "U"}
            </div>
            <div>
              <p className="text-white font-medium">{displayName || "Belum diatur"}</p>
              <p className="text-white/40 text-sm">{displayEmail}</p>
              <button type="button" className="mt-2 text-xs text-indigo-400 hover:text-indigo-300 transition-colors">
                Ganti foto profil
              </button>
            </div>
          </div>

          <div>
            <label className="block text-white/50 text-xs mb-1.5 font-medium">Nama Lengkap</label>
            <input
              type="text"
              name="full_name"
              defaultValue={displayName}
              className="w-full bg-white/[0.04] border border-white/[0.1] text-white text-sm rounded-lg px-3 py-2.5 placeholder-white/20 focus:outline-none focus:border-indigo-500/60 focus:bg-white/[0.06] transition-all"
              placeholder="Nama lengkap Anda"
            />
          </div>

          <div>
            <label className="block text-white/50 text-xs mb-1.5 font-medium">Email</label>
            <input
              type="email"
              defaultValue={displayEmail}
              disabled
              className="w-full bg-white/[0.02] border border-white/[0.06] text-white/40 text-sm rounded-lg px-3 py-2.5 cursor-not-allowed"
            />
            <p className="text-white/20 text-xs mt-1">Email tidak dapat diubah setelah registrasi.</p>
          </div>

          <button
            type="submit"
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-white text-sm font-medium bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 shadow-lg shadow-indigo-500/25 transition-all duration-300 hover:-translate-y-0.5"
          >
            <Save className="w-4 h-4" />
            Simpan Perubahan
          </button>
        </form>
      </div>

      {/* ── Password Section ──────────────────────────────────────────────────── */}
      <div className="glass-card rounded-2xl overflow-hidden">
        <div className="p-5 border-b border-white/[0.06] flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-purple-500/20 flex items-center justify-center">
            <Lock className="w-4 h-4 text-purple-400" />
          </div>
          <h2 className="text-white font-semibold">Ubah Password</h2>
        </div>
        <form className="p-6 space-y-5">
          <div>
            <label className="block text-white/50 text-xs mb-1.5 font-medium">Password Baru</label>
            <input
              type="password"
              name="new_password"
              className="w-full bg-white/[0.04] border border-white/[0.1] text-white text-sm rounded-lg px-3 py-2.5 placeholder-white/20 focus:outline-none focus:border-indigo-500/60 focus:bg-white/[0.06] transition-all"
              placeholder="••••••••"
            />
          </div>
          <div>
            <label className="block text-white/50 text-xs mb-1.5 font-medium">Konfirmasi Password Baru</label>
            <input
              type="password"
              name="confirm_password"
              className="w-full bg-white/[0.04] border border-white/[0.1] text-white text-sm rounded-lg px-3 py-2.5 placeholder-white/20 focus:outline-none focus:border-indigo-500/60 focus:bg-white/[0.06] transition-all"
              placeholder="••••••••"
            />
          </div>
          <button
            type="submit"
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-white text-sm font-medium bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 shadow-lg shadow-purple-500/25 transition-all duration-300 hover:-translate-y-0.5"
          >
            <Shield className="w-4 h-4" />
            Update Password
          </button>
        </form>
      </div>

      {/* ── Notification Section ──────────────────────────────────────────────── */}
      <div className="glass-card rounded-2xl overflow-hidden">
        <div className="p-5 border-b border-white/[0.06] flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-amber-500/20 flex items-center justify-center">
            <Bell className="w-4 h-4 text-amber-400" />
          </div>
          <h2 className="text-white font-semibold">Notifikasi</h2>
        </div>
        <div className="p-6 space-y-4">
          {[
            { label: "RSVP baru masuk", desc: "Notifikasi saat ada tamu yang konfirmasi kehadiran", defaultChecked: true },
            { label: "Pesan tamu baru", desc: "Notifikasi saat ada ucapan baru dari tamu", defaultChecked: true },
            { label: "Laporan mingguan", desc: "Ringkasan performa undangan setiap minggu", defaultChecked: false },
          ].map((item) => (
            <div key={item.label} className="flex items-start justify-between gap-4">
              <div>
                <p className="text-white text-sm font-medium">{item.label}</p>
                <p className="text-white/40 text-xs mt-0.5">{item.desc}</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer flex-shrink-0">
                <input type="checkbox" defaultChecked={item.defaultChecked} className="sr-only peer" />
                <div className="w-10 h-5 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-5 peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white/60 peer-checked:after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-indigo-600" />
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* ── Danger Zone ───────────────────────────────────────────────────────── */}
      <div className="rounded-2xl overflow-hidden border border-red-500/20" style={{ background: "rgba(239,68,68,0.04)" }}>
        <div className="p-5 border-b border-red-500/10 flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-red-500/20 flex items-center justify-center">
            <Trash2 className="w-4 h-4 text-red-400" />
          </div>
          <h2 className="text-red-400 font-semibold">Danger Zone</h2>
        </div>
        <div className="p-6 flex items-center justify-between">
          <div>
            <p className="text-white text-sm font-medium">Hapus Akun</p>
            <p className="text-white/40 text-xs mt-0.5">
              Semua data undangan dan RSVP akan dihapus permanen dan tidak bisa dikembalikan.
            </p>
          </div>
          <button
            type="button"
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-red-400 hover:text-white hover:bg-red-500 text-sm font-medium border border-red-500/30 hover:border-red-500 transition-all flex-shrink-0"
          >
            <Trash2 className="w-4 h-4" />
            Hapus Akun
          </button>
        </div>
      </div>

      {/* ── Sign Out ──────────────────────────────────────────────────────────── */}
      <div className="glass-card rounded-2xl p-5 flex items-center justify-between">
        <div>
          <p className="text-white text-sm font-medium">Keluar dari Akun</p>
          <p className="text-white/40 text-xs mt-0.5">Logout dari semua sesi aktif.</p>
        </div>
        <form action={logout}>
          <button
            type="submit"
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-white/60 hover:text-white text-sm font-medium border border-white/10 hover:bg-white/[0.06] transition-all"
          >
            <Mail className="w-4 h-4" />
            Sign Out
          </button>
        </form>
      </div>

    </div>
  );
}
