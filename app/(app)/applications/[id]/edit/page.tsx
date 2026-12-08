import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { updateApplication } from "@/actions/applications";
import ApplicationForm from "@/components/ApplicationForm";
import { api, ApiError } from "@/lib/api";

export const metadata: Metadata = { title: "Edit application" };

export default async function EditApplicationPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;

    let app;
    try {
        app = await api.get(id);
    } catch (error) {
        if (error instanceof ApiError && (error.status === 404 || error.status === 400)) notFound();
        throw error;
    }

    return (
        <>
            <div className="grid max-w-2xl gap-8">
                <h1 className="font-display text-4xl font-semibold tracking-tight">Edit application</h1>
                <ApplicationForm
                    // .bind attaches the id
                    action={updateApplication.bind(null, app.id)}
                    defaults={{
                        company: app.company,
                        role: app.role,
                        link: app.link ?? "",
                        status: app.status,
                        appliedOn: app.appliedOn,
                        notes: app.notes ?? "",
                    }}
                    submitLabel="Save changes"
                    cancelHref={`/applications/${app.id}`}
                />
            </div>
        </>
    )
}