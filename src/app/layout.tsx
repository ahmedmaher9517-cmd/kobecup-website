import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import { CartDrawer } from "@/components/cart-drawer";
import { CartProvider } from "@/components/cart-provider";
import { CartToast } from "@/components/cart-toast";
import { Header } from "@/components/header";
import { SiteFooter } from "@/components/site-footer";
import { SiteSettingsProvider } from "@/components/site-settings";
import { TrackingPixels } from "@/components/tracking-pixels";
import { VisitBeacon } from "@/components/visit-beacon";
import { WhatsAppFloat } from "@/components/whatsapp-link";
import { CONTACT_EMAIL, CONTACT_PHONE, SITE_URL, WHATSAPP_URL, fetchSettings } from "@/lib/catalog";
import { LanguageProvider } from "@/lib/i18n";
import "./globals.css";

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const settings = await fetchSettings();
  return {
    metadataBase: new URL(SITE_URL),
    applicationName: "كوبي كاب",
    title: {
      default: "كوبي كاب",
      template: "%s | كوبي كاب",
    },
    description: "تركي 250 جم، سنجل أوريجن 200 جم، وإسبريسو — محمّصة كوبي كاب في مصر. شحن مجاني فوق 1,000 ج.م.",
    alternates: { canonical: "/" },
    verification: settings.google_site_verification
      ? { google: settings.google_site_verification }
      : undefined,
    openGraph: {
      title: "كوبي كاب",
      description: "تركي، إسبريسو، وسنجل أوريجن — محمّصة في مصر.",
      url: SITE_URL,
      images: ["/brand/logo.png"],
      locale: "ar_EG",
      siteName: "كوبي كاب",
    },
    twitter: {
      card: "summary_large_image",
      title: "كوبي كاب",
      description: "تركي، إسبريسو، وسنجل أوريجن — محمّصة في مصر.",
      images: ["/brand/logo.png"],
    },
  };
}

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const settings = await fetchSettings();
  const orgLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "كوبي كاب",
    url: SITE_URL,
    logo: `${SITE_URL}/brand/logo.png`,
    email: CONTACT_EMAIL,
    telephone: CONTACT_PHONE,
    sameAs: [
      settings.footer_instagram,
      settings.footer_facebook,
      settings.footer_tiktok,
      WHATSAPP_URL,
    ].filter(Boolean),
    address: { "@type": "PostalAddress", addressCountry: "EG" },
  };
  return (
    <html lang="ar" dir="rtl" className={`${cairo.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-paper text-ink">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgLd) }} />
        <LanguageProvider>
          <SiteSettingsProvider value={settings}>
          <CartProvider>
            <a
              href="#main"
              className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-amber focus:text-ink focus:px-4 focus:py-2"
            >
              Skip
            </a>
            <Header />
            <main id="main" className="flex-1">
              {children}
            </main>
            <SiteFooter />
            <WhatsAppFloat />
            <CartDrawer />
            <CartToast />
            <VisitBeacon />
          </CartProvider>
          <TrackingPixels gaId={settings.ga_measurement_id} pixelId={settings.meta_pixel_id} />
          </SiteSettingsProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
