import { Sparkles, ArrowRight, Heart, Calendar, MapPin } from "lucide-react";
import { createInvitation } from "./actions";

type PageProps = {
  searchParams: Promise<{ error?: string }>;
};

export default async function BuilderPage({ searchParams }: PageProps) {
  const { error } = await searchParams;

  const inputClass =
    "w-full bg-white/[0.04] border border-white/[0.1] text-white text-sm rounded-lg px-3 py-2.5 placeholder-white/20 focus:outline-none focus:border-indigo-500/60 focus:bg-white/[0.06] transition-all";

  return (
    <div className="flex flex-col lg:flex-row gap-8 min-h-[calc(100vh-8rem)]">
      {/* Editor Sidebar */}
      <div className="w-full lg:w-96 bg-slate-900/40 backdrop-blur-xl border border-white/[0.08] rounded-2xl flex flex-col h-[calc(100vh-10rem)]">
        <div className="p-5 border-b border-white/[0.06]">
          <h2 className="font-bold text-lg text-white">Buat Undangan Baru</h2>
          <p className="text-xs text-white/40 mt-1">Langkah awal membuat undangan digital premium Anda.</p>
        </div>
        
        {error && (
          <div className="mx-5 mt-4 p-3 bg-red-500/10 border border-red-500/20 text-red-400 text-xs rounded-xl flex items-start gap-2">
            <span className="flex-shrink-0">⚠️</span>
            <span>{error}</span>
          </div>
        )}

        <form action={createInvitation} className="flex-1 overflow-y-auto p-5 space-y-5 scrollbar-thin">
          {/* Section: Basic Info */}
          <section className="space-y-4">
            <div className="flex items-center gap-2 border-b border-white/[0.06] pb-2">
              <div className="w-5 h-5 rounded-md bg-indigo-500/20 flex items-center justify-center">
                <Sparkles className="w-3 h-3 text-indigo-400" />
              </div>
              <h3 className="font-semibold text-white text-xs uppercase tracking-wider">1. Info Dasar</h3>
            </div>
            
            <div>
              <label className="block text-white/50 text-xs mb-1.5 font-medium">Judul Undangan (e.g. Pernikahan Reza & Sari)</label>
              <input type="text" name="title" required className={inputClass} placeholder="Judul undangan" />
            </div>
            
            <div>
              <label className="block text-white/50 text-xs mb-1.5 font-medium">URL Slug Kustom</label>
              <div className="flex items-center">
                <span className="text-xs text-white/30 bg-white/[0.03] px-3 py-3 border border-r-0 border-white/[0.1] rounded-l-lg select-none">
                  /invite/
                </span>
                <input type="text" name="slug" required className={`${inputClass} rounded-l-none`} placeholder="reza-sari" />
              </div>
            </div>
          </section>

          {/* Section: Couple Info */}
          <section className="space-y-4 pt-2">
            <div className="flex items-center gap-2 border-b border-white/[0.06] pb-2">
              <div className="w-5 h-5 rounded-md bg-indigo-500/20 flex items-center justify-center">
                <span className="text-[10px]">👩‍❤️‍👨</span>
              </div>
              <h3 className="font-semibold text-white text-xs uppercase tracking-wider">2. Data Mempelai</h3>
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-white/50 text-xs mb-1.5 font-medium">Pria</label>
                <input type="text" name="groom_name" required className={inputClass} placeholder="Nama Pria" />
              </div>
              <div>
                <label className="block text-white/50 text-xs mb-1.5 font-medium">Wanita</label>
                <input type="text" name="bride_name" required className={inputClass} placeholder="Nama Wanita" />
              </div>
            </div>
          </section>

          {/* Section: Event Details */}
          <section className="space-y-4 pt-2">
            <div className="flex items-center gap-2 border-b border-white/[0.06] pb-2">
              <div className="w-5 h-5 rounded-md bg-indigo-500/20 flex items-center justify-center">
                <span className="text-[10px]">📅</span>
              </div>
              <h3 className="font-semibold text-white text-xs uppercase tracking-wider">3. Waktu Akad</h3>
            </div>
            
            <div>
              <label className="block text-white/50 text-xs mb-1.5 font-medium">Tanggal Akad</label>
              <input type="date" name="akad_date" className={inputClass} />
            </div>
            <div>
              <label className="block text-white/50 text-xs mb-1.5 font-medium">Lokasi Akad</label>
              <input type="text" name="akad_venue" className={inputClass} placeholder="Nama Masjid / Gedung" />
            </div>
          </section>

          <div className="pt-4 border-t border-white/[0.06]">
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-white font-semibold text-sm bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 transition-all duration-300 active:scale-[0.98]"
            >
              Buat & Lanjut ke Editor
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>
      </div>

      {/* Preview Placeholder — tampil sebelum undangan dibuat */}
      <div className="flex-1 bg-slate-950/50 backdrop-blur-xl border border-white/[0.08] rounded-2xl flex flex-col items-center justify-center p-8 relative min-h-[500px]">
        <div className="absolute top-4 left-6">
          <span className="bg-white/5 backdrop-blur border border-white/10 px-3.5 py-1.5 rounded-full text-xs font-semibold shadow-sm text-white/60">
            Preview Undangan
          </span>
        </div>
        
        {/* Mobile Mockup dengan placeholder content */}
        <div className="w-[375px] h-[667px] bg-black rounded-[3rem] shadow-2xl border-[10px] border-slate-800 overflow-hidden relative mt-4">
          <div className="absolute top-0 inset-x-0 h-4 bg-slate-800 rounded-b-2xl w-32 mx-auto z-50 flex items-center justify-center">
            <div className="w-12 h-1 bg-slate-700 rounded-full" />
          </div>
          
          {/* Placeholder UI — mockup undangan */}
          <div className="w-full h-full bg-[#0b1224] flex flex-col overflow-hidden">
            {/* Hero */}
            <div className="h-64 bg-gradient-to-b from-[#1a1a3e] to-[#0b1224] flex flex-col items-center justify-center text-center p-6 relative">
              <div className="absolute inset-0 opacity-20"
                style={{ backgroundImage: "radial-gradient(circle at 50% 50%, rgba(99,102,241,0.4) 0%, transparent 70%)" }}
              />
              <p className="text-[9px] tracking-widest uppercase text-amber-300 font-semibold mb-3">The Wedding Of</p>
              <h2 className="text-4xl text-white" style={{ fontFamily: "cursive" }}>
                Nama & Nama
              </h2>
              <div className="flex gap-3 mt-4">
                {["Hari", "Jam", "Menit", "Detik"].map(u => (
                  <div key={u} className="text-center">
                    <span className="block text-lg font-bold text-white">--</span>
                    <span className="text-[8px] text-white/50">{u}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Content blocks */}
            <div className="flex-1 p-5 space-y-3">
              <div className="flex items-center gap-2 text-white/30">
                <Heart className="w-4 h-4 text-rose-500/50" />
                <div className="h-2 bg-white/10 rounded flex-1" />
              </div>
              <div className="bg-white/5 rounded-xl p-4 space-y-2">
                <div className="flex items-center gap-2">
                  <Calendar className="w-3.5 h-3.5 text-indigo-400/50" />
                  <div className="h-2 bg-white/10 rounded w-32" />
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-indigo-400/50" />
                  <div className="h-2 bg-white/10 rounded w-24" />
                </div>
              </div>
              <div className="bg-white/5 rounded-xl p-4 space-y-2">
                <div className="h-2 bg-white/10 rounded w-28" />
                <div className="h-2 bg-white/10 rounded w-20" />
              </div>
            </div>
          </div>
        </div>

        {/* Hint text */}
        <p className="text-white/25 text-xs mt-4 text-center max-w-[280px]">
          Preview akan tampil otomatis setelah undangan dibuat dan bisa di-edit di langkah berikutnya.
        </p>
      </div>
    </div>
  );
}

