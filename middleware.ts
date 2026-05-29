import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  const enforceAuth = process.env.ENFORCE_AUTH === "true";
  const protectedPath = request.nextUrl.pathname.startsWith("/portals") || request.nextUrl.pathname.startsWith("/api/admin");

  if (!enforceAuth || !protectedPath) {
    return NextResponse.next();
  }

  const sessionName = process.env.SESSION_COOKIE_NAME ?? "aethercare_session";
  const session = request.cookies.get(sessionName);

  if (!session) {
    const login = request.nextUrl.clone();
    login.pathname = "/login";
    login.searchParams.set("next", request.nextUrl.pathname);
    return NextResponse.redirect(login);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/portals/:path*", "/api/admin/:path*"]
};
