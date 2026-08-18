export function QtyStepper({
  value,
  onChange,
  min = 0,
  max,
  disabled,
  label,
  size = "md",
}: {
  value: number;
  onChange: (next: number) => void;
  min?: number;
  max?: number;
  disabled?: boolean;
  label: string;
  size?: "sm" | "md";
}) {
  const pad = size === "sm" ? "px-2.5 py-1" : "px-3 py-1.5";
  return (
    <div className="inline-flex items-center border border-ink/25">
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={disabled || value <= min}
        aria-label={`قلّل ${label}`}
        className={`${pad} hover:bg-ink/5 disabled:opacity-40`}
      >
        −
      </button>
      <span className="px-3 tabular-nums min-w-8 text-center" aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(max === undefined ? value + 1 : Math.min(max, value + 1))}
        disabled={disabled || (max !== undefined && value >= max)}
        aria-label={`زوّد ${label}`}
        className={`${pad} hover:bg-ink/5 disabled:opacity-40`}
      >
        +
      </button>
    </div>
  );
}
