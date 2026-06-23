import { createClient } from "@/utils/supabase/server";
import { notFound } from "next/navigation";
import InvitationClient from "./InvitationClient";

export const dynamic = "force-dynamic";

export default async function InvitationPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ to?: string }>;
}) {
  const { slug } = await params;
  const { to } = await searchParams;
  const guestName = to || "Tamu Undangan";

  const supabase = await createClient();

  // Get invitation details
  const { data: invitation } = await supabase
    .from("invitations")
    .select("*")
    .eq("slug", slug)
    .single();

  if (!invitation) {
    notFound();
  }

  // Fetch relations in parallel
  const [coupleRes, eventRes, giftRes, msgRes] = await Promise.all([
    supabase.from("invitation_couples").select("*").eq("invitation_id", invitation.id).maybeSingle(),
    supabase.from("invitation_events").select("*").eq("invitation_id", invitation.id).maybeSingle(),
    supabase.from("gift_accounts").select("*").eq("invitation_id", invitation.id),
    supabase.from("guest_messages")
      .select("*")
      .eq("invitation_id", invitation.id)
      .eq("is_hidden", false)
      .order("created_at", { ascending: false })
  ]);

  const couple = coupleRes.data;
  const event = eventRes.data;
  const giftAccounts = giftRes.data || [];
  const initialMessages = msgRes.data || [];

  return (
    <InvitationClient
      invitation={invitation}
      couple={couple}
      event={event}
      giftAccounts={giftAccounts}
      initialMessages={initialMessages}
      guestName={guestName}
    />
  );
}
