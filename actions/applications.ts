"use server";


import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { api, ApiError } from "@/lib/api";
import { isStatus, type ApplicationInput, type FormState } from "@/lib/types";

function readForm(formData: FormData) {
    const text = (key: string) => String(formData.get(key) ?? "");
    const status = text("status");

    const input: ApplicationInput = {
        company: text("company"),
        role: text("role"),
        link: text("link"),
        status: isStatus(status) ? status : "applied",
        appliedOn: text("appliedOn") || null,
        notes: text("notes"),
    };
    const values = {
        company: input.company,
        role: input.role,
        link: input.link,
        status: input.status,
        appliedOn: text("appliedOn"),
        notes: input.notes,
    };
    return { input, values };
}

// API errors turn into form messages. Anything else, including redirects, is passed along.
function toFormState(error: unknown, values: Record<string, string>): FormState {
    if (error instanceof ApiError) return { error: error.message, errors: error.details, values };
    throw error;
}

export async function createApplication(_state: FormState, formData: FormData): Promise<FormState> {
    const { input, values } = readForm(formData);

    let id: number;
    try {
        id = (await api.create(input)).id;
    } catch (error) {
        return toFormState(error, values);
    }

    revalidatePath("/applications"); // the list and the counts are now out of date
    redirect(`/applications/${id}`);
}

// The id is attached with .bind() in the page, so the form itself only supplies (state, formData)
export async function updateApplication(id: number, _state: FormState, formData: FormData): Promise<FormState> {
    const { input, values } = readForm(formData);

    try {
        await api.update(id, input);
    } catch (error) {
        return toFormState(error, values);
    }

    revalidatePath("/applications");
    revalidatePath(`/applications/${id}`);
    redirect(`/applications/${id}`);
}

// uses PATCH: only the status is sent, nothing else can change by accident
export async function changeStatus(id: number, formData: FormData): Promise<void> {
    const status = formData.get("status");
    if (!isStatus(status)) return;

    await api.patch(id, { status });
    revalidatePath("/applications");
    revalidatePath(`/applications/${id}`);
}

export async function deleteApplication(id: number): Promise<void> {
    await api.remove(id);
    revalidatePath("/applications");
    redirect("/applications");
}