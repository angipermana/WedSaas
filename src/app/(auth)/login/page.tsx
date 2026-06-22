import Link from "next/link";
import { login } from '../actions'
import { PasswordInput } from "@/components/ui/password-input";
import { ArrowLeft, Mail, Lock, Heart } from "lucide-react";

type SearchParams = Promise<{ message?: string }>

export default async function LoginPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams
  const message = params.message

  const isSuccess = message?.toLowerCase().includes('berhasil') ||
                    message?.toLowerCase().includes('sukses') ||
                    message?.toLowerCase().includes('konfirmasi')

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#030014] px-4 relative overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-1/4 -left-20 w-[500px] h-[500px] bg-indigo-700 rounded-full mix-blend-multiply filter blur-[140px] opacity-15 animate-blob" />
      <div className="absolute bottom-1/4 -right-20 w-[500px] h-[500px] bg-purple-700 rounded-full mix-blend-multiply filter blur-[140px] opacity-15 animate-blob animation-delay-2000" />

      <div className="w-full max-w-md z-10">
        {/* Back Link */}
        <Link href="/" className="inline-flex items-center gap-2 mb-8 text-white/40 hover:text-white transition-colors text-sm group">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
          Kembali ke Beranda
        </Link>

        {/* Card */}
        <div className="glass-card p-8 sm:p-10 rounded-3xl border border-white/[0.08]">

          {/* Logo + Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 shadow-lg shadow-indigo-500/30 mb-4">
              <Heart className="w-6 h-6 text-white" fill="white" />
            </div>
            <h1 className="text-3xl font-bold text-white mb-1.5 tracking-tight">Selamat Datang</h1>
            <p className="text-white/40 text-sm">Masuk ke akun WedSaaS kamu.</p>
          </div>

          {/* Message Banner */}
          {message && (
            <div className={`p-4 rounded-xl text-sm mb-6 text-center border ${
              isSuccess
                ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"
                : "bg-red-500/10 border-red-500/20 text-red-400"
            }`}>
              {message}
            </div>
          )}

          {/* Form */}
          <form className="space-y-5" action={login}>
            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-white/60 mb-2" htmlFor="email">
                Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  className="w-full pl-10 pr-4 py-3 bg-white/[0.04] border border-white/[0.08] rounded-xl text-white placeholder:text-white/25 focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500/50 outline-none transition-all text-sm"
                  placeholder="nama@email.com"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-sm font-medium text-white/60" htmlFor="password">
                  Password
                </label>
                <Link href="/forgot-password" className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors">
                  Lupa password?
                </Link>
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 z-10" />
                <PasswordInput
                  id="password"
                  name="password"
                  className="w-full pl-10 pr-12 py-3 bg-white/[0.04] border border-white/[0.08] rounded-xl text-white placeholder:text-white/25 focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500/50 outline-none transition-all text-sm"
                />
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 py-3.5 mt-2 rounded-xl text-white font-semibold text-sm bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 transition-all duration-300 hover:-translate-y-0.5"
            >
              Masuk ke Dashboard
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-4 my-6">
            <div className="flex-1 h-px bg-white/[0.06]" />
            <span className="text-white/25 text-xs">atau</span>
            <div className="flex-1 h-px bg-white/[0.06]" />
          </div>

          {/* Google OAuth (placeholder — requires Supabase OAuth setup) */}
          <button
            type="button"
            className="w-full flex items-center justify-center gap-3 py-3 rounded-xl text-white/60 hover:text-white text-sm border border-white/[0.08] hover:bg-white/[0.04] transition-all"
          >
            {/* Google icon SVG */}
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            Lanjutkan dengan Google
          </button>

          {/* Register link */}
          <p className="mt-8 text-center text-sm text-white/40">
            Belum punya akun?{" "}
            <Link href="/register" className="text-indigo-400 hover:text-indigo-300 font-medium transition-colors">
              Daftar sekarang
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
