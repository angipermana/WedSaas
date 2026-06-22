'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

export async function createInvitation(formData: FormData) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    throw new Error('Unauthorized')
  }

  const title = formData.get('title') as string
  const slug = formData.get('slug') as string
  const groomName = formData.get('groom_name') as string
  const brideName = formData.get('bride_name') as string
  const akadDate = formData.get('akad_date') as string
  const akadVenue = formData.get('akad_venue') as string

  // 1. Insert into invitations
  const { data: invitation, error: invError } = await supabase
    .from('invitations')
    .insert({
      user_id: user.id,
      title,
      slug,
      status: 'PUBLISHED' // Defaulting to published for demo
    })
    .select()
    .single()

  if (invError) {
    console.error('Error creating invitation:', invError)
    throw new Error('Failed to create invitation')
  }

  // 2. Insert into invitation_couples
  const { error: coupleError } = await supabase
    .from('invitation_couples')
    .insert({
      invitation_id: invitation.id,
      groom_name: groomName,
      bride_name: brideName,
    })

  if (coupleError) console.error('Error saving couples:', coupleError)

  // 3. Insert into invitation_events
  const { error: eventError } = await supabase
    .from('invitation_events')
    .insert({
      invitation_id: invitation.id,
      akad_date: akadDate || null,
      akad_venue: akadVenue,
    })
    
  if (eventError) console.error('Error saving events:', eventError)

  revalidatePath('/invitations')
  redirect('/invitations')
}
