import Link from "next/link";
import { buttonClasses } from "@/components/buttonStyles";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center px-5">
      <div className="max-w-md text-center">
        <p className="font-display text-6xl font-semibold text-forest">404</p>
        <h1 className="mt-4 font-display text-2xl font-semibold">We can&rsquo;t find that page</h1>
        <p className="mt-2 text-muted">It may have been deleted, or the link may be wrong.</p>
        <Link href="/applications" className={buttonClasses("primary", "mt-8")}>
          Back to your applications
        </Link>
      </div>
    </main>
  );
}