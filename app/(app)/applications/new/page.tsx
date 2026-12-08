import type { Metadata } from "next";
import { createApplication } from "@/actions/applications";
import ApplicationForm from "@/components/ApplicationForm";

export const metadata: Metadata = { title: "New application" };

export default function NewApplicationPage() {
    return (
        <div className="grid max-w-2xl gap-8">
            <h1 className="font-display text-4xl font-semibold tracking-tight">New application</h1>
            <ApplicationForm
                action={createApplication}
                defaults={{ status: "applied" }}
                submitLabel="Save application"
                cancelHref="/applications"
            />
        </div>
    );
}