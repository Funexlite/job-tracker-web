export type ButtonVariant = "primary" | "secondary" | "danger" | "ghost" | "lime" | "onDark";

const base =
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 text-sm font-semibold transition-colors " +
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest " +
    "disabled:cursor-not-allowed disabled:opacity-60";

const variants: Record<ButtonVariant, string> = {
    primary: "bg-forest text-white hover:bg-forest-hover",
    secondary: "border border-line-strong bg-surface text-ink hover:bg-paper",
    danger: "bg-danger text-white hover:bg-danger-hover",
    ghost: "text-ink hover:bg-ink/5",
    // For the dark green screens
    lime: "bg-lime text-ink hover:bg-lime/85",
    onDark: "border border-white/25 text-white hover:bg-white/10",
};

// Plain function, so both <button> and <Link> can look like buttons
export function buttonClasses(variant: ButtonVariant = "primary", extra = ""): string {
  return `${base} ${variants[variant]} ${extra}`.trim();
}