import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(req: NextRequest) {
  // Aktive maintenance mode
  const maintenanceMode = true;

  if (maintenanceMode && req.nextUrl.pathname !== '/maintenance') {
    return NextResponse.redirect(new URL('/maintenance', req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: '/((?!_next/static|_next/image|favicon.ico).*)',
};