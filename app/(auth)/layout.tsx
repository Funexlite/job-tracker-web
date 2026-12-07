import Link from "next/link";
import type { ReactNode } from "react";
import Logo from "@/components/Logo";
import Stairs from "@/components/Stairs";

export default function AuthLayout({ children }: { children: ReactNode }) {
    return (
        <main className="grid min-h-screen md:grid-cols-2">
            <aside className="hidden flex-col justify-between bg-forest p-10 text-white md:flex">
                <Link href="/" className="flex items-center gap-3 font-display text-2xl font-semibold">
                    <Logo /> HireFlow
                </Link>
                <div>
                    <p className="mb-10 max-w-sm font-display text-3xl leading-tight font-semibold">
                        Every application is a step. See where you are on the stairs.
                    </p>
                    <Stairs />
                </div>
            </aside>

            <div className="grid place-items-center px-6 py-12">
                <div className="w-full max-w-sm">
                    <Link href="/" className="mb-8 flex items-center gap-3 font-display text-xl font-semibold md:hidden">
                        <Logo /> HireFlow
                    </Link>
                    {children}
                </div>
            </div>
        </main>
    )
}