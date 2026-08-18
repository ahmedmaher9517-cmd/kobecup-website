"use client";

import { WHATSAPP_URL } from "@/lib/catalog";
import { useI18n } from "@/lib/i18n";

export function WhatsAppIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden fill="currentColor">
      <path d="M19.05 4.91A9.82 9.82 0 0 0 12.04 2C6.55 2 2.08 6.45 2.08 11.94c0 1.76.46 3.48 1.34 5L2 22l5.2-1.36a10 10 0 0 0 4.84 1.23h.01c5.49 0 9.96-4.45 9.96-9.94a9.86 9.86 0 0 0-2.96-6.02Zm-7 15.24h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.08.8.82-3-.2-.31a8.16 8.16 0 0 1-1.26-4.37c0-4.54 3.72-8.24 8.3-8.24 2.22 0 4.3.86 5.86 2.42a8.18 8.18 0 0 1 2.43 5.84c0 4.54-3.73 8.24-8.38 8.24Zm4.6-6.17c-.25-.13-1.49-.73-1.72-.81-.23-.09-.4-.13-.57.12-.17.25-.65.81-.8.98-.15.17-.29.19-.54.06-.25-.13-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.15-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.09-.17.04-.31-.02-.44-.06-.12-.57-1.37-.78-1.88-.2-.48-.41-.42-.57-.42h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.12.17 1.77 2.7 4.29 3.79 2.52 1.08 2.52.72 2.97.68.45-.05 1.49-.61 1.7-1.2.21-.59.21-1.09.15-1.2-.06-.11-.23-.17-.48-.3Z" />
    </svg>
  );
}

export function WhatsAppHeaderLink() {
  const { t } = useI18n();
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.whatsapp}
      className="p-2 hover:text-amber transition-colors"
    >
      <WhatsAppIcon className="size-6" />
    </a>
  );
}

export function WhatsAppFloat() {
  const { t } = useI18n();
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.whatsapp}
      className="fixed bottom-20 md:bottom-6 start-4 z-40 flex items-center gap-2 bg-[#25D366] text-white px-3 py-2.5 shadow-lg hover:brightness-110"
    >
      <WhatsAppIcon className="size-6" />
      <span className="text-sm font-bold hidden sm:inline">{t.whatsapp}</span>
    </a>
  );
}
