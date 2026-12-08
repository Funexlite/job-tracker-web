"use server";

import { redirect } from "next/navigation";
import { api, ApiError } from "@/lib/api";
import { setToken, clearToken } from "@/lib/session";
import type { FormState } from "@/lib/types";

async function authenticate(
    mode: "login" | "register",
    formData: FormData
): Promise<FormState> {
    const email = String(formData.get("email") ?? "");
    const password = String(formData.get("password") ?? "");

    try {
        const { token } = mode === "login" ? await api.login(email, password) :
            await api.register(email, password);
        await setToken(token);// stored in an httpOnly cookie
    } catch (error) {
        // API errors become messages for the form
        if (error instanceof ApiError) {
            return { error: error.message, errors: error.details, values: { email } }
        }
        throw error;
    }
    redirect("/applications");
}

export async function login(_state: FormState, formData: FormData): Promise<FormState> {
    return authenticate("login", formData);
}
export async function register(_state: FormState, formData: FormData): Promise<FormState> {
    return authenticate("register", formData);
}

export async function logout(): Promise<void> {
    await clearToken();
    redirect("/login");
}

// For the "Try the demo" button. The demo credentials live in server-only environment variables.
export async function loginAsDemo(): Promise<void> {
    const email = process.env.DEMO_EMAIL;
    const password = process.env.DEMO_PASSWORD;
    if (!email || !password) redirect("/login");

    try {
        const { token } = await api.login(email, password);
        await setToken(token);
    } catch (error) {
        if (error instanceof ApiError) redirect("/login");
        throw error;
    }
    redirect("/applications");
}