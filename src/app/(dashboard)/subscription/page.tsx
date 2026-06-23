import { createClient } from "@/utils/supabase/server";
import { CheckCircle2, Zap, Building2, Crown, ArrowRight, Sparkles } from "lucide-react";

const plans = [
  {
    id: "FREE",
    name: "Free",
    price: 0,
    currency: "IDR",
    period: "selamanya",
    description: "Untuk mencoba platform WedSaaS.",
    icon: Zap,
    color: "from-slate-500 to-slate-600",
    features: [
      "1 undangan digital",
      "Template dasar",
      "RSVP online",
      "Pesan tamu",
      "Subdomain WedSaaS",
    ],
    notIncluded: [
      "Custom domain",
      "Galeri foto unlimited",
      "Analytics lengkap",
      "Prioritas support",
    ],
  },
  {
    id: "PREMIUM",
    name: "Premium",
    price: 149000,
    currency: "IDR",
    period: "bulan",
    description: "Untuk pasangan yang ingin tampil istimewa.",
    icon: Crown,
    color: "from-indigo-500 to-purple-600",
    popular: true,
    features: [
      "5 undangan digital",
      "Semua template premium",
      "RSVP & Guest management",
      "Galeri foto unlimited",
      "Music background",
      "Analytics & statistik",
      "Custom domain",
      "Prioritas support",
    ],
    notIncluded: [
      "White label branding",
      "Manajemen multi-klien",
    ],
  },
  {
    id: "BUSINESS",
    name: "Business",
    price: 499000,
    currency: "IDR",
    period: "bulan",
    description: "Untuk wedding organizer & agency.",
    icon: Building2,
    color: "from-amber-500 to-orange-500",
    features: [
      "Unlimited undangan",
      "Semua fitur Premium",
      "White label branding",
      "Manajemen multi-klien",
      "Priority support 24/7",
      "API access",
      "Custom analytics report",
    ],
    notIncluded: [],
  },
];

export default async function SubscriptionPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const { data: subscription } = await supabase
    .from("subscriptions")
    .select("*")
    .eq("user_id", user?.id ?? "")
    .eq("status", "ACTIVE")
    .single();

  const activePlan = subscription?.plan || "FREE";

  const formatPrice = (price: number) => {
    if (price === 0) return "Gratis";
    return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(price);
  };

  return (
    <div className="space-y-8 max-w-5xl">

      {/* ── Header ─────────────────────────────────────────────────────────── */}
      <div>
        <h1 className="text-3xl font-bold text-white tracking-tight">Subscription</h1>
        <p className="text-white/40 mt-1 text-sm">Kelola paket langganan WedSaaS Anda.</p>
      </div>

      {/* ── Current Plan Banner ───────────────────────────────────────────────── */}
      <div className="rounded-2xl p-5 flex items-center justify-between"
           style={{ background: "linear-gradient(135deg, rgba(99,102,241,0.15), rgba(168,85,247,0.1))", border: "1px solid rgba(99,102,241,0.2)" }}>
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <div>
            <p className="text-white font-semibold">Plan Aktif: <span className="text-indigo-300">{activePlan}</span></p>
            <p className="text-white/40 text-sm">
              {subscription?.expires_at
                ? `Aktif hingga ${new Date(subscription.expires_at).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}`
                : "Aktif tanpa batas"}
            </p>
          </div>
        </div>
        {activePlan !== "BUSINESS" && (
          <div className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-indigo-300 text-sm border border-indigo-500/30 hover:bg-indigo-500/10 transition-all cursor-pointer">
            Upgrade <ArrowRight className="w-3.5 h-3.5" />
          </div>
        )}
      </div>

      {/* ── Plan Cards ───────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((plan) => {
          const Icon = plan.icon;
          const isActive = activePlan === plan.id;

          return (
            <div
              key={plan.id}
              className={`relative glass-card rounded-2xl overflow-hidden transition-all duration-300 hover:border-white/20 ${
                plan.popular ? "border-indigo-500/40 shadow-indigo-500/10 shadow-lg" : ""
              } ${isActive ? "border-emerald-500/40" : ""}`}
            >
              {/* Popular badge */}
              {plan.popular && !isActive && (
                <div className="absolute top-4 right-4">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                    <Sparkles className="w-2.5 h-2.5" /> Popular
                  </span>
                </div>
              )}

              {/* Active badge */}
              {isActive && (
                <div className="absolute top-4 right-4">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    <CheckCircle2 className="w-2.5 h-2.5" /> Aktif
                  </span>
                </div>
              )}

              <div className="p-6 space-y-5">
                {/* Plan Icon & Name */}
                <div>
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${plan.color} flex items-center justify-center shadow-lg mb-3`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-white font-bold text-lg">{plan.name}</h3>
                  <p className="text-white/40 text-xs mt-0.5">{plan.description}</p>
                </div>

                {/* Price */}
                <div>
                  <span className="text-3xl font-bold text-white">{formatPrice(plan.price)}</span>
                  {plan.price > 0 && <span className="text-white/40 text-sm ml-1">/{plan.period}</span>}
                </div>

                {/* Features */}
                <ul className="space-y-2">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-white/70">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                      {f}
                    </li>
                  ))}
                  {plan.notIncluded.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-white/25 line-through">
                      <CheckCircle2 className="w-4 h-4 text-white/15 flex-shrink-0 mt-0.5" />
                      {f}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <button
                  disabled={isActive}
                  className={`w-full py-3 rounded-xl text-sm font-semibold transition-all ${
                    isActive
                      ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 cursor-default"
                      : plan.popular
                      ? "bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white shadow-lg shadow-indigo-500/25 hover:-translate-y-0.5"
                      : "bg-white/[0.06] hover:bg-white/[0.1] text-white hover:-translate-y-0.5"
                  }`}
                >
                  {isActive ? "Plan Aktif Saat Ini" : `Upgrade ke ${plan.name}`}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* ── FAQ ───────────────────────────────────────────────────────────────── */}
      <div className="glass-card rounded-2xl p-6">
        <h3 className="text-white font-semibold mb-4">Pertanyaan Umum</h3>
        <div className="space-y-4">
          {[
            { q: "Apakah saya bisa downgrade plan?", a: "Ya, Anda bisa downgrade kapan saja. Perubahan berlaku di akhir periode billing saat ini." },
            { q: "Bagaimana cara pembayaran?", a: "Kami menerima transfer bank, kartu kredit/debit, dan e-wallet (GoPay, OVO, Dana)." },
            { q: "Apakah ada jaminan uang kembali?", a: "Ya, kami memberikan garansi 7 hari uang kembali jika Anda tidak puas dengan layanan kami." },
          ].map((item) => (
            <div key={item.q} className="border-b border-white/[0.04] pb-4 last:border-0 last:pb-0">
              <p className="text-white text-sm font-medium mb-1">{item.q}</p>
              <p className="text-white/40 text-sm leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
