export function Steps({
  steps,
  current,
}: {
  steps: string[];
  current: number;
}) {
  return (
    <ol className="flex flex-wrap items-center gap-2 text-sm mb-8" aria-label="خطوات الطلب">
      {steps.map((label, index) => {
        const n = index + 1;
        const done = n < current;
        const active = n === current;
        return (
          <li key={label} className="flex items-center gap-2">
            {index > 0 ? (
              <span aria-hidden className="opacity-40">
                ←
              </span>
            ) : null}
            <span
              className={
                active ? "font-bold text-forest" : done ? "opacity-80" : "opacity-50"
              }
              aria-current={active ? "step" : undefined}
            >
              {n}. {label}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
