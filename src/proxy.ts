import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { sha256Hex, SESSION_COOKIE } from "@/lib/auth";

const PUBLIC_PATHS = ["/login", "/icon.svg", "/favicon.ico", "/profile"];

export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  if (PUBLIC_PATHS.some((p) => pathname === p || pathname.startsWith(`${p}/`))) {
    return NextResponse.next();
  }

  const password = process.env.APP_PASSWORD;
  if (!password) {
    // No password configured (e.g. local dev without APP_PASSWORD set) — auth disabled.
    return NextResponse.next();
  }

  const cookie = req.cookies.get(SESSION_COOKIE)?.value;
  const expected = await sha256Hex(password);

  if (cookie === expected) {
    return NextResponse.next();
  }

  const loginUrl = new URL("/login", req.url);
  loginUrl.searchParams.set("redirect", pathname);
  return NextResponse.redirect(loginUrl);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image).*)"],
};
