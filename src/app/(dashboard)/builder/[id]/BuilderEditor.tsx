"use client";

import { useRef, useState, useTransition } from "react";
import {
  Heart, MapPin, Gift, Save, Globe, EyeOff,
  ChevronDown, ChevronUp, Loader2, CheckCircle2, Trash2, Image as ImageIcon
} from "lucide-react";
import {
  updateBasicInfo, updateCoupleInfo, updateEventDetails,
  addGiftAccount, deleteGiftAccount, publishInvitation, unpublishInvitation,
  addGalleryImage, deleteGalleryImage
} from "../actions";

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
type GalleryImage = {
  id: string; image_url: string; display_order?: number;
};

type Props = {
  invitation: Invitation;
  couple: Couple | null;
  event: Event | null;
  giftAccounts: GiftAccount[];
  gallery: GalleryImage[];
  onSaved?: () => void;
};

// ── Section Wrapper ───────────────────────────────────────────────────────────
function Section({
  title, icon: Icon, children, defaultOpen = true,
}: {
  title: string; icon: React.ElementType; children: React.ReactNode; defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border border-white/[0.08] rounded-xl overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-4 hover:bg-white/[0.03] transition-colors"
      >
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-indigo-500/20 flex items-center justify-center">
            <Icon className="w-3.5 h-3.5 text-indigo-400" />
          </div>
          <span className="text-white font-semibold text-sm">{title}</span>
        </div>
        {open ? <ChevronUp className="w-4 h-4 text-white/30" /> : <ChevronDown className="w-4 h-4 text-white/30" />}
      </button>
      {open && <div className="px-4 pb-4 space-y-3 border-t border-white/[0.06]">{children}</div>}
    </div>
  );
}

// ── Form Input ────────────────────────────────────────────────────────────────
function Field({
  label, name, type = "text", placeholder = "", defaultValue = "", required = false, textarea = false,
}: {
  label: string; name: string; type?: string; placeholder?: string;
  defaultValue?: string; required?: boolean; textarea?: boolean;
}) {
  const base =
    "w-full bg-white/[0.04] border border-white/[0.1] text-white text-sm rounded-lg px-3 py-2.5 placeholder-white/20 focus:outline-none focus:border-indigo-500/60 focus:bg-white/[0.06] transition-all resize-none";
  
  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const form = e.target.form;
    if (form && form.checkValidity()) {
      form.requestSubmit();
    }
  };

  return (
    <div>
      <label className="block text-white/50 text-xs mb-1.5 font-medium">{label}</label>
      {textarea ? (
        <textarea name={name} rows={3} placeholder={placeholder} defaultValue={defaultValue} onBlur={handleBlur} className={base} />
      ) : (
        <input type={type} name={name} placeholder={placeholder} defaultValue={defaultValue} required={required} onBlur={handleBlur} className={base} />
      )}
    </div>
  );
}

// ── Submit Button ─────────────────────────────────────────────────────────────
function SaveButton({ pending }: { pending: boolean }) {
  return (
    <button
      type="submit"
      disabled={pending}
      className="flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed w-full justify-center mt-4"
    >
      {pending ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
      {pending ? "Menyimpan..." : "Simpan Bagian Ini"}
    </button>
  );
}

// ── Toast ─────────────────────────────────────────────────────────────────────
function Toast({ message }: { message: string }) {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-3 rounded-xl bg-emerald-500/90 text-white text-sm font-medium shadow-xl backdrop-blur animate-fade-in">
      <CheckCircle2 className="w-4 h-4" />
      {message}
    </div>
  );
}

// ── THEMES ────────────────────────────────────────────────────────────────────
const THEMES = [
  { value: "Classic Elegant", label: "Classic Elegant", preview: "from-rose-900 to-amber-900" },
  { value: "Modern Minimalist", label: "Modern Minimalist", preview: "from-slate-900 to-zinc-900" },
  { value: "Garden Floral", label: "Garden Floral", preview: "from-green-900 to-emerald-900" },
  { value: "Royal Gold", label: "Royal Gold", preview: "from-yellow-900 to-amber-800" },
  { value: "Bohemian Sunset", label: "Bohemian Sunset", preview: "from-orange-900 to-rose-900" },
];

