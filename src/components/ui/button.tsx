import Link from "next/link";
import type { ComponentProps } from "react";

type Variant = "primary" | "secondary" | "outline" | "ghost" | "inverse";
type Size = "sm" | "md" | "lg";

  const BASE =
  "inline-flex items-center justify-center gap-2 font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest disabled:opacity-50 disabled:pointer-events-none";

const VARIANTS: Record<Variant, string> = {
  primary: "bg-amber text-ink hover:bg-amber/85 font-bold",
  secondary: "bg-forest text-cream hover:bg-forest/90",
  outline: "border border-ink/25 text-ink hover:bg-ink/5",
  ghost: "text-ink hover:bg-ink/5",
  inverse: "border border-cream/40 text-cream hover:bg-cream/10",
};

const SIZES: Record<Size, string> = {
  sm: "px-3 py-1.5 text-sm",
  md: "px-5 py-2.5",
  lg: "px-6 py-3.5 text-lg",
};

type StyleProps = {
  variant?: Variant;
  size?: Size;
  full?: boolean;
};

export function buttonClass({ variant = "primary", size = "md", full = false }: StyleProps = {}) {
  return [BASE, VARIANTS[variant], SIZES[size], full ? "w-full" : ""].join(" ");
}

export function Button({
  variant,
  size,
  full,
  loading,
  children,
  className = "",
  ...props
}: ComponentProps<"button"> & StyleProps & { loading?: boolean }) {
  return (
    <button
      {...props}
      disabled={props.disabled || loading}
      aria-busy={loading || undefined}
      className={`${buttonClass({ variant, size, full })} ${className}`}
    >
      {loading ? <Spinner /> : null}
      {children}
    </button>
  );
}

export function ButtonLink({
  variant,
  size,
  full,
  className = "",
  ...props
}: ComponentProps<typeof Link> & StyleProps) {
  return <Link {...props} className={`${buttonClass({ variant, size, full })} ${className}`} />;
}

export function Spinner({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={`inline-block size-4 border-2 border-current border-t-transparent rounded-full animate-spin ${className}`}
    />
  );
}
