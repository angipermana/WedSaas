import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

// Route-route yang butuh auth (protected)
const PROTECTED_PREFIXES = [
  '/overview',
  '/invitations',
  '/rsvps',
  '/messages',
  '/theme',
  '/subscription',
  '/settings',
  '/builder',
  '/clients',
  '/white-label',
  '/admin',
]


// Route-route yang hanya boleh diakses tanpa auth (redirect ke dashboard jika sudah login)
const AUTH_ROUTES = ['/login', '/register']

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value))
          supabaseResponse = NextResponse.next({ request })
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          )
        },
      },
    }
  )

  // IMPORTANT: Don't add logic between createServerClient and getUser()
  const { data: { user } } = await supabase.auth.getUser()

  const pathname = request.nextUrl.pathname

  // 1. Belum login → coba akses halaman protected → redirect ke login
  const isProtected = PROTECTED_PREFIXES.some((p) => pathname.startsWith(p))
  if (!user && isProtected) {
    const url = request.nextUrl.clone()
    url.pathname = '/login'
    return NextResponse.redirect(url)
  }

  // 2. Sudah login → coba akses halaman auth (login/register) → redirect ke dashboard
  const isAuthRoute = AUTH_ROUTES.some((p) => pathname.startsWith(p))
  if (user && isAuthRoute) {
    const url = request.nextUrl.clone()
    url.pathname = '/overview'
    return NextResponse.redirect(url)
  }

  return supabaseResponse
}
