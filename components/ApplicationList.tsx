import Link from "next/link";
import { formatDate } from "@/lib/format";
import type { Application } from "@/lib/types";
import { StatusBadge } from "./StatusBadge";

export default function ApplicationList({ items }: { items: Application[] }) {
    return (
        <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface">
            {items.map((app) => (
                <li key={app.id}>
                    <Link
                        href={`/applications/${app.id}`}
                        className="grid gap-2 px-5 py-4 transition-colors hover:bg-paper focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-forest md:grid-cols-[1fr_auto_8rem] md:items-center md:gap-6"
                    >
                        <span className="min-w-0">
                            <span className="block truncate font-display text-lg font-semibold">{app.company}</span>
                            <span className="block truncate text-sm text-muted">{app.role}</span>
                        </span>
                        <span>
                            <StatusBadge status={app.status} />
                        </span>
                        <span className="text-sm text-muted md:text-right">{formatDate(app.appliedOn)}</span>
                    </Link>
                </li>
            ))}
        </ul>
    );
}
