import Link from "next/link";
import { ArrowLeft, Mail, Heart } from "lucide-react";

type SearchParams = Promise<{ message?: string }>;

export default async function ForgotPasswordPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const message = params.message;
  const isSuccess = message?.toLowerCase().includes("berhasil") || message?.toLowerCase().includes("dikirim");

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#030014] px-4 relative overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-1/4 -left-20 w-[500px] h-[500px] bg-indigo-700 rounded-full mix-blend-multiply filter blur-[140px] opacity-15 animate-blob" />
      <div className="absolute bottom-1/4 -right-20 w-[500px] h-[500px] bg-purple-700 rounded-full mix-blend-multiply filter blur-[140px] opacity-15 animate-blob animation-delay-2000" />

      <div className="w-full max-w-md z-10">
        {/* Back Link */}
        <Link href="/login" className="inline-flex items-center gap-2 mb-8 text-white/40 hover:text-white transition-colors text-sm group">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
          Kembali ke Login
        </Link>

        {/* Card */}
        <div className="glass-card p-8 sm:p-10 rounded-3xl border border-white/[0.08]">

          {/* Logo + Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 shadow-lg shadow-indigo-500/30 mb-4">
              <Heart className="w-6 h-6 text-white" fill="white" />
            </div>
            <h1 className="text-3xl font-bold text-white mb-1.5 tracking-tight">Lupa Password?</h1>
            <p className="text-white/40 text-sm">
              Masukkan email Anda dan kami akan mengirimkan link untuk reset password.
            </p>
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

          {/* Email form */}
          {!isSuccess && (
            <form className="space-y-5">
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

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 py-3.5 mt-2 rounded-xl text-white font-semibold text-sm bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 transition-all duration-300 hover:-translate-y-0.5"
              >
                <Mail className="w-4 h-4" />
                Kirim Link Reset Password
              </button>
            </form>
          )}

          {isSuccess && (
            <div className="text-center py-4">
              <p className="text-white/60 text-sm">
                Cek inbox email Anda dan ikuti instruksi untuk reset password.
              </p>
            </div>
          )}

          {/* Back to login */}
          <p className="mt-8 text-center text-sm text-white/40">
            Ingat password Anda?{" "}
            <Link href="/login" className="text-indigo-400 hover:text-indigo-300 font-medium transition-colors">
              Masuk sekarang
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
