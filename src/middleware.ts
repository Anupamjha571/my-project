import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const token = request.cookies.get('token');
  const mobile = request.cookies.get('mobile');

  const cleanedPath = pathname.replace(/\/$/, '');

  const isPublicPath = ['/login', '/otp', '/auth'].includes(cleanedPath);

  if (isPublicPath) {
    if (token && (cleanedPath === '/login' || cleanedPath === '/otp')) {
      return NextResponse.redirect(new URL('/', request.url));
    }

    if (!mobile && cleanedPath === '/otp')
      return NextResponse.redirect(new URL('/', request.url));

    return NextResponse.next();
  }

  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/static') ||
    pathname.startsWith('/favicon.ico') ||
    pathname.startsWith('/api')
  ) {
    return NextResponse.next();
  }

  if (!token) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  return NextResponse.next();
}
