import { NextRequest, NextResponse } from 'next/server'
import { jwtDecode } from 'jwt-decode'

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname

  // Get token from cookies or localStorage (we'll use a custom header for API validation)
  const accessToken = request.cookies.get('accessToken')?.value

  // Paths that don't require authentication
  const publicPaths = ['/', '/auth/login', '/auth/register', '/auth/supabase-login', '/auth/supabase-register']

  // Paths that require authentication
  const protectedPaths = ['/dashboard']

  // If user has a valid token
  const isAuthenticated = accessToken ? isTokenValid(accessToken) : false

  // If trying to access public pages but already authenticated
  if (isAuthenticated && (publicPaths.includes(pathname) || publicPaths.some(path => pathname.startsWith(path)))) {
    return NextResponse.redirect(new URL('/dashboard', request.url))
  }

  // If trying to access protected pages without authentication
  if (!isAuthenticated && protectedPaths.some(path => pathname.startsWith(path))) {
    return NextResponse.redirect(new URL('/auth/login', request.url))
  }

  return NextResponse.next()
}

function isTokenValid(token: string): boolean {
  try {
    const decoded = jwtDecode<{ exp?: number }>(token)
    if (!decoded.exp) return false
    return decoded.exp * 1000 > Date.now()
  } catch {
    return false
  }
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - api/ (API routes - handled separately)
     */
    '/((?!_next/static|_next/image|favicon.ico|api).*)',
  ],
}
