import { Palette, Sparkles, Lock } from "lucide-react";
import Link from "next/link";

const themes = [
  {
    id: "Classic Elegant",
    name: "Classic Elegant",
    desc: "Elegan & romantis, cocok untuk pernikahan formal.",
    preview: "from-rose-900 via-rose-800 to-amber-900",
    accent: "rose",
    free: true,
  },
  {
    id: "Modern Minimalist",
    name: "Modern Minimalist",
    desc: "Bersih & modern, tampilan hitam putih yang sleek.",
    preview: "from-slate-900 via-slate-800 to-zinc-900",
    accent: "slate",
    free: true,
  },
  {
    id: "Garden Floral",
    name: "Garden Floral",
    desc: "Segar & natural, terinspirasi dari keindahan taman.",
    preview: "from-green-900 via-emerald-800 to-teal-900",
    accent: "emerald",
    free: false,
  },
  {
    id: "Royal Gold",
    name: "Royal Gold",
    desc: "Mewah & glamour, sentuhan emas untuk pernikahan prestisius.",
    preview: "from-yellow-900 via-amber-800 to-orange-900",
    accent: "amber",
    free: false,
  },
  {
    id: "Bohemian Sunset",
    name: "Bohemian Sunset",
    desc: "Hangat & artistik, warna-warna senja yang memukau.",
    preview: "from-orange-900 via-rose-800 to-pink-900",
    accent: "orange",
    free: false,
  },
];

export default function ThemePage() {
  return (
    <div className="space-y-6 max-w-4xl">

      {/* ── Header ─────────────────────────────────────────────────────────── */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Theme & Design</h1>
          <p className="text-white/40 mt-1 text-sm">Pilih tampilan undangan digital yang sesuai dengan konsep pernikahan Anda.</p>
        </div>
      </div>

      {/* ── Info Banner ───────────────────────────────────────────────────────── */}
      <div className="rounded-2xl p-4 flex items-center gap-3"
           style={{ background: "rgba(99,102,241,0.08)", border: "1px solid rgba(99,102,241,0.15)" }}>
        <Sparkles className="w-5 h-5 text-indigo-400 flex-shrink-0" />
        <p className="text-white/60 text-sm">
          Tema dapat diubah kapan saja melalui builder undangan. Tema berbayar tersedia untuk pengguna Premium & Business.
        </p>
        <Link href="/subscription" className="text-indigo-400 hover:text-indigo-300 text-sm font-medium transition-colors flex-shrink-0">
          Upgrade →
        </Link>
      </div>

      {/* ── Theme Grid ───────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {themes.map((theme) => (
          <div
            key={theme.id}
            className="glass-card rounded-2xl overflow-hidden group hover:border-white/20 transition-all duration-300 cursor-pointer"
          >
            {/* Preview */}
            <div className={`h-40 bg-gradient-to-br ${theme.preview} relative flex items-center justify-center overflow-hidden`}>
              {/* Decorative elements */}
              <div className="absolute inset-0 opacity-20" style={{
                backgroundImage: "radial-gradient(circle at 30% 70%, rgba(255,255,255,0.1) 0%, transparent 50%), radial-gradient(circle at 70% 30%, rgba(255,255,255,0.05) 0%, transparent 50%)"
              }} />
              <div className="text-center z-10">
                <p className="text-white/50 text-[9px] tracking-widest uppercase font-semibold mb-1">The Wedding Of</p>
                <p className="text-white text-2xl font-serif opacity-80">Romeo & Juliet</p>
              </div>

              {/* Lock overlay for premium themes */}
              {!theme.free && (
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur flex items-center justify-center">
                      <Lock className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-white text-xs font-medium">Premium Theme</span>
                  </div>
                </div>
              )}

              {/* Free/Premium badge */}
              <div className="absolute top-3 right-3">
                {theme.free ? (
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    Free
                  </span>
                ) : (
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                    Premium
                  </span>
                )}
              </div>
            </div>

            {/* Info */}
            <div className="p-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-white font-semibold text-sm">{theme.name}</h3>
                  <p className="text-white/40 text-xs mt-0.5 leading-relaxed">{theme.desc}</p>
                </div>
                <Palette className="w-4 h-4 text-white/20 flex-shrink-0 mt-0.5" />
              </div>
              <button
                className={`w-full mt-3 py-2 rounded-lg text-xs font-medium transition-all ${
                  theme.free
                    ? "bg-indigo-600/80 hover:bg-indigo-600 text-white"
                    : "bg-white/[0.04] hover:bg-white/[0.08] text-white/50"
                }`}
              >
                {theme.free ? "Pilih Tema Ini" : "Upgrade untuk Akses"}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* ── Custom Theme Info ─────────────────────────────────────────────────── */}
      <div className="glass-card rounded-2xl p-6 text-center">
        <Sparkles className="w-8 h-8 text-indigo-400 mx-auto mb-3" />
        <h3 className="text-white font-semibold mb-2">Custom Theme (Coming Soon)</h3>
        <p className="text-white/40 text-sm max-w-sm mx-auto">
          Kami sedang mengembangkan fitur custom theme builder di mana Anda bisa membuat tampilan undangan 100% sesuai keinginan.
        </p>
      </div>
    </div>
  );
}
