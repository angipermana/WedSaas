'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createClient } from '@/utils/supabase/server'

// ── LOGIN ─────────────────────────────────────────────────────────────────────
export async function login(formData: FormData) {
  const supabase = await createClient()

  const email    = formData.get('email') as string
  const password = formData.get('password') as string

  const { error } = await supabase.auth.signInWithPassword({ email, password })

  if (error) {
    redirect(`/login?message=${encodeURIComponent(error.message)}`)
  }

  revalidatePath('/', 'layout')
  redirect('/overview')
}

// ── SIGN UP ───────────────────────────────────────────────────────────────────
export async function signup(formData: FormData) {
  const supabase = await createClient()

  const email     = formData.get('email') as string
  const password  = formData.get('password') as string
  const full_name = formData.get('full_name') as string
  const plan      = (formData.get('plan') as string) ?? 'personal'

  // Map frontend plan id → DB plan name
  const planMap: Record<string, string> = {
    personal: 'PREMIUM',
    agency:   'BUSINESS',
  }
  const dbPlan = planMap[plan] ?? 'FREE'

  // 1. Create auth user with metadata
  const { data: authData, error: authError } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name,
        plan: dbPlan,
      },
      // Redirect to auth callback after email confirmation
      emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'}/auth/callback`,
    },
  })

  if (authError) {
    redirect(`/register?message=${encodeURIComponent(authError.message)}`)
  }

  const userId = authData.user?.id

  // 2. If user is immediately confirmed (local dev: email confirm disabled),
  //    manually create profile + subscription records
  if (userId && authData.session) {
    // Insert profile (upsert in case trigger already created it)
    await supabase.from('profiles').upsert({
      id:        userId,
      email,
      full_name,
    }, { onConflict: 'id' })

    // Insert subscription record
    await supabase.from('subscriptions').insert({
      user_id: userId,
      plan:    dbPlan,
      status:  'ACTIVE',
    })

    revalidatePath('/', 'layout')
    redirect('/overview')
  }

  // 3. Email confirmation required
  redirect(
    `/login?message=${encodeURIComponent('Daftar berhasil! Cek email kamu untuk konfirmasi akun sebelum login.')}`
  )
}

// ── LOGOUT ────────────────────────────────────────────────────────────────────
export async function logout() {
  const supabase = await createClient()
  await supabase.auth.signOut()
  redirect('/')
}
