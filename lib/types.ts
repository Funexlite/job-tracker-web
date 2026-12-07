export const STATUSES = ["applied", "interview", "offer", "rejected"] as const;

export type Status = (typeof STATUSES)[number];

export const isStatus = (val: unknown): val is Status =>
    typeof val === "string" && (STATUSES as readonly string[]).includes(val);


export interface User {
    id: number;
    email: string;
    createdAt: string;
}

export interface AuthResponse {
    user: User;
    token: string;
}

export interface Application {
    id: number;
    company: string;
    role: string;
    link: string | null;
    status: Status;
    appliedOn: string;
    notes: string | null;
    createdAt: string;
    updatedAt: string;
}

// What the forms send
export interface ApplicationInput {
    company: string;
    role: string;
    link: string;
    status: Status;
    appliedOn: string | null; // null means "today", decided by the API
    notes: string;
}

export interface ListResponse {
    data: Application[];
    meta: { page: number; limit: number; total: number; totalPages: number };
}

export type Stats = Record<Status, number> & { total: number };

export interface HistoryEntry {
    status: Status;
    changedAt: string;
}

export type FieldErrors = Record<string, string>;

// What a Server Action hands back to its form: an error message, per-field errors, and the values
// the person typed; so a failed submit doesn't wipe the form
export type FormState =
    | { error?: string; errors?: FieldErrors; values?: Record<string, string> }
    | undefined;