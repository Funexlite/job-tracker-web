import Link from "next/link";
import { notFound } from "next/navigation";
import { deleteApplication } from "@/actions/applications";
import HistoryTimeline from "@/components/HistoryTimeline";
import { ArrowLeftIcon, ExternalIcon, PencilIcon } from "@/components/Icons";
import DeleteDialog from "@/components/DeleteDialog";
import { StatusBadge } from "@/components/StatusBadge";
import StatusChanger from "@/components/StatusChanger";
import { buttonClasses } from "@/components/buttonStyles";
import { api, ApiError } from "@/lib/api";
import { formatDate, formatDateTime, hostnameOf } from "@/lib/format";

async function load(id: string) {
    try {
        return await Promise.all([api.get(id), api.history(id)]);
    } catch (error) {
        // A missing id, or a nonsense one like abc, means "no such page"
        if (error instanceof ApiError && (error.status === 404 || error.status === 400)) notFound();
        throw error;
    }
}

export default async function ApplicationPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const [app, history] = await load(id);

    return (
        <>
            <div className="grid gap-8">
                <Link href="/applications" className="inline-flex items-center gap-2 text-sm text-muted hover:text-ink">
                    <ArrowLeftIcon className="size-4" /> All applications
                </Link>

                <header className="flex flex-wrap items-start justify-between gap-4">
                    <div className="min-w-0">
                        <h1 className="font-display text-4xl font-semibold tracking-tight wrap-anywhere">{app.company}</h1>
                        <p className="mt-1 text-lg text-muted wrap-anywhere">{app.role}</p>
                    </div>
                    <div className="flex gap-3">
                        <Link href={`/applications/${app.id}/edit`} className={buttonClasses("secondary")}>
                            <PencilIcon className="size-4" /> Edit
                        </Link>
                        <DeleteDialog company={app.company} action={deleteApplication.bind(null, app.id)} />
                    </div>
                </header>

                <div className="grid gap-6 lg:grid-cols-[1fr_20rem]">
                    <div className="grid content-start gap-6">
                        <section className="rounded-2xl border border-line bg-surface p-6" aria-label="Details">
                            <dl className="grid gap-5 sm:grid-cols-2">
                                <div>
                                    <dt className="text-sm text-muted">Applied on</dt>
                                    <dd className="mt-1 font-medium">{formatDate(app.appliedOn)}</dd>
                                </div>
                                <div>
                                    <dt className="text-sm text-muted">Posting</dt>
                                    <dd className="mt-1 font-medium">
                                        {app.link ? (
                                            <a
                                                href={app.link}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-1.5 text-forest underline underline-offset-4"
                                            >
                                                {hostnameOf(app.link)}
                                                <ExternalIcon className="size-4" />
                                                <span className="sr-only">(opens in a new tab)</span>
                                            </a>
                                        ) : (
                                            <span className="text-muted">No link saved</span>
                                        )}
                                    </dd>
                                </div>
                                <div>
                                    <dt className="text-sm text-muted">Added</dt>
                                    <dd className="mt-1">{formatDateTime(app.createdAt)}</dd>
                                </div>
                                <div>
                                    <dt className="text-sm text-muted">Last updated</dt>
                                    <dd className="mt-1">{formatDateTime(app.updatedAt)}</dd>
                                </div>
                            </dl>
                        </section>

                        <section className="rounded-2xl border border-line bg-surface p-6" aria-labelledby="notes-title">
                            <h2 id="notes-title" className="font-display text-xl font-semibold">
                                Notes
                            </h2>
                            {app.notes ? (
                                <p className="mt-3 whitespace-pre-wrap wrap-anywhere">{app.notes}</p>
                            ) : (
                                <p className="mt-3 text-muted">
                                    No notes yet.{" "}
                                    <Link href={`/applications/${app.id}/edit`} className="text-forest underline underline-offset-4">
                                        Add some
                                    </Link>
                                    .
                                </p>
                            )}
                        </section>
                    </div>

                    <div className="grid content-start gap-6">
                        <section className="rounded-2xl border border-line bg-surface p-6" aria-labelledby="status-title">
                            <h2 id="status-title" className="font-display text-xl font-semibold">
                                Status
                            </h2>
                            <div className="mt-3 mb-5">
                                <StatusBadge status={app.status} />
                            </div>
                            <StatusChanger id={app.id} current={app.status} />
                        </section>

                        <section className="rounded-2xl border border-line bg-surface p-6" aria-labelledby="history-title">
                            <h2 id="history-title" className="mb-4 font-display text-xl font-semibold">
                                History
                            </h2>
                            <HistoryTimeline entries={history} />
                        </section>
                    </div>
                </div>
            </div>
        </>
    )
}