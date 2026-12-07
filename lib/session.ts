import { cookies } from "next/headers";
import { SESSION_COOKIE, SESSION_MAX_AGE } from "./constants";

export async function getToken(): Promise<string | undefined> {
    return (
        await cookies()
    ).get(SESSION_COOKIE)?.value;
}

export async function setToken(token: string): Promise<void> {
    (await cookies()).set(SESSION_COOKIE, token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production", // HTTPS only when deployed
        sameSite: "lax", // not sent on cross-site POSTs
        path: "/",
        maxAge: SESSION_MAX_AGE,
    });
}

export async function clearToken(): Promise<void> {
    (await cookies()).delete(SESSION_COOKIE);
}