'use client'

import Link from "next/link";
import { signup } from "../actions";
import { PasswordInput } from "@/components/ui/password-input";
import { useSearchParams } from "next/navigation";
import { useState, Suspense } from "react";
import {
  Heart, Building2, Check, Sparkles, ArrowLeft,
  User, Mail, Lock, ChevronRight
} from "lucide-react";

// ── Plan Card ─────────────────────────────────────────────────────────────────
function PlanCard({
  id, name, price, period, description, features, color, selected, onSelect,
}: {
  id: string; name: string; price: string; period: string; description: string;
  features: string[]; color: "indigo" | "purple"; selected: boolean; onSelect: () => void;
}) {
  const isIndigo = color === "indigo";
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`relative w-full text-left p-5 rounded-2xl border transition-all duration-300 cursor-pointer ${
        selected
          ? isIndigo
            ? "border-indigo-500/60 bg-indigo-500/10 shadow-lg shadow-indigo-500/15"
            : "border-purple-500/60 bg-purple-500/10 shadow-lg shadow-purple-500/15"
          : "border-white/[0.06] bg-white/[0.02] hover:border-white/[0.12] hover:bg-white/[0.04]"
      }`}
    >
      {/* Selected Indicator */}
      <div className={`absolute top-4 right-4 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
        selected
          ? isIndigo ? "border-indigo-400 bg-indigo-400" : "border-purple-400 bg-purple-400"
          : "border-white/20"
      }`}>
        {selected && <Check className="w-3 h-3 text-white" strokeWidth={3} />}
      </div>

      {/* Icon */}
      <div className={`w-10 h-10 rounded-xl mb-3 flex items-center justify-center ${
        isIndigo
          ? "bg-gradient-to-br from-indigo-500 to-indigo-600 shadow-md shadow-indigo-500/30"
          : "bg-gradient-to-br from-purple-500 to-pink-600 shadow-md shadow-purple-500/30"
      }`}>
        {id === "personal"
          ? <Heart className="w-5 h-5 text-white" />
          : <Building2 className="w-5 h-5 text-white" />
        }
      </div>

      <p className={`text-xs font-semibold uppercase tracking-wider mb-1 ${isIndigo ? "text-indigo-400" : "text-purple-400"}`}>
        {name}
      </p>
      <div className="flex items-baseline gap-1 mb-1">
        <span className="text-2xl font-bold text-white">{price}</span>
        <span className="text-white/40 text-xs">{period}</span>
      </div>
      <p className="text-white/50 text-xs mb-3">{description}</p>

      <ul className="space-y-1.5">
        {features.map((f) => (
          <li key={f} className="flex items-center gap-2 text-xs text-white/60">
            <Check className={`w-3 h-3 flex-shrink-0 ${isIndigo ? "text-indigo-400" : "text-purple-400"}`} />
            {f}
          </li>
        ))}
      </ul>
    </button>
  );
}

