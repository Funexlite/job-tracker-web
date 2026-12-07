"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
    {
        href: "/applications",
        label: "Applications",
        isActive: (path: string) => path.startsWith("/applications") && path !== "/applications/new",
    },
    { href: "/applications/new", label: "New application", isActive: (path: string) => path === "/applications/new" },
];


export default function NavLinks() {
    const pathname = usePathname();

    return (
        <nav aria-label="Main">
            <ul className="flex gap-1 md:flex-col">
                {links.map((link) => {
                    const active = link.isActive(pathname);
                    return (
                        <li key={link.href}>
                            <Link
                                href={link.href}
                                aria-current={active ? "page" : undefined}
                                className={`block rounded-xl px-4 py-2.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime ${active ? "bg-white/12 text-lime" : "text-white/75 hover:bg-white/8 hover:text-white"
                                    }`}
                            >
                                {link.label}
                            </Link>
                        </li>
                    );
                })}
            </ul>
        </nav>
    );
}
