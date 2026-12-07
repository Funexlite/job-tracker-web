import { isStatus, type Status } from "./types";

// The filters live in the URL (?status=interview&q=acme&sort=company&page=2).
// This file turns that URL into clean values, and clean values back into a URL.

export const PAGE_SIZE = 10;

export const SORTS = [
    { value: "-appliedOn", label: "Newest applied" },
    { value: "appliedOn", label: "Oldest applied" },
    { value: "company", label: "Company A to Z" },
    { value: "-company", label: "Company Z to A" },
    { value: "-createdAt", label: "Recently added" },
] as const;

const DEFAULT_SORT = "-appliedOn";

export type RawParams = Record<string, string | string[] | undefined>;

export interface ListParams {
    status?: Status;
    q: string;
    sort: string;
    page: number;
}

const first = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value);

// unknown values quietly fall back to defaults instead of reaching the API
export function parseListParams(raw: RawParams): ListParams {
    const status = first(raw.status);
    const sort = first(raw.sort);
    const page = Number(first(raw.page));

    return {
        status: isStatus(status) ? status : undefined,
        q: (first(raw.q) ?? "").trim().slice(0, 100),
        sort: SORTS.find((s) => s.value === sort)?.value ?? DEFAULT_SORT,
        page: Number.isInteger(page) && page > 0 ? page : 1,
    };
}

// Defaults are left out, so the common case stays a clean "/applications"
export function buildHref(params: Partial<ListParams>): string {
    const search = new URLSearchParams();
    if (params.status) search.set("status", params.status);
    if (params.q) search.set("q", params.q);
    if (params.sort && params.sort !== DEFAULT_SORT) search.set("sort", params.sort);
    if (params.page && params.page > 1) search.set("page", String(params.page));
    const text = search.toString();
    return text ? `/applications?${text}` : "/applications";
}

export function toApiParams(params: ListParams): URLSearchParams {
    const search = new URLSearchParams({ sort: params.sort, page: String(params.page), limit: String(PAGE_SIZE) });
    if (params.status) search.set("status", params.status);
    if (params.q) search.set("q", params.q);
    return search;
}
