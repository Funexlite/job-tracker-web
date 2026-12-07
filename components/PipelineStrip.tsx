import Link from "next/link";
import { buildHref, type ListParams } from "@/lib/params";
import { STATUSES, type Stats, type Status } from "@/lib/types";
import { StagePips, statusLabel } from "./StatusBadge";

const BAR: Record<Status, string> = {
    applied: "bg-applied",
    interview: "bg-interview",
    offer: "bg-offer",
    rejected: "bg-rejected",
};

// Each tile is a link that filters the list, and clicking the active tile again clears the filter
export default function PipelineStrip({ stats, params }: { stats: Stats; params: ListParams }) {
    const tiles = [
        { key: "all" as const, label: "All", count: stats.total },
        ...STATUSES.map((s) => ({ key: s, label: statusLabel(s), count: stats[s] })),
    ];

    return (
        <section aria-label="Pipeline" className="grid gap-4">
            <nav aria-label="Filter by status">
                <ul className="grid grid-cols-2 gap-3 sm:grid-cols-5">
                    {tiles.map((tile) => {
                        const active = (params.status ?? "all") === tile.key;
                        const href = buildHref({
                            ...params,
                            status: tile.key === "all" || active ? undefined : tile.key,
                            page: 1,
                        });
                        return (
                            <li key={tile.key}>
                                <Link
                                    href={href}
                                    aria-current={active ? "page" : undefined}
                                    className={`block rounded-2xl border px-4 py-3 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest ${active
                                            ? "border-forest bg-forest text-white"
                                            : "border-line bg-surface hover:border-line-strong"
                                        }`}
                                >
                                    <span className="flex items-center justify-between text-sm">
                                        <span className={active ? "text-white/80" : "text-muted"}>{tile.label}</span>
                                        {tile.key !== "all" && <StagePips status={tile.key} />}
                                    </span>
                                    <span className="mt-1 block font-display text-3xl font-semibold">{tile.count}</span>
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </nav>

            {stats.total > 0 && (
                <div aria-hidden="true" className="flex h-2 overflow-hidden rounded-full bg-line">
                    {STATUSES.map((s) => (
                        <div key={s} className={BAR[s]} style={{ width: `${(stats[s] / stats.total) * 100}%` }} />
                    ))}
                </div>
            )}
        </section>
    );
}
