"use server";

import { createClient } from "@/utils/supabase/server";
import { revalidatePath } from "next/cache";

export async function submitRSVP(invitationId: string, slug: string, formData: FormData) {
  const supabase = await createClient();

  const name = formData.get("name") as string;
  const whatsapp = formData.get("whatsapp") as string;
  const guest_count = parseInt(formData.get("guest_count") as string || "1", 10);
  const status = formData.get("status") as string; // 'attending' or 'not_attending'
  const message = formData.get("message") as string;

  if (!name || !status) {
    return { error: "Nama dan Kehadiran harus diisi." };
  }

  const { error } = await supabase.from("rsvps").insert({
    invitation_id: invitationId,
    name,
    whatsapp: whatsapp || null,
    guest_count,
    status,
    message: message || null,
  });

  if (error) {
    return { error: error.message };
  }

  revalidatePath(`/invite/${slug}`);
  return { success: true };
}

export async function submitGuestMessage(invitationId: string, slug: string, formData: FormData) {
  const supabase = await createClient();

  const name = formData.get("name") as string;
  const message = formData.get("message") as string;

  if (!name || !message) {
    return { error: "Nama dan pesan harus diisi." };
  }

  const { error } = await supabase.from("guest_messages").insert({
    invitation_id: invitationId,
    name,
    message,
    is_hidden: false,
  });

  if (error) {
    return { error: error.message };
  }

  revalidatePath(`/invite/${slug}`);
  return { success: true };
}
