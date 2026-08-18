"use client";

import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";
import { FooterNewsletter } from "@/components/footer-newsletter";
import { SocialLinks } from "@/components/social-links";
import { WhatsAppIcon } from "@/components/whatsapp-link";
import { useSiteSettings } from "@/components/site-settings";
import { CONTACT_EMAIL, CONTACT_PHONE, DEFAULT_SETTINGS, WHATSAPP_URL } from "@/lib/catalog";
import { useI18n } from "@/lib/i18n";

export function SiteFooter() {
  const { t } = useI18n();
  const settings = useSiteSettings();
  const offers =
    settings.footer_offers?.filter((item) => item.trim()).length > 0
      ? settings.footer_offers.filter((item) => item.trim())
      : DEFAULT_SETTINGS.footer_offers;
  const loop = offers.length > 1 ? [...offers, ...offers] : offers;

  return (
    <footer className="mt-16 text-sm">
      <div className="footer-ticker bg-paper border-t border-ink/10 overflow-hidden">
        <div className={`footer-ticker-track py-4 ${offers.length > 1 ? "" : "justify-center w-full"}`}>
          {loop.map((offer, index) => (
            <span key={`${offer}-${index}`} className="inline-flex items-center gap-3 px-6 font-semibold whitespace-nowrap">
              <span className="text-amber" aria-hidden>
                ●
              </span>
              {offer}
            </span>
          ))}
        </div>
      </div>
      <div className="bg-forest text-cream px-6 py-12">
        <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-8">
          <div>
            <BrandMark size="md" />
            <p className="font-bold text-lg mt-3">{t.brand}</p>
            <p className="opacity-80 mt-2">{t.footerTag}</p>
            <a
              href={`mailto:${settings.footer_email || CONTACT_EMAIL}`}
              className="block mt-2 opacity-80 hover:text-amber"
              dir="ltr"
            >
              {settings.footer_email || CONTACT_EMAIL}
            </a>
            <a
              href={`tel:${settings.footer_phone || CONTACT_PHONE}`}
              className="block mt-1 opacity-80 hover:text-amber"
              dir="ltr"
            >
              {settings.footer_phone || CONTACT_PHONE}
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-3 hover:text-amber"
            >
              <WhatsAppIcon className="size-4" />
              {t.whatsapp}
            </a>
            <SocialLinks className="mt-4" settings={settings} />
          </div>
          <nav aria-label="shop" className="space-y-2">
            <Link href="/shop" className="block hover:text-amber transition-colors">
              {t.shop}
            </Link>
            <Link href="/reviews" className="block hover:text-amber transition-colors">
              آراء الناس
            </Link>
            <Link href="/articles" className="block hover:text-amber transition-colors">
              {t.articles}
            </Link>
            <Link href="/gallery" className="block hover:text-amber transition-colors">
              {t.gallery}
            </Link>
            <Link href="/about" className="block hover:text-amber transition-colors">
              {t.about}
            </Link>
            <Link href="/contact" className="block hover:text-amber transition-colors">
              {t.contact}
            </Link>
          </nav>
          <nav aria-label="legal" className="space-y-2">
            <Link href="/legal/privacy" className="block hover:text-amber transition-colors">
              {t.privacy}
            </Link>
            <Link href="/legal/terms" className="block hover:text-amber transition-colors">
              {t.terms}
            </Link>
            <Link href="/legal/returns" className="block hover:text-amber transition-colors">
              {t.returns}
            </Link>
          </nav>
          <FooterNewsletter />
        </div>
      </div>
    </footer>
  );
}
