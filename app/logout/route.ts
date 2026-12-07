import { NextResponse } from "next/server";
import { SESSION_COOKIE } from "@/lib/constants";

// clear the cookie, then go to the login page.
export async function GET(request: Request) {
    const url = new URL("/login", request.url);
    url.searchParams.set("expired", "1");

    const response = NextResponse.redirect(url);
    response.cookies.delete(SESSION_COOKIE);
    return response;
}