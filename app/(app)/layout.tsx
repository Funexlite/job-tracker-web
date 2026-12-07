import Link from "next/link";
import type { ReactNode } from "react";
import { logout } from "@/actions/auth";
import Logo from "@/components/Logo";
import NavLinks from "@/components/NavLinks";
import { api } from "@/lib/api";

// This layout wraps every logged-in page. 
export default async function AppLayout({ children }: { children: ReactNode }) {
    const user = await api.me();

    return (
        <div className="min-h-screen md:pl-64">
            <a
                href="#main"
                className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-lime focus:px-4 focus:py-2 focus:font-semibold focus:text-ink"
            >
                Skip to content
            </a>

            <aside className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 bg-forest px-5 py-3 text-white md:fixed md:inset-y-0 md:left-0 md:w-64 md:flex-col md:flex-nowrap md:items-stretch md:justify-start md:gap-8 md:px-5 md:py-8">
                <Link href="/applications" className="flex items-center gap-3 font-display text-xl font-semibold md:px-2">
                    <Logo /> HireFlow
                </Link>

                <NavLinks />

                <div className="md:mt-auto md:border-t md:border-white/15 md:px-2 md:pt-5">
                    <p className="mb-2 hidden truncate text-sm text-white/70 md:block" title={user.email}>
                        {user.email}
                    </p>
                    <form action={logout}>
                        <button
                            type="submit"
                            className="rounded-lg text-sm font-medium text-white/80 underline-offset-4 hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
                        >
                            Log out
                        </button>
                    </form>
                </div>
            </aside>

            <main id="main" className="mx-auto max-w-5xl px-5 py-8 md:px-10 md:py-12">
                {children}
            </main>
        </div>
    );
}
