"use server";

import { createClient } from "@/utils/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

// ── Create new invitation ─────────────────────────────────────────────────────
export async function createInvitation(formData: FormData) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const title = formData.get("title") as string;
  const slug  = formData.get("slug")  as string;
  const groom_name = formData.get("groom_name") as string || null;
  const bride_name = formData.get("bride_name") as string || null;
  const akad_date = formData.get("akad_date") as string || null;
  const akad_venue = formData.get("akad_venue") as string || null;

  // FALLBACK: Auto-create profile if it doesn't exist
  const { data: profile } = await supabase.from("profiles").select("id").eq("id", user.id).maybeSingle();
  if (!profile) {
    await supabase.from("profiles").insert({
      id: user.id,
      email: user.email,
      full_name: user.user_metadata?.full_name || "User",
      avatar_url: user.user_metadata?.avatar_url || "",
    });
  }

  // Insert invitation
  const { data: inv, error } = await supabase
    .from("invitations")
    .insert({ user_id: user.id, title, slug, status: "DRAFT" })
    .select("id")
    .single();

  if (error) {
    if (error.code === "23505" || error.message.includes("invitations_slug_key")) {
      redirect(`/builder?error=${encodeURIComponent(`URL Slug "${slug}" sudah digunakan, silakan pilih yang lain.`)}`);
    }
    redirect(`/builder?error=${encodeURIComponent(error.message)}`);
  }

  // Init couple & event rows with form data
  await supabase.from("invitation_couples").insert({
    invitation_id: inv.id,
    groom_name,
    bride_name,
  });
  await supabase.from("invitation_events").insert({
    invitation_id: inv.id,
    akad_date,
    akad_venue,
  });

  revalidatePath("/invitations");
  redirect(`/builder/${inv.id}`);
}

// ── Update basic info ─────────────────────────────────────────────────────────
export async function updateBasicInfo(formData: FormData) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Unauthorized" };

  const id    = formData.get("id")    as string;
  const title = formData.get("title") as string;
  const theme = formData.get("theme") as string;

  const { error } = await supabase
    .from("invitations")
    .update({ title, theme, updated_at: new Date().toISOString() })
    .eq("id", id)
    .eq("user_id", user.id);

  if (error) return { error: error.message };

  const { data: inv } = await supabase.from("invitations").select("slug").eq("id", id).single();
  if (inv) revalidatePath(`/invite/${inv.slug}`);

  revalidatePath(`/builder/${id}`);
  return { success: true };
}

// ── Update couple info ────────────────────────────────────────────────────────
export async function updateCoupleInfo(formData: FormData) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Unauthorized" };

  const invitation_id  = formData.get("invitation_id")  as string;
  const groom_name     = formData.get("groom_name")     as string;
  const bride_name     = formData.get("bride_name")     as string;
  const groom_parents  = formData.get("groom_parents")  as string;
  const bride_parents  = formData.get("bride_parents")  as string;
  const love_story     = formData.get("love_story")     as string;

  const { error } = await supabase
    .from("invitation_couples")
    .upsert(
      { invitation_id, groom_name, bride_name, groom_parents, bride_parents, love_story },
      { onConflict: "invitation_id" }
    );

  if (error) return { error: error.message };

  const { data: inv } = await supabase.from("invitations").select("slug").eq("id", invitation_id).single();
  if (inv) revalidatePath(`/invite/${inv.slug}`);

  revalidatePath(`/builder/${invitation_id}`);
  return { success: true };
}

// ── Update event details ──────────────────────────────────────────────────────
export async function updateEventDetails(formData: FormData) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Unauthorized" };

  const invitation_id    = formData.get("invitation_id")    as string;
  const akad_date        = formData.get("akad_date")        as string || null;
  const akad_time        = formData.get("akad_time")        as string;
  const akad_venue       = formData.get("akad_venue")       as string;
  const reception_date   = formData.get("reception_date")   as string || null;
  const reception_time   = formData.get("reception_time")   as string;
  const reception_venue  = formData.get("reception_venue")  as string;
  const maps_link        = formData.get("maps_link")        as string;

  const { error } = await supabase
    .from("invitation_events")
    .upsert({
      invitation_id, akad_date, akad_time, akad_venue,
      reception_date, reception_time, reception_venue, maps_link,
    }, { onConflict: "invitation_id" });

  if (error) return { error: error.message };

  const { data: inv } = await supabase.from("invitations").select("slug").eq("id", invitation_id).single();
  if (inv) revalidatePath(`/invite/${inv.slug}`);

  revalidatePath(`/builder/${invitation_id}`);
  return { success: true };
}

// ── Update gift accounts ──────────────────────────────────────────────────────
export async function addGiftAccount(formData: FormData) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Unauthorized" };

  const invitation_id    = formData.get("invitation_id")    as string;
  const bank_name        = formData.get("bank_name")        as string;
  const account_number   = formData.get("account_number")   as string;
  const account_holder   = formData.get("account_holder")   as string;

  const { error } = await supabase
    .from("gift_accounts")
    .insert({ invitation_id, bank_name, account_number, account_holder });

  if (error) return { error: error.message };

  revalidatePath(`/builder/${invitation_id}`);
  return { success: true };
}

export async function deleteGiftAccount(giftId: string, invitationId: string) {
  const supabase = await createClient();
  await supabase.from("gift_accounts").delete().eq("id", giftId);
  revalidatePath(`/builder/${invitationId}`);
}

// ── Gallery Management ────────────────────────────────────────────────────────
export async function addGalleryImage(formData: FormData) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Unauthorized" };

  const invitation_id = formData.get("invitation_id") as string;
  const image_url     = formData.get("image_url") as string;

  const { error } = await supabase
    .from("invitation_gallery")
    .insert({ invitation_id, image_url });

  if (error) return { error: error.message };

  revalidatePath(`/builder/${invitation_id}`);
  return { success: true };
}

export async function deleteGalleryImage(imageId: string, invitationId: string) {
  const supabase = await createClient();
  await supabase.from("invitation_gallery").delete().eq("id", imageId);
  revalidatePath(`/builder/${invitationId}`);
}

// ── Publish / Unpublish ───────────────────────────────────────────────────────
export async function publishInvitation(id: string) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Unauthorized" };

  const { error } = await supabase
    .from("invitations")
    .update({ status: "PUBLISHED", published_at: new Date().toISOString() })
    .eq("id", id)
    .eq("user_id", user.id);

  if (error) return { error: error.message };

  revalidatePath(`/builder/${id}`);
  revalidatePath("/invitations");
  return { success: true };
}

export async function unpublishInvitation(id: string) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Unauthorized" };

  await supabase
    .from("invitations")
    .update({ status: "DRAFT" })
    .eq("id", id)
    .eq("user_id", user.id);

  revalidatePath(`/builder/${id}`);
  revalidatePath("/invitations");
  return { success: true };
}
