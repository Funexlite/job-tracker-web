import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE } from "@/lib/constants";

// Runs before a page is rendered. just to check if there is a session cookie at all?
export function proxy(request: NextRequest) {
    const { pathname } = request.nextUrl;
    const hasSession = request.cookies.has(SESSION_COOKIE);

    const isAuthPage = pathname === "/login" || pathname === "/register";
    const isProtected = pathname.startsWith("/applications");

    if (isProtected && !hasSession) return NextResponse.redirect(new URL("/login", request.url));
    if (isAuthPage && hasSession) return NextResponse.redirect(new URL("/applications", request.url));
    return NextResponse.next();
}

export const config = {
    matcher: ["/applications/:path*", "/login", "/register"],
};