type Tone = "info" | "warn" | "danger" | "good";

const TONES: Record<Tone, string> = {
  info: "bg-cream border border-ink/15 text-ink",
  warn: "bg-amber/25 border border-amber text-ink",
  danger: "bg-red-900 text-cream border border-red-900",
  good: "bg-cream border border-forest text-ink",
};

export function Notice({
  tone = "info",
  children,
}: {
  tone?: Tone;
  children: React.ReactNode;
}) {
  return (
    <p role={tone === "danger" ? "alert" : undefined} className={`px-4 py-3 text-sm ${TONES[tone]}`}>
      {children}
    </p>
  );
}
