"use client";

import { useState, useEffect, useRef, useTransition } from "react";
import {
  Heart, Calendar, Clock, MapPin, Gift, Copy, Check,
  MessageSquare, Send, Music, Volume2, VolumeX, Users, Navigation
} from "lucide-react";
import { submitRSVP, submitGuestMessage } from "./actions";

// ── Types ─────────────────────────────────────────────────────────────────────
type Invitation = {
  id: string; title: string; slug: string; theme: string; status: string;
};
type Couple = {
  groom_name?: string | null; bride_name?: string | null;
  groom_parents?: string | null; bride_parents?: string | null;
  love_story?: string | null;
};
type Event = {
  akad_date?: string | null; akad_time?: string | null; akad_venue?: string | null;
  reception_date?: string | null; reception_time?: string | null;
  reception_venue?: string | null; maps_link?: string | null;
};
type GiftAccount = {
  id: string; bank_name: string; account_number: string; account_holder: string;
};
type GuestMessage = {
  id: string; name: string; message: string; created_at: string;
};
type RSVP = {
  id: string; name: string; status: string; message?: string | null; created_at: string;
};

type Props = {
  invitation: Invitation;
  couple: Couple | null;
  event: Event | null;
  giftAccounts: GiftAccount[];
  initialMessages: GuestMessage[];
  guestName: string;
};