// ── Form inner ────────────────────────────────────────────────────────────────
function RegisterForm() {
  const searchParams = useSearchParams();
  const initialPlan = searchParams.get("plan") ?? "personal";
  const message = searchParams.get("message");

  const [selectedPlan, setSelectedPlan] = useState<"personal" | "agency">(
    initialPlan === "agency" ? "agency" : "personal"
  );
  const [loading, setLoading] = useState(false);

  const plans = [
    {
      id: "personal",
      name: "Personal",
      price: "Rp 99K",
      period: "/ sekali bayar",
      description: "Untuk pasangan yang ingin undangan digital elegan.",
      features: ["1 undangan digital", "RSVP + ucapan tamu", "Template premium", "Akses 12 bulan"],
      color: "indigo" as const,
    },
    {
      id: "agency",
      name: "Agency",
      price: "Rp 299K",
      period: "/ bulan",
      description: "Untuk Wedding Organizer & vendor profesional.",
      features: ["Unlimited undangan", "White-label & custom domain", "Multi-client dashboard", "Priority support"],
      color: "purple" as const,
    },
  ];

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    formData.set("plan", selectedPlan);
    await signup(formData);
    setLoading(false);
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#030014] px-4 py-12 relative overflow-hidden">
      {/* Animated background orbs */}
      <div className="absolute top-1/4 -left-20 w-[500px] h-[500px] bg-indigo-700 rounded-full mix-blend-multiply filter blur-[140px] opacity-15 animate-blob" />
      <div className="absolute bottom-1/4 -right-20 w-[500px] h-[500px] bg-purple-700 rounded-full mix-blend-multiply filter blur-[140px] opacity-15 animate-blob animation-delay-2000" />
      <div className="absolute top-3/4 left-1/3 w-[300px] h-[300px] bg-pink-700 rounded-full mix-blend-multiply filter blur-[120px] opacity-10 animate-blob animation-delay-4000" />

      <div className="w-full max-w-2xl z-10">
        {/* Back link */}
        <Link href="/" className="inline-flex items-center gap-2 mb-8 text-white/40 hover:text-white transition-colors text-sm group">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
          Kembali ke Beranda
        </Link>

        {/* Card */}
        <div className="glass-card p-8 rounded-3xl border border-white/[0.08]">

          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-4 text-xs font-medium text-indigo-300"
                 style={{ background: "rgba(99,102,241,0.1)", border: "1px solid rgba(99,102,241,0.2)" }}>
              <Sparkles className="w-3.5 h-3.5" />
              Mulai Gratis — Bayar Nanti
            </div>
            <h1 className="text-3xl font-bold text-white tracking-tight mb-2">Buat Akun WedSaaS</h1>
            <p className="text-white/40 text-sm">Pilih paket yang sesuai, daftar dalam 30 detik.</p>
          </div>

          {/* Error/Info Message */}
          {message && (
            <div className={`p-4 rounded-xl text-sm mb-6 text-center border ${
              message.toLowerCase().includes("sukses")
                ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"
                : "bg-red-500/10 border-red-500/20 text-red-400"
            }`}>
              {message}
            </div>
          )}

          <form action={handleSubmit} className="space-y-6">
            {/* Hidden plan field */}
            <input type="hidden" name="plan" value={selectedPlan} />

            {/* ── Step 1: Choose Plan ── */}
            <div>
              <p className="text-white/60 text-xs font-semibold uppercase tracking-wider mb-3 flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 text-[10px] font-bold">1</span>
                Pilih Paket
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {plans.map((plan) => (
                  <PlanCard
                    key={plan.id}
                    {...plan}
                    selected={selectedPlan === plan.id}
                    onSelect={() => setSelectedPlan(plan.id as "personal" | "agency")}
                  />
                ))}
              </div>
            </div>

            {/* ── Step 2: Fill Data ── */}
            <div>
              <p className="text-white/60 text-xs font-semibold uppercase tracking-wider mb-3 flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 text-[10px] font-bold">2</span>
                Data Akun
              </p>
              <div className="space-y-4">
                {/* Full Name */}
                <div>
                  <label className="block text-sm font-medium text-white/60 mb-2" htmlFor="full_name">
                    {selectedPlan === "agency" ? "Nama Agency / EO" : "Nama Lengkap"}
                  </label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                    <input
                      id="full_name"
                      name="full_name"
                      type="text"
                      required
                      className="w-full pl-10 pr-4 py-3 bg-white/[0.04] border border-white/[0.08] rounded-xl text-white placeholder:text-white/25 focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500/50 outline-none transition-all text-sm"
                      placeholder={selectedPlan === "agency" ? "Elegant Moments EO" : "Nama kamu (atau calon pengantin)"}
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-white/60 mb-2" htmlFor="email">Email</label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      className="w-full pl-10 pr-4 py-3 bg-white/[0.04] border border-white/[0.08] rounded-xl text-white placeholder:text-white/25 focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500/50 outline-none transition-all text-sm"
                      placeholder="nama@email.com"
                    />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <label className="block text-sm font-medium text-white/60 mb-2" htmlFor="password">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 z-10" />
                    <PasswordInput
                      id="password"
                      name="password"
                      className="w-full pl-10 pr-12 py-3 bg-white/[0.04] border border-white/[0.08] rounded-xl text-white placeholder:text-white/25 focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500/50 outline-none transition-all text-sm"
                    />
                  </div>
                  <p className="text-white/25 text-xs mt-1.5">Minimal 8 karakter</p>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl text-white font-semibold text-sm bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-300 hover:-translate-y-0.5"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Membuat akun...
                </span>
              ) : (
                <>
                  Daftar Sekarang
                  <ChevronRight className="w-4 h-4" />
                </>
              )}
            </button>

            {/* Terms */}
            <p className="text-center text-white/25 text-xs">
              Dengan mendaftar, kamu menyetujui{" "}
              <Link href="/terms" className="text-indigo-400 hover:text-indigo-300 transition-colors">
                Syarat & Ketentuan
              </Link>{" "}
              kami.
            </p>
          </form>

          {/* Login link */}
          <p className="mt-6 text-center text-sm text-white/40">
            Sudah punya akun?{" "}
            <Link href="/login" className="text-indigo-400 hover:text-indigo-300 font-medium transition-colors">
              Masuk ke Dashboard
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#030014] flex items-center justify-center"><div className="w-8 h-8 border-2 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin" /></div>}>
      <RegisterForm />
    </Suspense>
  );
}
