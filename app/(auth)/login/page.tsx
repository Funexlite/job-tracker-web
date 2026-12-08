import type { Metadata } from "next";
import Link from "next/link";
import { login } from "@/actions/auth";
import AuthForm from "@/components/AuthForm";

export const metadata: Metadata = { title: "Log in" };

export default async function LoginPage(
    { searchParams }
        : { searchParams: Promise<{ expired?: string }> }
) {
    const { expired } = await searchParams;
    
    // The demo button only appears when DEMO_EMAIL and DEMO_PASSWORD are set on the server
    const demoAvailable = Boolean(process.env.DEMO_EMAIL && process.env.DEMO_PASSWORD);


    return (
        <div className="grid gap-6">
            <h1 className="font-display text-3xl font-semibold tracking-tight">Welcome back</h1>
            {expired && (
                <p role="status" className="rounded-xl bg-interview-tint px-4 py-3 text-sm font-medium text-interview">
                    Your session ended. Please log in again.
                </p>
            )}
            <AuthForm mode="login" action={login} />
            <p className="text-sm text-muted">
                New here?{" "}
                <Link href="/register" className="font-semibold text-forest underline underline-offset-4">
                    Create an account
                </Link>
            </p>
        </div>
    );
}