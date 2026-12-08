import type { ComponentPropsWithoutRef, ReactNode } from "react";

const control =
    `w-full rounded-xl border border-line-strong bg-surface px-4 py-3 text-ink 
    placeholder:text-muted/70 focus-visible:outline-2 focus-visible:outline-offset-1 
    focus-visible:outline-forest aria-[invalid=true]:border-danger`.trim();

type Common = {
    label: string;
    name: string;
    error?: string;
    hint?: string
};

function Shell({ label, name, error, hint, children }: Common & { children: ReactNode }) {
    return (
        <div className="grid content-start gap-1.5">
            <label htmlFor={name} className="text-sm font-medium">
                {label}
            </label>
            {children}
            {hint && !error && (
                <p id={`${name}-hint`} className="text-sm text-muted">
                    {hint}
                </p>
            )}
            {error && (
                <p id={`${name}-error`} className="text-sm font-medium text-danger">
                    {error}
                </p>
            )}
        </div>
    )
}

const describedBy = (name: string, error?: string, hint?: string) =>
    error ? `${name}-error` : hint ? `${name}-hint` : undefined;



export function TextField(
    { label, name, error, hint, ...props }
        : Common & Omit<ComponentPropsWithoutRef<"input">, "name" | "id">) {
    return (
        <Shell label={label} name={name} error={error} hint={hint}>
            <input
                id={name} name={name} className={control}
                aria-invalid={error ? true : undefined} aria-describedby={describedBy(name, error, hint)}
                {...props}
            />
        </Shell>
    )
}

export function SelectField({
    label, name, error, hint, children, ...props
}: Common & Omit<ComponentPropsWithoutRef<"select">, "name" | "id">) {
    return (
        <Shell label={label} name={name} error={error} hint={hint}>
            <select
                id={name} name={name} className={control}
                aria-invalid={error ? true : undefined} aria-describedby={describedBy(name, error, hint)}
                {...props}
            >
                {children}
            </select>
        </Shell>
    );
}

export function TextareaField({
    label, name, error, hint, ...props
}: Common & Omit<ComponentPropsWithoutRef<"textarea">, "name" | "id">) {
    return (
        <Shell label={label} name={name} error={error} hint={hint}>
            <textarea
                id={name} name={name} className={control}
                aria-invalid={error ? true : undefined} aria-describedby={describedBy(name, error, hint)}
                {...props}
            />
        </Shell>
    );
}