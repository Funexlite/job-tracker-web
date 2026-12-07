import Link from "next/link";
import { redirect } from "next/navigation";
import Logo from "@/components/Logo";
import Stairs from "@/components/Stairs";
import { buttonClasses } from "@/components/buttonStyles";
import { getToken } from "@/lib/session";

export default async function Home() {
    // Already logged in? Skip the landing page.
    if (await getToken()) redirect("/applications");

    return (
        <main className="min-h-screen bg-forest text-white">
            <div className="mx-auto grid min-h-screen max-w-6xl gap-12 px-6 py-8 md:grid-cols-2 md:items-center">
                <div className="md:py-16">
                    <p className="mb-16 flex items-center gap-3 font-display text-2xl font-semibold">
                        <Logo /> HireFlow
                    </p>
                    <h1 className="font-display text-5xl leading-[1.02] font-semibold tracking-tight sm:text-6xl">
                        Keep your job search moving.
                    </h1>
                    <p className="mt-6 max-w-md text-lg text-white/75">
                        Log every application, move it through the pipeline, and never lose track of where you stand.
                    </p>
                    <div className="mt-10 flex flex-wrap gap-3">
                        <Link href="/register" className={buttonClasses("lime")}>
                            Create an account
                        </Link>
                        <Link href="/login" className={buttonClasses("onDark")}>
                            Log in
                        </Link>
                    </div>
                </div>
                <Stairs />
            </div>

        </main>
    );
}
