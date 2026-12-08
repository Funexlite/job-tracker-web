"use client";

import Link from "next/link";
import { useActionState } from "react";
import { STATUSES, type FormState } from "@/lib/types";
import { SelectField, TextareaField, TextField } from "./Fields";
import { statusLabel } from "./StatusBadge";
import SubmitButton from "./SubmitButton";
import { buttonClasses } from "./buttonStyles";

type Defaults = Partial<Record<"company" | "role" | "link" | "status" | "appliedOn" | "notes", string>>;

// Used for both new and edit page
export default function ApplicationForm({
    action,
    defaults,
    submitLabel,
    cancelHref,
}: {
    action: (state: FormState, formData: FormData) => Promise<FormState>;
    defaults?: Defaults;
    submitLabel: string;
    cancelHref: string;
}) {
    const [state, formAction] = useActionState(action, undefined);

    // After a failed submit, show what the person typed. Otherwise show the starting values.
    const value = (name: keyof Defaults) => state?.values?.[name] ?? defaults?.[name] ?? "";
    const error = (name: string) => state?.errors?.[name];

    return (
        // noValidate: the API is the single source of truth for the rules, and its messages show beside each field
        <form action={formAction} noValidate className="grid gap-5 rounded-2xl border border-line bg-surface p-6 sm:p-8">
            {state?.error && !state.errors && (
                <p role="alert" className="rounded-xl bg-rejected-tint px-4 py-3 text-sm font-medium text-rejected">
                    {state.error}
                </p>
            )}

            <div className="grid items-start gap-5 sm:grid-cols-2">
                <TextField label="Company" name="company" defaultValue={value("company")} error={error("company")} maxLength={120} />
                <TextField label="Role" name="role" defaultValue={value("role")} error={error("role")} maxLength={120} />
            </div>

            <TextField
                label="Link to the posting" name="link" type="url" inputMode="url" placeholder="https://"
                defaultValue={value("link")} error={error("link")}
            />

            <div className="grid items-start gap-5 sm:grid-cols-2">
                <SelectField label="Status" name="status" defaultValue={value("status") || "applied"} error={error("status")}>
                    {STATUSES.map((s) => (
                        <option key={s} value={s}>
                            {statusLabel(s)}
                        </option>
                    ))}
                </SelectField>
                <TextField
                    label="Date applied" name="appliedOn" type="date" hint="Leave empty for today."
                    defaultValue={value("appliedOn")} error={error("appliedOn")}
                />
            </div>

            <TextareaField
                label="Notes" name="notes" rows={6} maxLength={5000}
                hint="Contacts, salary, how the interview went, anything worth remembering."
                defaultValue={value("notes")} error={error("notes")}
            />

            <div className="flex flex-wrap gap-3 pt-2">
                <SubmitButton>{submitLabel}</SubmitButton>
                <Link href={cancelHref} className={buttonClasses("secondary")}>
                    Cancel
                </Link>
            </div>
        </form>
    );
}
