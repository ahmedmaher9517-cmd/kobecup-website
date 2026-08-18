"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { apiUrl } from "@/lib/catalog";
import { useI18n } from "@/lib/i18n";

export function FooterNewsletter() {
  const { t } = useI18n();
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const contact = String(data.get("contact") ?? "").trim();
    if (!contact) return;
    setBusy(true);
    setError("");
    try {
      const res = await fetch(apiUrl("/api/v1/leads"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contact, source: "newsletter" }),
      });
      const payload = await res.json();
      if (!res.ok) {
        setError(typeof payload.detail === "string" ? payload.detail : "حاول تاني");
        return;
      }
      setSent(true);
    } catch {
      setError("حاول تاني بعد شوية");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <p className="font-bold mb-2">{t.newsletterTitle}</p>
      <p className="opacity-80 mb-3">{t.newsletterHint}</p>
      {sent ? (
        <p className="text-amber">{t.newsletterThanks}</p>
      ) : (
        <form onSubmit={(e) => void onSubmit(e)} className="flex gap-2">
          <input
            name="contact"
            required
            autoComplete="email"
            inputMode="email"
            placeholder={t.newsletterPlaceholder}
            aria-label={t.newsletterPlaceholder}
            className="block w-full bg-cream/10 border border-cream/30 px-3 py-2.5 text-cream placeholder:text-cream/50 focus:border-amber focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber"
          />
          <Button type="submit" className="shrink-0" loading={busy}>
            {t.newsletterCta}
          </Button>
        </form>
      )}
      {error ? <p className="text-sm text-amber mt-2">{error}</p> : null}
    </div>
  );
}
