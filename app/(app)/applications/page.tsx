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

            {stats.total === 0 ? (
                <EmptyState
                    title="Start your pipeline"
                    text="Add the first job you've applied to. You can move it forward as things happen."
                >
                    <Link href="/applications/new" className={buttonClasses("primary")}>
                        <PlusIcon className="size-4" /> Add your first application
                    </Link>
                </EmptyState>
            ) : (
                <>
                    <PipelineStrip stats={stats} params={params} />

                    {/* A plain GET form: no JavaScript needed. The URL becomes the filter. */}
                    <form action="/applications" method="get" role="search" className="flex flex-wrap items-end gap-3">
                        {params.status && <input type="hidden" name="status" value={params.status} />}

                        <div className="grid min-w-56 flex-1 gap-1.5">
                            <label htmlFor="q" className="sr-only">
                                Search company or role
                            </label>
                            <div className="relative">
                                <SearchIcon className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted" />
                                {/* key makes the box reset when the search changes from outside, such as "Clear filters" */}
                                <input
                                    key={params.q}
                                    id="q"
                                    name="q"
                                    type="search"
                                    defaultValue={params.q}
                                    placeholder="Search company or role"
                                    className="w-full rounded-xl border border-line-strong bg-surface py-3 pr-4 pl-11 placeholder:text-muted/70 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-forest"
                                />
                            </div>
                        </div>

                        <div className="grid gap-1.5">
                            <label htmlFor="sort" className="sr-only">
                                Sort by
                            </label>
                            <select
                                key={params.sort}
                                id="sort"
                                name="sort"
                                defaultValue={params.sort}
                                className="rounded-xl border border-line-strong bg-surface px-4 py-3 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-forest"
                            >
                                {SORTS.map((sort) => (
                                    <option key={sort.value} value={sort.value}>
                                        {sort.label}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <button type="submit" className={buttonClasses("secondary")}>
                            Apply
                        </button>
                        {filtered && (
                            <Link href="/applications" className={buttonClasses("ghost")}>
                                Clear filters
                            </Link>
                        )}
                    </form>

                    {data.length === 0 ? (
                        <EmptyState title="No matches" text="Nothing fits those filters. Try a different search or stage.">
                            <Link href="/applications" className={buttonClasses("secondary")}>
                                Clear filters
                            </Link>
                        </EmptyState>
                    ) : (
                        <div>
                            <ApplicationList items={data} />
                            <Pagination params={params} meta={meta} />
                        </div>
                    )}
                </>
            )}
        </div>
    )
}