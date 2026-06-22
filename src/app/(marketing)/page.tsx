import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function MarketingPage() {
  return (
    <div className="flex flex-col min-h-screen relative overflow-hidden bg-[#030014]">
      {/* Background Blobs */}
      <div className="absolute top-0 -left-4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-[128px] opacity-20 animate-blob"></div>
      <div className="absolute top-0 -right-4 w-96 h-96 bg-indigo-500 rounded-full mix-blend-multiply filter blur-[128px] opacity-20 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-20 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-[128px] opacity-20 animate-blob animation-delay-4000"></div>

      {/* Navbar */}
      <header className="px-6 py-4 flex items-center justify-between glass sticky top-0 z-50">
        <div className="text-2xl font-bold text-white tracking-tighter">Wed<span className="text-indigo-400">SaaS</span></div>
        <nav className="hidden md:flex gap-8">
          <Link href="#features" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Features</Link>
          <Link href="#templates" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Templates</Link>
          <Link href="#pricing" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Pricing</Link>
        </nav>
        <div className="flex gap-4 items-center">
          <Link href="/login" className="text-sm font-medium text-slate-300 hover:text-white transition-colors hidden sm:block">
            Log in
          </Link>
          <Link href="/register">
            <Button className="rounded-full px-6">Coba Gratis</Button>
          </Link>
        </div>
      </header>

      <main className="flex-1 relative z-10">
        {/* Hero Section */}
        <section className="py-32 px-6 text-center max-w-5xl mx-auto flex flex-col items-center justify-center min-h-[80vh]">
          <div className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-slate-300 mb-8 backdrop-blur-md">
            <span className="flex h-2 w-2 rounded-full bg-indigo-500 mr-2 animate-pulse"></span>
            Platform Undangan Digital Premium
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-6 leading-tight">
            Undangan Pernikahan <br /> <span className="text-gradient">Masa Kini</span>
          </h1>
          <p className="text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            Buat website undangan pernikahan yang elegan, bagikan link dengan mudah, kelola RSVP, dan terima ucapan serta amplop digital dalam satu platform modern.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center w-full sm:w-auto">
            <Link href="/register" className="w-full sm:w-auto">
              <Button size="lg" className="w-full sm:w-auto text-lg px-8 rounded-full h-14">Mulai Sekarang</Button>
            </Link>
            <Link href="#demo" className="w-full sm:w-auto">
              <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg px-8 rounded-full h-14 bg-transparent border-white/20 hover:bg-white/5">Lihat Demo</Button>
            </Link>
          </div>
        </section>

        {/* Feature Section */}
        <section id="features" className="py-24 px-6 border-t border-white/5 bg-white/[0.02]">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Fitur Unggulan</h2>
              <p className="text-slate-400 max-w-2xl mx-auto text-lg">Dirancang khusus untuk memudahkan momen spesial Anda dengan teknologi terkini.</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="p-8 rounded-3xl glass-card transition-all duration-300 hover:-translate-y-1 hover:shadow-indigo-500/10">
                <div className="w-14 h-14 rounded-2xl bg-indigo-500/20 flex items-center justify-center mb-6 border border-indigo-500/30">
                  <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-indigo-400"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><polyline points="16 11 18 13 22 9"/></svg>
                </div>
                <h3 className="text-2xl font-semibold mb-3 text-white tracking-tight">RSVP Management</h3>
                <p className="text-slate-400 leading-relaxed">Kelola konfirmasi kehadiran tamu Anda dengan mudah dan real-time lewat dashboard intuitif.</p>
              </div>
              
              <div className="p-8 rounded-3xl glass-card transition-all duration-300 hover:-translate-y-1 hover:shadow-purple-500/10">
                <div className="w-14 h-14 rounded-2xl bg-purple-500/20 flex items-center justify-center mb-6 border border-purple-500/30">
                  <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-purple-400"><rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/></svg>
                </div>
                <h3 className="text-2xl font-semibold mb-3 text-white tracking-tight">Amplop Digital</h3>
                <p className="text-slate-400 leading-relaxed">Terima hadiah pernikahan berupa transfer bank atau e-wallet dengan aman dan sangat praktis.</p>
              </div>
              
              <div className="p-8 rounded-3xl glass-card transition-all duration-300 hover:-translate-y-1 hover:shadow-pink-500/10">
                <div className="w-14 h-14 rounded-2xl bg-pink-500/20 flex items-center justify-center mb-6 border border-pink-500/30">
                  <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-pink-400"><path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"/><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4"/><path d="M2 7h20"/><path d="M22 7v3a2 2 0 0 1-2 2v0a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12v0a2 2 0 0 1-2-2V7"/></svg>
                </div>
                <h3 className="text-2xl font-semibold mb-3 text-white tracking-tight">Tema Premium</h3>
                <p className="text-slate-400 leading-relaxed">Pilih dari berbagai template eksklusif yang modern dan sesuai dengan konsep pernikahan impian Anda.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="py-24 px-6 border-t border-white/5 bg-white/[0.01]">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Pilih Paket Sesuai Kebutuhan</h2>
              <p className="text-slate-400 max-w-2xl mx-auto text-lg">Platform Hybrid: Solusi terbaik untuk pasangan calon pengantin maupun Wedding Organizer.</p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {/* Personal Plan */}
              <div className="p-8 rounded-3xl glass-card relative overflow-hidden transition-all duration-300 hover:shadow-indigo-500/20 hover:-translate-y-1">
                <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-bl-full"></div>
                <h3 className="text-2xl font-bold text-white mb-2">Personal</h3>
                <p className="text-slate-400 mb-6">Cocok untuk calon pengantin</p>
                <div className="mb-8">
                  <span className="text-4xl font-extrabold text-white">Rp 149rb</span>
                  <span className="text-slate-500"> / undangan</span>
                </div>
                <ul className="space-y-4 mb-8 text-slate-300">
                  <li className="flex items-center gap-3"><svg className="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg> Akses semua tema premium</li>
                  <li className="flex items-center gap-3"><svg className="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg> Manajemen RSVP & Buku Tamu</li>
                  <li className="flex items-center gap-3"><svg className="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg> Fitur Amplop Digital</li>
                  <li className="flex items-center gap-3 text-slate-500"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg> Tanpa Custom Domain</li>
                </ul>
                <Link href="/register?plan=personal">
                  <Button className="w-full rounded-xl h-12 text-md">Buat Undangan</Button>
                </Link>
              </div>
              
              {/* Agency Plan */}
              <div className="p-8 rounded-3xl glass-card relative overflow-hidden border-indigo-500/30 transition-all duration-300 hover:shadow-purple-500/20 hover:-translate-y-1">
                <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-bl-full"></div>
                <div className="absolute top-4 right-4 bg-gradient-to-r from-indigo-500 to-purple-500 text-white text-xs font-bold px-3 py-1 rounded-full">POPULER</div>
                <h3 className="text-2xl font-bold text-white mb-2">Agency / EO</h3>
                <p className="text-slate-400 mb-6">Untuk Wedding Organizer & Vendor</p>
                <div className="mb-8">
                  <span className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Rp 499rb</span>
                  <span className="text-slate-500"> / bulan</span>
                </div>
                <ul className="space-y-4 mb-8 text-slate-300">
                  <li className="flex items-center gap-3"><svg className="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg> Buat undangan <strong>Unlimited</strong></li>
                  <li className="flex items-center gap-3"><svg className="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg> Client Management Dashboard</li>
                  <li className="flex items-center gap-3"><svg className="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg> <strong>White-label</strong> (Hapus watermark)</li>
                  <li className="flex items-center gap-3"><svg className="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg> Support <strong>Custom Domain</strong></li>
                </ul>
                <Link href="/register?plan=agency">
                  <Button className="w-full rounded-xl h-12 text-md bg-white text-indigo-900 hover:bg-slate-200">Mulai Langganan</Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-transparent text-slate-500 py-12 px-6 text-center relative z-10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center">
          <div className="text-xl font-bold text-white mb-4 md:mb-0">Wed<span className="text-indigo-400">SaaS</span></div>
          <p className="text-sm">&copy; {new Date().getFullYear()} WedSaaS. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
