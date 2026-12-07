// A small staircase symbolizing your climb from "applied" to "offer"
export default function Logo({ className = "size-8" }: { className?: string }) {
    return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
            <rect width="32" height="32" rx="9" fill="#c8f169" />
            <path d="M8 23h6v-6h6v-6h4" fill="none" stroke="#0e1b17" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}