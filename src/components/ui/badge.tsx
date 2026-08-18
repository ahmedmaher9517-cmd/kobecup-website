type Tone = "neutral" | "warn" | "danger" | "good";

const TONES: Record<Tone, string> = {
  neutral: "bg-ink/8 text-ink",
  warn: "bg-amber text-ink",
  danger: "bg-red-900 text-cream",
  good: "bg-forest text-cream",
};

export function Badge({ tone = "neutral", children }: { tone?: Tone; children: React.ReactNode }) {
  return (
    <span className={`inline-block px-2 py-0.5 text-xs font-semibold ${TONES[tone]}`}>{children}</span>
  );
}
