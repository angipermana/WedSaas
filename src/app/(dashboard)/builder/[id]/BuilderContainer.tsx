"use client";

import { useState, useCallback } from "react";
import BuilderEditor from "./BuilderEditor";
import PreviewPanel from "./PreviewPanel";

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
};

export default function BuilderContainer({
  invitation, couple, event, giftAccounts, gallery,
}: Props) {
  // Setiap kali increment, iframe akan reload
  const [previewKey, setPreviewKey] = useState(0);

  const handleSaved = useCallback(() => {
    // Delay sedikit supaya revalidatePath selesai dulu di server
    setTimeout(() => {
      setPreviewKey((k) => k + 1);
    }, 600);
  }, []);

  const handleManualRefresh = useCallback(() => {
    setPreviewKey((k) => k + 1);
  }, []);

  return (
    <div className="flex flex-col lg:flex-row gap-8 min-h-[calc(100vh-10rem)]">
      {/* Editor Panel */}
      <div className="w-full lg:w-[480px] bg-slate-900/40 backdrop-blur-xl border border-white/[0.08] rounded-2xl p-6 overflow-y-auto h-[calc(100vh-10rem)] scrollbar-thin">
        <div className="mb-6">
          <h2 className="text-xl font-bold text-white">Edit Undangan</h2>
          <p className="text-white/40 text-xs mt-1">Lengkapi informasi undangan pernikahan Anda di sini.</p>
        </div>
        <BuilderEditor
          invitation={invitation}
          couple={couple}
          event={event}
          giftAccounts={giftAccounts}
          gallery={gallery}
          onSaved={handleSaved}
        />
      </div>

      {/* Live Preview */}
      <PreviewPanel
        slug={invitation.slug}
        refreshKey={previewKey}
        onManualRefresh={handleManualRefresh}
      />
    </div>
  );
}
