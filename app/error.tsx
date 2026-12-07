"use client";

import Link from "next/link";
import { useEffect } from "react";
import { buttonClasses } from "@/components/buttonStyles";

// Shown when something throws while a page is loading
export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
    useEffect(() => {
        console.error(error);
    }, [error]);

    return (
        <main className="grid min-h-screen place-items-center px-5">
            <div role="alert" className="max-w-md text-center">
                <h1 className="font-display text-2xl font-semibold">Something went wrong</h1>
                <p className="mt-2 text-muted">
                    We couldn&rsquo;t load this page. Check that the API is running, then try again.
                </p>
                <div className="mt-8 flex justify-center gap-3">
                    <button type="button" onClick={reset} className={buttonClasses("primary")}>
                        Try again
                    </button>
                    <Link href="/applications" className={buttonClasses("secondary")}>
                        Go to applications
                    </Link>
                </div>
            </div>
        </main>
    );
}
