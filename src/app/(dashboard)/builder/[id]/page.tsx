import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";
import { notFound } from "next/navigation";
import BuilderContainer from "./BuilderContainer";

export default async function BuilderIdPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();

  // Get user session
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    redirect("/login");
  }

  // Get invitation details where user_id matches to prevent unauthorized editing
  const { data: invitation } = await supabase
    .from("invitations")
    .select("*")
    .eq("id", id)
    .eq("user_id", user.id)
    .single();

  if (!invitation) {
    notFound();
  }

  // Fetch relations in parallel
  const [coupleRes, eventRes, giftRes, galleryRes] = await Promise.all([
    supabase.from("invitation_couples").select("*").eq("invitation_id", id).maybeSingle(),
    supabase.from("invitation_events").select("*").eq("invitation_id", id).maybeSingle(),
    supabase.from("gift_accounts").select("*").eq("invitation_id", id),
    supabase.from("invitation_gallery").select("*").eq("invitation_id", id).order("created_at", { ascending: true }),
  ]);

  const couple = coupleRes.data;
  const event = eventRes.data;
  const giftAccounts = giftRes.data || [];
  const gallery = galleryRes.data || [];

  return (
    <BuilderContainer
      invitation={invitation}
      couple={couple}
      event={event}
      giftAccounts={giftAccounts}
      gallery={gallery}
    />
  );
}

