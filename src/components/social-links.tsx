import type { SiteSettings } from "@/lib/catalog";

export const SOCIAL = [
  { href: "https://www.instagram.com/kobecup_coffee/", label: "Instagram", glyph: "ig", key: "footer_instagram" },
  { href: "https://www.facebook.com/kobecupcoffee", label: "Facebook", glyph: "fb", key: "footer_facebook" },
  { href: "https://www.tiktok.com/@kobecup_coffee", label: "TikTok", glyph: "tt", key: "footer_tiktok" },
] as const;

function Glyph({ glyph }: { glyph: string }) {
  if (glyph === "ig") {
    return (
      <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="4" y="4" width="16" height="16" rx="5" />
        <circle cx="12" cy="12" r="3.5" />
        <circle cx="17.2" cy="6.8" r="0.8" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (glyph === "fb") {
    return (
      <svg viewBox="0 0 24 24" className="size-4" fill="currentColor">
        <path d="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H8v3h2v7h3v-7h3l1-3h-4V10c0-.6.4-1 1-1z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="size-4" fill="currentColor">
      <path d="M14 4c.4 2.4 1.6 4.2 4 5v3c-1.6-.1-3-.7-4-1.6V15c0 3.3-2.5 5.7-6.2 5.7-3.2 0-5.8-1.7-6.8-4.4l2.8-1.3c.5 1.6 1.9 2.7 4 2.7 1.8 0 3.2-1 3.2-3.2V4h3z" />
    </svg>
  );
}

export function SocialLinks({
  className = "",
  tone = "onDark",
  settings,
}: {
  className?: string;
  tone?: "onDark" | "onLight";
  settings?: Pick<SiteSettings, "footer_instagram" | "footer_facebook" | "footer_tiktok">;
}) {
  const icon =
    tone === "onLight"
      ? "size-8 border border-ink/20 hover:border-forest hover:text-forest flex items-center justify-center transition-colors"
      : "size-8 border border-cream/30 hover:border-amber hover:text-amber flex items-center justify-center transition-colors";
  return (
    <div className={`flex items-center gap-1.5 ${className}`}>
      {SOCIAL.map((item) => (
        <a
          key={item.label}
          href={settings?.[item.key] || item.href}
          target="_blank"
          rel="noreferrer"
          aria-label={item.label}
          className={icon}
        >
          <Glyph glyph={item.glyph} />
        </a>
      ))}
    </div>
  );
}