// ── MAIN COMPONENT ────────────────────────────────────────────────────────────
export default function BuilderEditor({ invitation, couple, event, giftAccounts, gallery, onSaved }: Props) {
  const [toast, setToast] = useState("");
  const [isPending, startTransition] = useTransition();
  const [isPublishing, startPublish] = useTransition();

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3000);
  };

  const handleAction = (action: (fd: FormData) => Promise<any>, msg: string) =>
    (formData: FormData) => {
      startTransition(async () => {
        const res = await action(formData);
        if (res?.error) {
          alert(`Gagal: ${res.error}`);
        } else {
          showToast(msg);
          onSaved?.();
        }
      });
    };

  const handlePublish = () => {
    startPublish(async () => {
      if (invitation.status === "PUBLISHED") {
        await unpublishInvitation(invitation.id);
        showToast("Undangan kembali ke Draft.");
      } else {
        await publishInvitation(invitation.id);
        showToast("🎉 Undangan berhasil dipublish!");
      }
    });
  };

  const handleDeleteGift = (giftId: string) => {
    startTransition(async () => {
      await deleteGiftAccount(giftId, invitation.id);
      showToast("Rekening dihapus.");
    });
  };

  const handleDeleteImage = (imageId: string) => {
    startTransition(async () => {
      await deleteGalleryImage(imageId, invitation.id);
      showToast("Gambar dihapus dari galeri.");
    });
  };

  const isPublished = invitation.status === "PUBLISHED";

  return (
    <div className="space-y-4">
      {toast && <Toast message={toast} />}

      {/* ── Publish Status Bar ──────────────────────────────────────────────── */}
      <div
        className={`flex items-center justify-between p-4 rounded-xl border ${
          isPublished
            ? "bg-emerald-500/10 border-emerald-500/20"
            : "bg-amber-500/10 border-amber-500/20"
        }`}
      >
        <div className="flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full animate-pulse ${isPublished ? "bg-emerald-400" : "bg-amber-400"}`} />
          <span className={`text-sm font-semibold ${isPublished ? "text-emerald-300" : "text-amber-300"}`}>
            {isPublished ? "Published" : "Draft"}
          </span>
          {isPublished && (
            <a
              href={`/invite/${invitation.slug}`}
              target="_blank"
              className="text-xs text-emerald-400/70 hover:text-emerald-300 underline ml-1"
            >
              /{invitation.slug}
            </a>
          )}
        </div>
        <button
          onClick={handlePublish}
          disabled={isPublishing}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
            isPublished
              ? "bg-white/10 text-white/60 hover:bg-white/15"
              : "bg-emerald-500 text-white hover:bg-emerald-400"
          }`}
        >
          {isPublishing ? (
            <Loader2 className="w-3 h-3 animate-spin" />
          ) : isPublished ? (
            <EyeOff className="w-3 h-3" />
          ) : (
            <Globe className="w-3 h-3" />
          )}
          {isPublished ? "Unpublish" : "Publish Sekarang"}
        </button>
      </div>

      {/* ── Section 1: Basic Info ───────────────────────────────────────────── */}
      <Section title="Info Dasar & Tema" icon={Heart} defaultOpen>
        <form action={handleAction(updateBasicInfo, "Info dasar tersimpan!")} className="pt-3 space-y-3">
          <input type="hidden" name="id" value={invitation.id} />
          <Field label="Judul Undangan" name="title" placeholder="Pernikahan Reza & Sari" defaultValue={invitation.title} required />

          <div>
            <label className="block text-white/50 text-xs mb-1.5 font-medium">Pilih Tema</label>
            <div className="grid grid-cols-1 gap-2">
              {THEMES.map((t) => (
                <label key={t.value} className="flex items-center gap-3 cursor-pointer p-2.5 rounded-lg border border-white/[0.06] hover:border-white/20 transition-all">
                  <input type="radio" name="theme" value={t.value} defaultChecked={invitation.theme === t.value} onChange={(e) => {
                    const form = e.target.form;
                    if (form && form.checkValidity()) {
                      form.requestSubmit();
                    }
                  }} className="accent-indigo-500" />
                  <div className={`w-8 h-8 rounded-md bg-gradient-to-br ${t.preview} flex-shrink-0`} />
                  <span className="text-white/70 text-sm">{t.label}</span>
                </label>
              ))}
            </div>
          </div>

          <SaveButton pending={isPending} />
        </form>
      </Section>

      {/* ── Section 2: Couple ──────────────────────────────────────────────── */}
      <Section title="Data Mempelai" icon={Heart}>
        <form action={handleAction(updateCoupleInfo, "Data mempelai tersimpan!")} className="pt-3 space-y-3">
          <input type="hidden" name="invitation_id" value={invitation.id} />
          <div className="grid grid-cols-2 gap-3">
            <Field label="Nama Pengantin Pria 👨" name="groom_name" placeholder="Reza Ahmad" defaultValue={couple?.groom_name ?? ""} />
            <Field label="Nama Pengantin Wanita 👩" name="bride_name" placeholder="Sari Dewi" defaultValue={couple?.bride_name ?? ""} />
          </div>
          <Field label="Nama Orang Tua Pengantin Pria" name="groom_parents" placeholder="Bpk. Suharto & Ibu. Rahayu" defaultValue={couple?.groom_parents ?? ""} />
          <Field label="Nama Orang Tua Pengantin Wanita" name="bride_parents" placeholder="Bpk. Santoso & Ibu. Wulan" defaultValue={couple?.bride_parents ?? ""} />
          <Field label="Cerita Cinta (opsional)" name="love_story" placeholder="Kami bertemu pertama kali di..." defaultValue={couple?.love_story ?? ""} textarea />
          <SaveButton pending={isPending} />
        </form>
      </Section>

      {/* ── Section 3: Event Details ────────────────────────────────────────── */}
      <Section title="Detail Acara" icon={MapPin} defaultOpen={false}>
        <form action={handleAction(updateEventDetails, "Detail acara tersimpan!")} className="pt-3 space-y-4">
          <input type="hidden" name="invitation_id" value={invitation.id} />

          <div>
            <p className="text-white/60 text-xs font-semibold uppercase tracking-wider mb-2">🕌 Akad Nikah</p>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Tanggal Akad" name="akad_date" type="date" defaultValue={event?.akad_date ?? ""} />
              <Field label="Waktu" name="akad_time" type="time" defaultValue={event?.akad_time ?? ""} />
            </div>
            <Field label="Lokasi Akad" name="akad_venue" placeholder="Masjid Al-Ikhlas, Jl. ..." defaultValue={event?.akad_venue ?? ""} />
          </div>

          <div>
            <p className="text-white/60 text-xs font-semibold uppercase tracking-wider mb-2">🎊 Resepsi</p>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Tanggal Resepsi" name="reception_date" type="date" defaultValue={event?.reception_date ?? ""} />
              <Field label="Waktu" name="reception_time" type="time" defaultValue={event?.reception_time ?? ""} />
            </div>
            <Field label="Lokasi Resepsi" name="reception_venue" placeholder="Gedung Serbaguna, Jl. ..." defaultValue={event?.reception_venue ?? ""} />
          </div>

          <Field label="Link Google Maps (opsional)" name="maps_link" placeholder="https://maps.app.goo.gl/..." defaultValue={event?.maps_link ?? ""} />
          <SaveButton pending={isPending} />
        </form>
      </Section>

      {/* ── Section 4: Gift / Transfer ──────────────────────────────────────── */}
      <Section title="Amplop Digital / Kado" icon={Gift} defaultOpen={false}>
        <div className="pt-3 space-y-3">
          {/* Existing accounts */}
          {giftAccounts.map((acc) => (
            <div key={acc.id} className="flex items-center justify-between p-3 rounded-lg bg-white/[0.04] border border-white/[0.06]">
              <div>
                <p className="text-white text-sm font-medium">{acc.bank_name}</p>
                <p className="text-white/40 text-xs">{acc.account_number} · {acc.account_holder}</p>
              </div>
              <button
                onClick={() => handleDeleteGift(acc.id)}
                className="p-1.5 rounded-lg hover:bg-red-500/20 text-white/30 hover:text-red-400 transition-all"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}

          {/* Add new */}
          <form action={handleAction(addGiftAccount, "Rekening ditambahkan!")} className="space-y-2 border border-dashed border-white/10 rounded-xl p-3">
            <p className="text-white/40 text-xs font-medium mb-2">+ Tambah Rekening</p>
            <input type="hidden" name="invitation_id" value={invitation.id} />
            <div className="grid grid-cols-2 gap-2">
              <Field label="Nama Bank" name="bank_name" placeholder="BCA / Mandiri / BRI" />
              <Field label="No. Rekening" name="account_number" placeholder="1234567890" />
            </div>
            <Field label="Nama Pemilik Rekening" name="account_holder" placeholder="Reza Ahmad" />
            <button
              type="submit"
              className="w-full py-2 rounded-lg bg-white/[0.06] hover:bg-white/[0.1] text-white/60 hover:text-white text-sm transition-all"
            >
              + Tambah Rekening
            </button>
          </form>
        </div>
      </Section>

      {/* ── Section 5: Gallery ──────────────────────────────────────────────── */}
      <Section title="Galeri Foto" icon={ImageIcon} defaultOpen={false}>
        <div className="pt-3 space-y-3">
          {/* Existing images */}
          {gallery.map((img) => (
            <div key={img.id} className="flex items-center justify-between p-2 rounded-lg bg-white/[0.04] border border-white/[0.06]">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-md bg-white/10 overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img.image_url} alt="Gallery" className="w-full h-full object-cover" />
                </div>
                <p className="text-white/60 text-xs truncate max-w-[200px]">{img.image_url}</p>
              </div>
              <button
                onClick={() => handleDeleteImage(img.id)}
                className="p-1.5 rounded-lg hover:bg-red-500/20 text-white/30 hover:text-red-400 transition-all mr-1"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}

          {/* Add new image */}
          <form action={handleAction(addGalleryImage, "Gambar ditambahkan!")} className="space-y-2 border border-dashed border-white/10 rounded-xl p-3">
            <p className="text-white/40 text-xs font-medium mb-2">+ Tambah URL Gambar</p>
            <input type="hidden" name="invitation_id" value={invitation.id} />
            <Field label="URL Gambar (misal: https://...)" name="image_url" placeholder="https://unsplash.com/..." required />
            <button
              type="submit"
              className="w-full py-2 rounded-lg bg-white/[0.06] hover:bg-white/[0.1] text-white/60 hover:text-white text-sm transition-all mt-2"
            >
              + Tambah Gambar
            </button>
          </form>
        </div>
      </Section>
    </div>
  );
}
