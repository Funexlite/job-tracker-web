"use client";

import { useRef } from "react";
import SubmitButton from "./SubmitButton";
import { buttonClasses } from "./buttonStyles";

export default function DeleteDialog({ company, action }: { company: string; action: () => Promise<void> }) {
    const ref = useRef<HTMLDialogElement>(null);

    return (
        <>
            <button type="button" onClick={() => ref.current?.showModal()} className={buttonClasses("secondary")}>
                Delete
            </button>

            <dialog
                ref={ref}
                aria-labelledby="delete-title"
                onClick={(event) => {
                    if (event.target === ref.current) ref.current?.close(); // a click on the dimmed backdrop
                }}
                className="m-auto w-[min(26rem,calc(100%-2rem))] rounded-2xl p-0 text-ink backdrop:bg-ink/60"
            >
                <form action={action} className="grid gap-4 p-6">
                    <h2 id="delete-title" className="font-display text-xl font-semibold">
                        Delete this application?
                    </h2>
                    <p className="text-muted">
                        Your application to <strong className="text-ink">{company}</strong> and its history will be removed for
                        good.
                    </p>
                    <div className="mt-2 flex justify-end gap-3">
                        <button type="button" onClick={() => ref.current?.close()} className={buttonClasses("secondary")}>
                            Cancel
                        </button>
                        <SubmitButton variant="danger" pendingText="Deleting...">
                            Delete
                        </SubmitButton>
                    </div>
                </form>
            </dialog>
        </>
    );
}
