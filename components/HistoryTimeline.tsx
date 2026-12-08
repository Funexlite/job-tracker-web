import { formatDateTime } from "@/lib/format";
import type { HistoryEntry } from "@/lib/types";
import { StatusBadge } from "./StatusBadge";

export default function HistoryTimeline({ entries }: { entries: HistoryEntry[] }) {
    if (entries.length === 0) return <p className="text-sm text-muted">No history yet.</p>;

    return (
        <ol className="ml-1.5 border-l border-line-strong">
            {entries.map((entry, index) => (
                <li key={`${entry.changedAt}-${index}`} className="relative pb-5 pl-6 last:pb-0">
                    <span aria-hidden="true" className="absolute top-1.5 -left-1.25 size-2.5 rounded-full bg-forest" />
                    <StatusBadge status={entry.status} />
                    <p className="mt-1 text-xs text-muted">{formatDateTime(entry.changedAt)}</p>
                </li>
            ))}
        </ol>
    );
}
