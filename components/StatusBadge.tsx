import type { Status } from "@/lib/types";

const META: Record<Status, { label: string; step: number; className: string }> = {
    applied: { label: "Applied", step: 1, className: "bg-applied-tint text-applied" },
    interview: { label: "Interview", step: 2, className: "bg-interview-tint text-interview" },
    offer: { label: "Offer", step: 3, className: "bg-offer-tint text-offer" },
    rejected: { label: "Rejected", step: 0, className: "bg-rejected-tint text-rejected" },
};

export const statusLabel = (status: Status): string => META[status].label;

// Three dots show how far along the pipeline an application is. A rejection shows a cross instead.
export function StagePips({ status }: { status: Status }) {
    if (status === "rejected") {
        return (
            <svg viewBox="0 0 10 10" className="size-2" aria-hidden="true">
                <path d="m1.5 1.5 7 7m0-7-7 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
        );
    }
    return (
        <span aria-hidden="true" className="flex gap-1">
            {[1, 2, 3].map((n) => (
                <span key={n} className={`size-1.5 rounded-full bg-current ${n <= META[status].step ? "" : "opacity-25"}`} />
            ))}
        </span>
    );
}

export function StatusBadge({ status }: { status: Status }) {
    return (
        <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${META[status].className}`}>
            <StagePips status={status} />
            {META[status].label}
        </span>
    );
}
