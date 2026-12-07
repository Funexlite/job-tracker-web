import type { Metadata } from "next";
import Link from "next/link";
import { register } from "@/actions/auth";
import AuthForm from "@/components/AuthForm";

export const metadata: Metadata = { title: "Create account" };

export default function RegisterPage() {
    return (
        <div className="grid gap-6">
            <h1 className="font-display text-3xl font-semibold tracking-tight">Create your account</h1>
            <AuthForm mode="register" action={register} />
            <p className="text-sm text-muted">
                Already have an account?{" "}
                <Link href="/login" className="font-semibold text-forest underline underline-offset-4">
                    Log in
                </Link>
            </p>
        </div>
    );
}