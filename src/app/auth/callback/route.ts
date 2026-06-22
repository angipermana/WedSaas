import { NextResponse, type NextRequest } from 'next/server'
import { createClient } from '@/utils/supabase/server'

/**
 * Supabase Auth Callback Handler
 *
 * Supabase mengarahkan user ke sini setelah konfirmasi email.
 * Query params: ?code=xxx&next=/overview
 *
 * Flow:
 *  1. Exchange `code` dengan session Supabase
 *  2. Create profile + subscription jika belum ada (first login setelah konfirmasi email)
 *  3. Redirect ke /overview (atau `next` param)
 */
export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url)
  const code = searchParams.get('code')
  const next = searchParams.get('next') ?? '/overview'

  if (!code) {
    // Tidak ada code — kemungkinan direct access, redirect ke login
    return NextResponse.redirect(`${origin}/login?message=Link+tidak+valid.`)
  }

  const supabase = await createClient()

  // Exchange code → session
  const { data, error } = await supabase.auth.exchangeCodeForSession(code)

  if (error || !data.session) {
    return NextResponse.redirect(
      `${origin}/login?message=${encodeURIComponent('Konfirmasi gagal atau link sudah kedaluwarsa.')}`
    )
  }

  const user = data.session.user
  const dbPlan = (user.user_metadata?.plan as string) ?? 'FREE'

  // Upsert profile (jika belum dibuat oleh trigger DB)
  await supabase.from('profiles').upsert({
    id:        user.id,
    email:     user.email!,
    full_name: user.user_metadata?.full_name ?? '',
  }, { onConflict: 'id' })

  // Insert subscription hanya jika belum ada
  const { data: existingSub } = await supabase
    .from('subscriptions')
    .select('id')
    .eq('user_id', user.id)
    .single()

  if (!existingSub) {
    await supabase.from('subscriptions').insert({
      user_id: user.id,
      plan:    dbPlan,
      status:  'ACTIVE',
    })
  }

  // Redirect ke dashboard
  return NextResponse.redirect(`${origin}${next}`)
}
