"use client";

import type { ReactNode } from "react";
import { useFormStatus } from "react-dom";
import { buttonClasses, type ButtonVariant } from "./buttonStyles";


export default function SubmitButton({
    children,
    pendingText = "Saving...",
    variant = "primary",
    className = "",
}: {
    children: ReactNode;
    pendingText?: string;
    variant?: ButtonVariant;
    className?: string;
}) {
    const { pending } = useFormStatus();
    return (
        <button type="submit" disabled={pending} className={buttonClasses(variant, className)}>
            {pending ? pendingText : children}
        </button>
    );
}
