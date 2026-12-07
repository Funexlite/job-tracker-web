import Link from "next/link";
import { buildHref, type ListParams } from "@/lib/params";
import type { ListResponse } from "@/lib/types";
import { buttonClasses } from "./buttonStyles";

export default function Pagination({ params, meta }: { params: ListParams; meta: ListResponse["meta"] }) {
    if (meta.totalPages <= 1) return null;

    const from = (meta.page - 1) * meta.limit + 1;
    const to = Math.min(meta.page * meta.limit, meta.total);

    return (
        <nav aria-label="Pagination" className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-muted">
                Showing {from} to {to} of {meta.total}
            </p>
            <div className="flex gap-2">
                {meta.page > 1 ? (
                    <Link href={buildHref({ ...params, page: meta.page - 1 })} className={buttonClasses("secondary")}>
                        Previous
                    </Link>
                ) : (
                    <span aria-disabled="true" className={buttonClasses("secondary", "opacity-50")}>Previous</span>
                )}
                {meta.page < meta.totalPages ? (
                    <Link href={buildHref({ ...params, page: meta.page + 1 })} className={buttonClasses("secondary")}>
                        Next
                    </Link>
                ) : (
                    <span aria-disabled="true" className={buttonClasses("secondary", "opacity-50")}>Next</span>
                )}
            </div>
        </nav>
    );
}
