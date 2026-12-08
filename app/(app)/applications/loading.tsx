// Shown instantly while the page waits for the API
function Loading() {
    return (
        <div role="status" className="grid gap-8 motion-safe:animate-pulse">
            <span className="sr-only">Loading your applications</span>
            <div className="h-12 w-64 rounded-xl bg-line" />
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
                {Array.from({ length: 5 }).map((_, i) => (
                    <div key={i} className="h-24 rounded-2xl bg-line" />
                ))}
            </div>
            <div className="h-80 rounded-2xl bg-line" />
        </div>
    );
}

export default Loading