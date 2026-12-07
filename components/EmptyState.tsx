import type { ReactNode } from "react";

export default function EmptyState({ title, text, children }: { title: string; text: string; children?: ReactNode }) {
    return (
        <div className="rounded-2xl border border-dashed border-line-strong bg-surface px-6 py-14 text-center">
            <h2 className="font-display text-xl font-semibold">{title}</h2>
            <p className="mx-auto mt-2 max-w-sm text-muted">{text}</p>
            {children && <div className="mt-6 flex justify-center">{children}</div>}
        </div>
    );
}
