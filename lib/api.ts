import { redirect } from "next/navigation";
import { getToken } from "./session";
import type {
    Application,
    ApplicationInput,
    AuthResponse,
    HistoryEntry,
    ListResponse,
    Stats,
    User
} from "./types";


// The ONLY file that talks to the Express API

export class ApiError extends Error {
    status: number;
    details?: Record<string, string>;

    constructor(status: number, message: string, details?: Record<string, string>) {
        super(message);
        this.status = status;
        this.details = details;
    }
}

async function request<T>(path: string, init: RequestInit = {}, authenticated = true): Promise<T> {
    const baseURL = process.env.API_URL;
    if (!baseURL) throw new Error("API_URL is not set. Copy .env.example to .env.local and restart.");

    const headers = new Headers(init.headers);
    headers.set("Accept", "application/json");
    if (init.body) headers.set("Content-Type", "application/json");

    if (authenticated) {
        const token = await getToken();
        if (!token) redirect("/login");
        headers.set("Authorization", `Bearer ${token}`);
    }

    let res: Response;
    try {
        // A free-tier API that has been idle can take 30+ seconds to wake up
        res = await fetch(`${baseURL}${path}`, { ...init, headers, cache: "no-store", signal: AbortSignal.timeout(25_000) });
    } catch (error) {
        if (error instanceof Error && error.name === "TimeoutError") {
            throw new ApiError(504, "The server is waking up. Please try again in a few seconds.");
        }
        throw new ApiError(503, "Can't reach the server. Please try again in a moment.");
    }

    if (res.status === 204) return undefined as T;

    const data = await res.json().catch(() => null);

    if (!res.ok) {
        // An expired or invalid token
        if (res.status === 401 && authenticated) redirect("/logout");
        throw new ApiError(res.status, data?.error ?? "Something went wrong", data?.details);
    }
    return data as T;
}

const body = (val: unknown): RequestInit => ({ body: JSON.stringify(val) });

export const api = {
    register: (email: string, password: string) =>
        request<AuthResponse>("/api/auth/register", { method: "POST", ...body({ email, password }) }, false),
    login: (email: string, password: string) =>
        request<AuthResponse>("/api/auth/login", { method: "POST", ...body({ email, password }) }, false),
    me: () => request<User>("/api/auth/me"),

    list: (params: URLSearchParams) => request<ListResponse>(`/api/applications?${params.toString()}`),
    stats: () => request<Stats>("/api/applications/stats"),
    get: (id: string | number) => request<Application>(`/api/applications/${id}`),
    history: (id: string | number) => request<HistoryEntry[]>(`/api/applications/${id}/history`),
    create: (input: ApplicationInput) =>
        request<Application>("/api/applications", { method: "POST", ...body(input) }),
    update: (id: number, input: ApplicationInput) =>
        request<Application>(`/api/applications/${id}`, { method: "PUT", ...body(input) }),
    patch: (id: number, changes: Partial<ApplicationInput>) =>
        request<Application>(`/api/applications/${id}`, { method: "PATCH", ...body(changes) }),
    remove: (id: number) => request<void>(`/api/applications/${id}`, { method: "DELETE" }),
}


// so the token header, error handling and the "session expired" redirect live in one place.