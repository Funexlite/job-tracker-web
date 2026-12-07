import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import ApplicationList from "@/components/ApplicationList";
import EmptyState from "@/components/EmptyState";
import Pagination from "@/components/Pagination";
import PipelineStrip from "@/components/PipelineStrip";
import { PlusIcon, SearchIcon } from "@/components/Icons";
import { buttonClasses } from "@/components/buttonStyles";
import { api } from "@/lib/api";
import { buildHref, parseListParams, SORTS, toApiParams, type RawParams } from "@/lib/params";

export const metadata: Metadata = { title: "Applications" };

export default async function ApplicationsPage(
    { searchParams }
        : { searchParams: Promise<RawParams> }
) {
    const params = parseListParams(await searchParams);

    // Two independent requests run the same time
    const [list, stats] = await Promise.all([api.list(toApiParams(params)), api.stats()]);
    const { data, meta } = list;

    // go to the last page
    if (data.length === 0 && meta.total > 0) {
        redirect(buildHref({ ...params, page: meta.totalPages }));
    }

    const filtered = Boolean(params.status || params.q);

    return (
        <div className="grid gap-8">
            <header className="flex flex-wrap items-end justify-between gap-4">
                <div>
                    <h1 className="font-display text-4xl font-semibold tracking-tight">Applications</h1>
                    <p className="mt-1 text-muted">
                        {stats.total === 0 ? "Nothing tracked yet." : `${stats.total} tracked so far.`}
                    </p>
                </div>
                <Link href="/applications/new" className={buttonClasses("primary")}>
                    <PlusIcon className="size-4" /> New application
                </Link>
            </header>
        </div>
    )
}