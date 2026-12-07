import type { SVGProps } from "react";

const base = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
} as const;

export const PlusIcon = (props: SVGProps<SVGSVGElement>) => (
    <svg {...base} {...props}><path d="M12 5v14M5 12h14" /></svg>
);
export const ArrowLeftIcon = (props: SVGProps<SVGSVGElement>) => (
    <svg {...base} {...props}><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
);
export const ExternalIcon = (props: SVGProps<SVGSVGElement>) => (
    <svg {...base} {...props}><path d="M7 17 17 7M8 7h9v9" /></svg>
);
export const PencilIcon = (props: SVGProps<SVGSVGElement>) => (
    <svg {...base} {...props}><path d="M4 20h4L19 9l-4-4L4 16v4ZM13 7l4 4" /></svg>
);
export const SearchIcon = (props: SVGProps<SVGSVGElement>) => (
    <svg {...base} {...props}><circle cx="11" cy="11" r="6" /><path d="m20 20-4-4" /></svg>
);
