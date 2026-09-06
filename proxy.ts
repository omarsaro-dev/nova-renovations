import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function proxy(request: NextRequest) {
  const passwordConfigured = Boolean(process.env.OPS_DASHBOARD_PASSWORD)
  if (!passwordConfigured) return NextResponse.next()

  const { pathname } = request.nextUrl
  const authed = request.cookies.get('ops_auth')?.value === 'granted'
  const isLoginPage = pathname === '/login'

  if (!authed && !isLoginPage) {
    const url = request.nextUrl.clone()
    url.pathname = '/login'
    url.search = ''
    url.searchParams.set('next', pathname === '/ops' ? '' : pathname)
    return NextResponse.redirect(url)
  }

  if (authed && isLoginPage) {
    return NextResponse.redirect(new URL('/ops', request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/ops/:path*', '/login'],
}