// ── Themes Configurations ────────────────────────────────────────────────────
const THEME_STYLES: Record<string, {
  bg: string;
  cardBg: string;
  accent: string;
  textPrimary: string;
  textSecondary: string;
  border: string;
  fontHeading: string;
  fontBody: string;
  buttonBg: string;
  buttonText: string;
  decor?: React.ReactNode;
}> = {
  "Classic Elegant": {
    bg: "bg-[#fcf8f2] text-slate-800",
    cardBg: "bg-white/80 border-amber-200/60 shadow-amber-100/50",
    accent: "text-rose-700 bg-rose-50 border-rose-100",
    textPrimary: "text-rose-900",
    textSecondary: "text-slate-600",
    border: "border-amber-200/50",
    fontHeading: "font-playfair",
    fontBody: "font-montserrat",
    buttonBg: "bg-rose-800 hover:bg-rose-900",
    buttonText: "text-white",
    decor: (
      <div className="absolute top-0 inset-x-0 h-4 bg-gradient-to-r from-amber-200 via-rose-300 to-amber-200 opacity-80" />
    )
  },
  "Modern Minimalist": {
    bg: "bg-slate-950 text-slate-100",
    cardBg: "bg-slate-900/60 border-slate-800 shadow-black/50 backdrop-blur-md",
    accent: "text-indigo-400 bg-indigo-500/10 border-indigo-500/20",
    textPrimary: "text-white",
    textSecondary: "text-slate-400",
    border: "border-slate-800",
    fontHeading: "font-cinzel",
    fontBody: "font-sans",
    buttonBg: "bg-indigo-600 hover:bg-indigo-500",
    buttonText: "text-white",
    decor: null
  },
  "Garden Floral": {
    bg: "bg-[#f4f7f4] text-emerald-950",
    cardBg: "bg-white/90 border-emerald-100/80 shadow-emerald-100/30",
    accent: "text-emerald-700 bg-emerald-50 border-emerald-100",
    textPrimary: "text-emerald-900",
    textSecondary: "text-emerald-800/70",
    border: "border-emerald-100",
    fontHeading: "font-playfair",
    fontBody: "font-montserrat",
    buttonBg: "bg-emerald-800 hover:bg-emerald-950",
    buttonText: "text-white",
    decor: (
      <div className="absolute -top-4 -left-4 w-24 h-24 bg-emerald-200/20 rounded-full blur-xl pointer-events-none" />
    )
  },
  "Royal Gold": {
    bg: "bg-[#0b1224] text-amber-50",
    cardBg: "bg-[#111b35]/80 border-amber-500/30 shadow-yellow-950/20 backdrop-blur-md",
    accent: "text-amber-400 bg-amber-500/10 border-amber-500/20",
    textPrimary: "text-amber-400",
    textSecondary: "text-slate-300",
    border: "border-amber-500/20",
    fontHeading: "font-cinzel",
    fontBody: "font-montserrat",
    buttonBg: "bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500",
    buttonText: "text-slate-950 font-bold",
    decor: (
      <div className="absolute top-2 right-2 w-4 h-4 border border-amber-500/30 rotate-45 rounded-sm pointer-events-none" />
    )
  },
  "Bohemian Sunset": {
    bg: "bg-[#faf5f0] text-[#5c3d2e]",
    cardBg: "bg-white/80 border-[#ebdacf] shadow-orange-100/50",
    accent: "text-[#c87d55] bg-[#faf0eb] border-[#ebdacf]",
    textPrimary: "text-[#8c4f2b]",
    textSecondary: "text-[#7d6558]",
    border: "border-[#ebdacf]",
    fontHeading: "font-playfair",
    fontBody: "font-montserrat",
    buttonBg: "bg-[#c87d55] hover:bg-[#b56942]",
    buttonText: "text-white",
    decor: (
      <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-[#c87d55]/10 rounded-full blur-2xl pointer-events-none" />
    )
  }
};

export default function InvitationClient({
  invitation, couple, event, giftAccounts, initialMessages, guestName
}: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [messages, setMessages] = useState<GuestMessage[]>(initialMessages);
  const [isPendingRsvp, startRsvp] = useTransition();
  const [isPendingMsg, startMsg] = useTransition();
  const [rsvpStatus, setRsvpStatus] = useState<"attending" | "not_attending">("attending");

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const formRsvpRef = useRef<HTMLFormElement | null>(null);
  const formMsgRef = useRef<HTMLFormElement | null>(null);

  // Get active theme style
  const style = THEME_STYLES[invitation.theme] || THEME_STYLES["Classic Elegant"];

  // Background music initialization
  useEffect(() => {
    // Beautiful romantic wedding piano loop
    audioRef.current = new Audio("https://assets.mixkit.co/music/preview/mixkit-wedding-processional-piano-instrumental-383.mp3");
    audioRef.current.loop = true;
    audioRef.current.volume = 0.5;

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  // Countdown calculations
  useEffect(() => {
    const targetDateStr = event?.akad_date || event?.reception_date;
    if (!targetDateStr) return;

    const calculateTime = () => {
      const difference = +new Date(targetDateStr) - +new Date();
      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      setTimeLeft({
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      });
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, [event?.akad_date, event?.reception_date]);

  const handleOpenInvitation = () => {
    setIsOpen(true);
    setIsPlaying(true);
    if (audioRef.current) {
      audioRef.current.play().catch(e => console.log("Audio autoplay restriction: ", e));
    }
  };

  const togglePlayMusic = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().catch(e => console.log(e));
      setIsPlaying(true);
    }
  };

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  const handleRsvpSubmit = (formData: FormData) => {
    startRsvp(async () => {
      const res = await submitRSVP(invitation.id, invitation.slug, formData);
      if (res.success) {
        if (formRsvpRef.current) formRsvpRef.current.reset();
        alert("Terima kasih! Konfirmasi kehadiran Anda berhasil disimpan.");
      } else if (res.error) {
        alert("Gagal: " + res.error);
      }
    });
  };

  const handleMsgSubmit = (formData: FormData) => {
    startMsg(async () => {
      const res = await submitGuestMessage(invitation.id, invitation.slug, formData);
      if (res.success) {
        const name = formData.get("name") as string;
        const msg = formData.get("message") as string;
        const newMsg: GuestMessage = {
          id: Math.random().toString(),
          name,
          message: msg,
          created_at: new Date().toISOString()
        };
        setMessages([newMsg, ...messages]);
        if (formMsgRef.current) formMsgRef.current.reset();
      } else if (res.error) {
        alert("Gagal mengirim pesan: " + res.error);
      }
    });
  };

  const displayTitle = (couple?.groom_name && couple?.bride_name)
    ? `${couple.groom_name} & ${couple.bride_name}`
    : invitation.title;
  
  const displayGroom = couple?.groom_name || "Mempelai Pria";
  const displayBride = couple?.bride_name || "Mempelai Wanita";

  return (
    <div className={`min-h-screen ${style.bg} transition-colors duration-500 flex justify-center selection:bg-rose-200/50 relative overflow-hidden`}>
      
      {/* ── Audio Floating Button ────────────────────────────────────────── */}
      {isOpen && (
        <button
          onClick={togglePlayMusic}
          className="fixed bottom-6 right-6 z-50 p-3 rounded-full shadow-lg bg-white/95 text-slate-800 border border-slate-200 hover:scale-105 active:scale-95 transition-all flex items-center justify-center cursor-pointer"
        >
          {isPlaying ? (
            <div className="relative">
              <Volume2 className="w-5 h-5 animate-pulse text-indigo-600" />
              <Music className="w-3.5 h-3.5 absolute -top-1 -right-1 text-rose-500 animate-bounce" />
            </div>
          ) : (
            <VolumeX className="w-5 h-5 text-slate-400" />
          )}
        </button>
      )}

      {/* ── Desktop Split Banner ────────────────────────────────────────── */}
      <div className="hidden lg:flex lg:w-1/2 min-h-screen bg-[url('https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200&auto=format&fit=crop')] bg-cover bg-center items-center justify-center p-12 text-white relative">
        <div className="absolute inset-0 bg-black/50 backdrop-blur-xs" />
        <div className="relative z-10 max-w-lg text-center space-y-6">
          <p className="text-sm font-semibold tracking-widest uppercase text-amber-200 font-montserrat">The Wedding Celebration Of</p>
          <h1 className="text-6xl font-bold font-greatvibes tracking-wide leading-tight text-white drop-shadow">
            {displayTitle}
          </h1>
          <div className="w-16 h-0.5 bg-amber-400/80 mx-auto rounded-full" />
          <p className="text-lg font-light tracking-wide text-slate-200 max-w-sm mx-auto font-montserrat">
            Kami mengundang Anda untuk merayakan momen bahagia pernikahan kami secara digital.
          </p>
          <div className="pt-8">
            <span className="text-xs text-white/50 border border-white/20 px-3 py-1.5 rounded-full backdrop-blur-xs">
              Powered by WedSaaS
            </span>
          </div>
        </div>
      </div>

      {/* ── Main Mobile / Right Side Container ────────────────────────── */}
      <div className="w-full lg:w-1/2 max-w-md bg-transparent min-h-screen relative shadow-2xl flex flex-col justify-between z-10">
        
        {/* ── INTRO / COVER COVER ────────────────────────────────────────── */}
        {!isOpen && (
          <div className="fixed inset-0 lg:absolute w-full max-w-md mx-auto z-40 bg-slate-950 text-white flex flex-col justify-between items-center text-center p-8 bg-[url('https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=1000&auto=format&fit=crop')] bg-cover bg-center">
            <div className="absolute inset-0 bg-black/65 backdrop-blur-xs" />
            
            <div className="relative z-10 mt-12 space-y-4">
              <span className="text-xs tracking-widest uppercase font-montserrat text-amber-300">Walimatul Ursy</span>
              <h2 className="text-6xl font-normal font-greatvibes mt-4 text-white drop-shadow-md">
                {displayTitle}
              </h2>
            </div>

            <div className="relative z-10 w-full max-w-xs space-y-6">
              <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/25 shadow-xl">
                <p className="text-xs text-white/60 mb-2 font-montserrat">Kpd Yth. Bapak/Ibu/Saudara/i</p>
                <p className="text-xl font-semibold font-playfair tracking-wide text-white">{guestName}</p>
                <p className="text-[10px] text-amber-200/80 mt-1 italic font-montserrat">*Mohon maaf bila ada kesalahan penulisan nama</p>
              </div>

              <button
                onClick={handleOpenInvitation}
                className="w-full bg-white text-slate-900 hover:bg-amber-100 hover:scale-103 py-3.5 rounded-xl font-semibold shadow-2xl transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <Heart className="w-4 h-4 text-rose-500 fill-rose-500 animate-pulse" />
                Buka Undangan
              </button>
            </div>

            <p className="relative z-10 text-[10px] text-white/40 mb-4 font-montserrat">
              WedSaaS © 2026. Made with Love.
            </p>
          </div>
        )}

        {/* ── ACTIVE INVITATION VIEW ────────────────────────────────────── */}
        {isOpen && (
          <div className="relative w-full flex-grow flex flex-col pb-24 overflow-y-auto">
            {style.decor}

            {/* 1. Header Hero */}
            <section className="relative h-[80vh] flex flex-col justify-between items-center text-center p-6 bg-[url('https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1000&auto=format&fit=crop')] bg-cover bg-center rounded-b-[2.5rem] shadow-xl">
              <div className="absolute inset-0 bg-black/45 rounded-b-[2.5rem]" />
              
              <div className="relative z-10 mt-8 space-y-2 text-white">
                <p className="text-[10px] tracking-widest uppercase font-montserrat text-amber-300">The Wedding Of</p>
                <h2 className="text-5xl font-normal font-greatvibes text-white">
                  {displayTitle}
                </h2>
              </div>

              <div className="relative z-10 w-full mb-12">
                {/* Countdown Box */}
                <div className="bg-black/30 backdrop-blur-md border border-white/20 p-5 rounded-2xl max-w-sm mx-auto shadow-2xl">
                  <p className="text-xs text-white/80 font-medium mb-3 tracking-wide">Hari Yang Dinantikan</p>
                  <div className="grid grid-cols-4 gap-2">
                    <div className="text-center">
                      <span className="block text-2xl font-bold text-white font-playfair">{timeLeft.days}</span>
                      <span className="text-[9px] text-white/60 uppercase">Hari</span>
                    </div>
                    <div className="text-center border-l border-white/10">
                      <span className="block text-2xl font-bold text-white font-playfair">{timeLeft.hours}</span>
                      <span className="text-[9px] text-white/60 uppercase">Jam</span>
                    </div>
                    <div className="text-center border-l border-white/10">
                      <span className="block text-2xl font-bold text-white font-playfair">{timeLeft.minutes}</span>
                      <span className="text-[9px] text-white/60 uppercase">Menit</span>
                    </div>
                    <div className="text-center border-l border-white/10">
                      <span className="block text-2xl font-bold text-white font-playfair">{timeLeft.seconds}</span>
                      <span className="text-[9px] text-white/60 uppercase">Detik</span>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* 2. Mempelai Section */}
            <section className="py-16 px-6 text-center space-y-12">
              <div className="space-y-3">
                <Heart className="w-6 h-6 text-rose-500 fill-rose-100 mx-auto animate-pulse" />
                <h3 className={`text-3xl ${style.fontHeading} ${style.textPrimary}`}>Mempelai</h3>
                {couple?.love_story && (
                  <p className={`text-xs italic ${style.textSecondary} max-w-xs mx-auto leading-relaxed`}>
                    "{couple.love_story}"
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-12 pt-6">
                {/* Groom Card */}
                <div className={`p-6 rounded-3xl border ${style.cardBg} transition-all duration-300 hover:scale-[1.02]`}>
                  <div className="w-24 h-24 mx-auto rounded-full bg-slate-300 border-2 border-white/60 shadow-lg mb-4 overflow-hidden bg-[url('https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop')] bg-cover bg-center">
                  </div>
                  <h4 className={`text-2xl font-semibold font-greatvibes ${style.textPrimary}`}>
                    {displayGroom}
                  </h4>
                  <p className={`text-xs ${style.textSecondary} mt-2 font-semibold`}>
                    Putra dari pasangan:
                  </p>
                  <p className={`text-xs ${style.textSecondary} italic mt-1`}>
                    {couple?.groom_parents || "Bpk. & Ibu Mempelai Pria"}
                  </p>
                </div>

                <div className={`text-3xl font-greatvibes ${style.textPrimary} py-2`}>dan</div>

                {/* Bride Card */}
                <div className={`p-6 rounded-3xl border ${style.cardBg} transition-all duration-300 hover:scale-[1.02]`}>
                  <div className="w-24 h-24 mx-auto rounded-full bg-slate-300 border-2 border-white/60 shadow-lg mb-4 overflow-hidden bg-[url('https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop')] bg-cover bg-center">
                  </div>
                  <h4 className={`text-2xl font-semibold font-greatvibes ${style.textPrimary}`}>
                    {displayBride}
                  </h4>
                  <p className={`text-xs ${style.textSecondary} mt-2 font-semibold`}>
                    Putri dari pasangan:
                  </p>
                  <p className={`text-xs ${style.textSecondary} italic mt-1`}>
                    {couple?.bride_parents || "Bpk. & Ibu Mempelai Wanita"}
                  </p>
                </div>
              </div>
            </section>

            {/* 3. Event Details */}
            <section className="py-12 px-6 space-y-8 bg-black/5">
              <h3 className={`text-3xl text-center ${style.fontHeading} ${style.textPrimary}`}>Acara Spesial</h3>

              <div className="space-y-6">
                {/* Akad Nikah */}
                <div className={`p-6 rounded-2xl border ${style.cardBg} space-y-4`}>
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-500">
                      <Heart className="w-5 h-5 text-rose-500" />
                    </div>
                    <div>
                      <h4 className={`text-lg font-semibold ${style.textPrimary}`}>Akad Nikah</h4>
                      <p className="text-[10px] text-slate-500 uppercase tracking-widest">Holy Matrimony</p>
                    </div>
                  </div>
                  <hr className={`border-t ${style.border}`} />
                  <div className={`space-y-2 text-sm ${style.textSecondary}`}>
                    <div className="flex items-start gap-2.5">
                      <Calendar className="w-4 h-4 mt-0.5 text-rose-500 flex-shrink-0" />
                      <span>{event?.akad_date ? new Date(event.akad_date).toLocaleDateString("id-ID", { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }) : "Segera diumumkan"}</span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <Clock className="w-4 h-4 mt-0.5 text-rose-500 flex-shrink-0" />
                      <span>Pukul {event?.akad_time || "10.00"} WIB s/d Selesai</span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <MapPin className="w-4 h-4 mt-0.5 text-rose-500 flex-shrink-0" />
                      <span>{event?.akad_venue || "Lokasi Akad Nikah"}</span>
                    </div>
                  </div>
                </div>

                {/* Resepsi */}
                <div className={`p-6 rounded-2xl border ${style.cardBg} space-y-4`}>
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-500">
                      <Users className="w-5 h-5 text-indigo-500" />
                    </div>
                    <div>
                      <h4 className={`text-lg font-semibold ${style.textPrimary}`}>Resepsi</h4>
                      <p className="text-[10px] text-slate-500 uppercase tracking-widest">Wedding Reception</p>
                    </div>
                  </div>
                  <hr className={`border-t ${style.border}`} />
                  <div className={`space-y-2 text-sm ${style.textSecondary}`}>
                    <div className="flex items-start gap-2.5">
                      <Calendar className="w-4 h-4 mt-0.5 text-rose-500 flex-shrink-0" />
                      <span>{event?.reception_date ? new Date(event.reception_date).toLocaleDateString("id-ID", { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }) : "Segera diumumkan"}</span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <Clock className="w-4 h-4 mt-0.5 text-rose-500 flex-shrink-0" />
                      <span>Pukul {event?.reception_time || "11.00"} WIB s/d Selesai</span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <MapPin className="w-4 h-4 mt-0.5 text-rose-500 flex-shrink-0" />
                      <span>{event?.reception_venue || "Lokasi Resepsi"}</span>
                    </div>
                  </div>
                </div>

                {/* Google Maps Button */}
                {event?.maps_link && (
                  <a
                    href={event.maps_link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full py-3.5 rounded-xl text-center text-sm font-semibold shadow-md flex items-center justify-center gap-2 transition-all cursor-pointer ${style.buttonBg} ${style.buttonText}`}
                  >
                    <Navigation className="w-4 h-4" />
                    Buka Petunjuk Lokasi (Google Maps)
                  </a>
                )}
              </div>
            </section>

            {/* 4. Digital Gift / Amplop */}
            {giftAccounts.length > 0 && (
              <section className="py-12 px-6 text-center space-y-6">
                <h3 className={`text-3xl ${style.fontHeading} ${style.textPrimary}`}>Kado Digital</h3>
                <p className={`text-xs ${style.textSecondary} max-w-xs mx-auto leading-relaxed`}>
                  Doa restu Anda adalah karunia terindah bagi kami. Namun jika Anda ingin memberikan hadiah, kami menyediakan metode transfer digital:
                </p>

                <div className="space-y-4">
                  {giftAccounts.map((acc) => (
                    <div key={acc.id} className={`p-5 rounded-2xl border ${style.cardBg} text-left relative overflow-hidden flex flex-col justify-between`}>
                      <div>
                        <span className="text-[10px] font-bold text-rose-500/80 tracking-widest uppercase">{acc.bank_name}</span>
                        <p className={`text-lg font-bold mt-1.5 font-mono ${style.textPrimary}`}>{acc.account_number}</p>
                        <p className={`text-xs ${style.textSecondary} mt-0.5`}>a.n {acc.account_holder}</p>
                      </div>

                      <button
                        onClick={() => handleCopy(acc.account_number, acc.id)}
                        className={`mt-4 w-full py-2.5 rounded-lg border text-xs font-semibold flex items-center justify-center gap-2 hover:bg-slate-500/5 transition-all cursor-pointer ${style.border}`}
                      >
                        {copiedId === acc.id ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-500" />
                            <span>Tersalin!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5 text-slate-400" />
                            <span>Salin Rekening</span>
                          </>
                        )}
                      </button>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* 5. RSVP Section */}
            <section className="py-12 px-6 space-y-6">
              <h3 className={`text-3xl text-center ${style.fontHeading} ${style.textPrimary}`}>Konfirmasi Kehadiran</h3>
              
              <div className={`p-6 rounded-3xl border ${style.cardBg} shadow-xl`}>
                <form ref={formRsvpRef} action={handleRsvpSubmit} className="space-y-4">
                  <div>
                    <label className={`block text-xs font-semibold mb-1.5 ${style.textSecondary}`}>Nama Lengkap</label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="Masukkan nama Anda"
                      className="w-full bg-slate-500/5 border border-slate-300/30 text-sm rounded-xl px-3 py-2.5 text-slate-800 dark:text-white focus:outline-none focus:border-indigo-500"
                    />
                  </div>

                  <div>
                    <label className={`block text-xs font-semibold mb-1.5 ${style.textSecondary}`}>No. WhatsApp</label>
                    <input
                      type="text"
                      name="whatsapp"
                      placeholder="Contoh: 08123456789"
                      className="w-full bg-slate-500/5 border border-slate-300/30 text-sm rounded-xl px-3 py-2.5 text-slate-800 dark:text-white focus:outline-none focus:border-indigo-500"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className={`block text-xs font-semibold mb-1.5 ${style.textSecondary}`}>Kehadiran</label>
                      <select
                        name="status"
                        value={rsvpStatus}
                        onChange={(e) => setRsvpStatus(e.target.value as "attending" | "not_attending")}
                        className="w-full bg-slate-500/5 border border-slate-300/30 text-sm rounded-xl px-3 py-2.5 text-slate-800 dark:text-white focus:outline-none focus:border-indigo-500"
                      >
                        <option value="attending">Hadir</option>
                        <option value="not_attending">Absen / Berhalangan</option>
                      </select>
                    </div>

                    <div>
                      <label className={`block text-xs font-semibold mb-1.5 ${style.textSecondary}`}>Jumlah Tamu</label>
                      <select
                        name="guest_count"
                        disabled={rsvpStatus === "not_attending"}
                        className="w-full bg-slate-500/5 border border-slate-300/30 text-sm rounded-xl px-3 py-2.5 text-slate-800 dark:text-white focus:outline-none focus:border-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <option value="1">1 Orang</option>
                        <option value="2">2 Orang</option>
                        <option value="3">3 Orang</option>
                        <option value="4">4 Orang</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className={`block text-xs font-semibold mb-1.5 ${style.textSecondary}`}>Ucapan / Doa Restu (opsional)</label>
                    <textarea
                      name="message"
                      rows={3}
                      placeholder="Tulis ucapan selamat..."
                      className="w-full bg-slate-500/5 border border-slate-300/30 text-sm rounded-xl px-3 py-2.5 text-slate-800 dark:text-white focus:outline-none focus:border-indigo-500 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isPendingRsvp}
                    className={`w-full py-3 rounded-xl text-sm font-semibold shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer ${style.buttonBg} ${style.buttonText} disabled:opacity-50`}
                  >
                    {isPendingRsvp ? "Mengirim..." : "Kirim Konfirmasi"}
                  </button>
                </form>
              </div>
            </section>

            {/* 6. Guest Wishes / Guestbook Board */}
            <section className="py-12 px-6 space-y-6">
              <h3 className={`text-3xl text-center ${style.fontHeading} ${style.textPrimary}`}>Doa & Harapan</h3>
              
              {/* Form */}
              <div className={`p-6 rounded-3xl border ${style.cardBg}`}>
                <form ref={formMsgRef} action={handleMsgSubmit} className="space-y-4">
                  <div>
                    <label className={`block text-xs font-semibold mb-1.5 ${style.textSecondary}`}>Nama Tamu</label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="Nama Anda"
                      className="w-full bg-slate-500/5 border border-slate-300/30 text-sm rounded-xl px-3 py-2.5 text-slate-800 dark:text-white focus:outline-none focus:border-indigo-500"
                    />
                  </div>

                  <div>
                    <label className={`block text-xs font-semibold mb-1.5 ${style.textSecondary}`}>Doa / Pesan Cinta</label>
                    <textarea
                      name="message"
                      required
                      rows={3}
                      placeholder={`Selamat berbahagia ${displayTitle}...`}
                      className="w-full bg-slate-500/5 border border-slate-300/30 text-sm rounded-xl px-3 py-2.5 text-slate-800 dark:text-white focus:outline-none focus:border-indigo-500 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isPendingMsg}
                    className={`w-full py-3 rounded-xl text-sm font-semibold shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer ${style.buttonBg} ${style.buttonText} disabled:opacity-50`}
                  >
                    <Send className="w-4 h-4" />
                    {isPendingMsg ? "Mengirim..." : "Kirim Ucapan"}
                  </button>
                </form>
              </div>

              {/* Feed */}
              <div className="space-y-4 max-h-[30rem] overflow-y-auto pr-1">
                {messages.length === 0 ? (
                  <p className={`text-center text-xs italic ${style.textSecondary} py-8`}>
                    Belum ada ucapan. Jadilah yang pertama memberikan selamat!
                  </p>
                ) : (
                  messages.map((m) => (
                    <div key={m.id} className={`p-4 rounded-2xl border ${style.cardBg} space-y-2`}>
                      <div className="flex items-center justify-between">
                        <span className={`text-sm font-bold ${style.textPrimary}`}>{m.name}</span>
                        <span className="text-[9px] text-slate-500 flex items-center gap-1">
                          <MessageSquare className="w-2.5 h-2.5 text-indigo-500" />
                          {new Date(m.created_at).toLocaleDateString("id-ID", { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                      <p className={`text-xs ${style.textSecondary} leading-relaxed`}>
                        {m.message}
                      </p>
                    </div>
                  ))
                )}
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
