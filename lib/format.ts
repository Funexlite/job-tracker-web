// "2026-11-20" -> "Nov 20, 2026". Built from its parts, so the day never shifts with timezones.
export function formatDate(iso: string): string {
    const [year, month, day] = iso.split("-").map(Number);
    return new Date(year, month - 1, day).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
    });
}

export function formatDateTime(timestamp: string): string {
    const text = new Date(timestamp).toLocaleString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit",
        timeZone: "UTC",
    });
    return `${text} UTC`;
}

// "https://www.example.com/jobs/1" -> "example.com". Falls back to the raw text if it isn't a valid URL.
export function hostnameOf(url: string): string {
    try {
        return new URL(url).hostname.replace(/^www\./, "");
    } catch {
        return url;
    }
}
