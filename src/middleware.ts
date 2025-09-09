import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // Check if the user is accessing dashboard routes
  if (request.nextUrl.pathname.startsWith('/dashboard')) {
    // In a real application, you would verify JWT tokens or session cookies here
    // For this example, we'll redirect to login if not authenticated
    const isAuthenticated = request.cookies.get('isAuthenticated');
    
    if (!isAuthenticated) {
      return NextResponse.redirect(new URL('/login', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: '/dashboard/:path*',
};
