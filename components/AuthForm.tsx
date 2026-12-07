"use client";

import { useActionState } from "react";
import type { FormState } from "@/lib/types";
import { TextField } from "./Fields";
import SubmitButton from "./SubmitButton";

// One form for both screens
export default function AuthForm(
    { mode, action }
        : {
            mode: "login" | "register";
            action: (state: FormState, formData: FormData) => Promise<FormState>;
        }
) {
    const [state, formAction] = useActionState(action, undefined);
    const isLogin = mode === "login";

    return (
        <form action={formAction} noValidate className="grid gap-5">
            {state?.error && !state.errors && (
                <p role="alert" className="rounded-xl bg-rejected-tint px-4 py-3 text-sm font-medium text-rejected">
                    {state.error}
                </p>
            )}

            <TextField
                label="Email" name="email" type="email" autoComplete="email"
                defaultValue={state?.values?.email} error={state?.errors?.email}
            />
            <TextField
                label="Password" name="password" type="password"
                autoComplete={isLogin ? "current-password" : "new-password"}
                hint={isLogin ? undefined : "At least 8 characters."}
                error={state?.errors?.password}
            />

            <SubmitButton pendingText={isLogin ? "Logging in..." : "Creating account..."} className="w-full">
                {isLogin ? "Log in" : "Create account"}
            </SubmitButton>
        </form>
    )
}