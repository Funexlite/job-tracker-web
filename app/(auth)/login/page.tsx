import type { Metadata } from "next";
import Link from "next/link";
import { login, loginAsDemo } from "@/actions/auth";
import AuthForm from "@/components/AuthForm";
import SubmitButton from "@/components/SubmitButton";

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

            {demoAvailable && (
                <form action={loginAsDemo} className="grid gap-3 rounded-2xl border border-line-strong bg-surface p-4">
                    <p className="text-sm text-muted">Just looking around? Open the demo account, filled with sample applications.</p>
                    <SubmitButton variant="secondary" pendingText="Opening the demo..." className="w-full">
                        Try the demo
                    </SubmitButton>
                </form>
            )}
        </div>
    );
}