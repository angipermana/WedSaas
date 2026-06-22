import { createClient } from "@/utils/supabase/server";
import { notFound } from "next/navigation";

export default async function InvitationPage({ params, searchParams }: { params: { slug: string }, searchParams: { to?: string } }) {
  const guestName = searchParams.to || "Tamu Undangan";
  const supabase = await createClient();

  const { data: invitation } = await supabase
    .from('invitations')
    .select(`
      *,
      invitation_couples (*),
      invitation_events (*)
    `)
    .eq('slug', params.slug)
    .single();

  if (!invitation) {
    notFound();
  }

  const couple = invitation.invitation_couples?.[0] || {};
  const event = invitation.invitation_events?.[0] || {};

  return (
    <div className="min-h-screen bg-rose-50 flex flex-col items-center font-serif text-slate-800">
      {/* Mobile container */}
      <div className="w-full max-w-md bg-white min-h-screen shadow-xl relative overflow-hidden">
        
        {/* Cover Section */}
        <section className="relative h-screen flex flex-col items-center justify-center text-center p-8 bg-[url('https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=1000&auto=format&fit=crop')] bg-cover bg-center">
          <div className="absolute inset-0 bg-black/40" />
          <div className="relative z-10 text-white space-y-6">
            <p className="text-sm tracking-widest uppercase">The Wedding Of</p>
            <h1 className="text-5xl font-bold font-serif tracking-wide">{couple.groom_name || 'Romeo'} & {couple.bride_name || 'Juliet'}</h1>
            <p className="text-lg">{event.akad_date ? new Date(event.akad_date).toLocaleDateString() : 'Segera Hadir'}</p>
            
            <div className="mt-12 bg-white/20 backdrop-blur-sm p-6 rounded-xl border border-white/30">
              <p className="text-sm mb-2">Kepada Yth.</p>
              <p className="text-2xl font-semibold">{guestName}</p>
            </div>
            
            <button className="mt-8 bg-white text-slate-900 px-6 py-3 rounded-full font-medium hover:bg-slate-100 transition shadow-lg">
              Buka Undangan
            </button>
          </div>
        </section>

        {/* Content Section */}
        <section className="py-16 px-8 text-center bg-white">
          <p className="text-sm text-slate-500 mb-8 italic">
            "Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu isteri-isteri dari jenismu sendiri..."
          </p>
          <h2 className="text-3xl font-serif mb-12 text-rose-900">Mempelai</h2>
          
          <div className="space-y-12">
            <div>
              <div className="w-32 h-32 mx-auto rounded-full bg-slate-200 mb-4 overflow-hidden">
                {/* Image placeholder */}
              </div>
              <h3 className="text-2xl font-bold">{couple.groom_name || 'Romeo'}</h3>
              <p className="text-sm text-slate-500 mt-2">Putra dari Keluarga Mempelai Pria</p>
            </div>
            <div className="text-4xl text-rose-300 font-serif">&</div>
            <div>
              <div className="w-32 h-32 mx-auto rounded-full bg-slate-200 mb-4 overflow-hidden">
                {/* Image placeholder */}
              </div>
              <h3 className="text-2xl font-bold">{couple.bride_name || 'Juliet'}</h3>
              <p className="text-sm text-slate-500 mt-2">Putri dari Keluarga Mempelai Wanita</p>
            </div>
          </div>
        </section>

        {/* RSVP Section */}
        <section className="py-16 px-8 bg-rose-50 text-center">
          <h2 className="text-3xl font-serif mb-8 text-rose-900">RSVP</h2>
          <form className="space-y-4 text-left">
            <div>
              <label className="block text-sm font-medium mb-1">Nama Lengkap</label>
              <input type="text" className="w-full border rounded-md px-3 py-2" placeholder="Nama Anda" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Kehadiran</label>
              <select className="w-full border rounded-md px-3 py-2">
                <option>Hadir</option>
                <option>Tidak Hadir</option>
              </select>
            </div>
            <button type="submit" className="w-full bg-rose-900 text-white py-3 rounded-md font-medium">
              Kirim Konfirmasi
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}
