"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { BrandLink } from "@/components/brand-mark";
import { useCart } from "@/components/cart-provider";
import { SearchBox } from "@/components/search-box";
import { SocialLinks } from "@/components/social-links";
import { Drawer } from "@/components/ui/drawer";
import { IconBasket } from "@/components/ui/icons";
import { WhatsAppHeaderLink } from "@/components/whatsapp-link";
import { FREE_SHIPPING_OVER, formatEgp } from "@/lib/catalog";
import { useI18n } from "@/lib/i18n";
import { CATEGORY_PACKS } from "@/lib/product-copy";

const CATEGORY_KEYS = [
  "turkish",
  "turkish_flavored",
  "espresso",
  "single_origin",
  "instant",
  "cold_brew",
  "bundle",
] as const;

export function Header() {
  const { cart, setOpen } = useCart();
  const { t } = useI18n();
  const [menu, setMenu] = useState(false);
  const [pulse, setPulse] = useState(false);
  const count = cart?.items.reduce((n, i) => n + i.qty, 0) ?? 0;
  const prevCount = useRef(count);

  useEffect(() => {
    if (count > prevCount.current) {
      setPulse(true);
      const timer = window.setTimeout(() => setPulse(false), 450);
      prevCount.current = count;
      return () => window.clearTimeout(timer);
    }
    prevCount.current = count;
  }, [count]);

  return (
    <header className="bg-forest text-cream sticky top-0 z-40">
      <p className="text-center text-sm py-2.5 bg-forest text-amber font-semibold border-b border-cream/15">
        {t.freeShipping} {formatEgp(cart?.free_shipping_over ?? FREE_SHIPPING_OVER)} · {t.taxIncluded}
      </p>

      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 md:gap-4 px-3 md:px-6 py-2.5 md:py-3">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMenu(true)}
            aria-label={t.menu}
            className="p-2 -m-2 hover:bg-cream/10 shrink-0"
          >
            <span aria-hidden className="block w-5 border-t-2 border-cream" />
            <span aria-hidden className="block w-5 border-t-2 border-cream mt-1.5" />
            <span aria-hidden className="block w-5 border-t-2 border-cream mt-1.5" />
          </button>
          <SocialLinks className="hidden md:flex" />
        </div>

        <BrandLink size="lg" />

        <div className="flex items-center justify-end gap-2 md:gap-3">
          <div className="hidden lg:block w-40">
            <SearchBox placeholder={t.searchPlaceholder} />
          </div>
          <LangToggle />
          <WhatsAppHeaderLink />
          <Link
            href="/account"
            className="hidden sm:inline text-xs md:text-sm shrink-0 hover:text-amber transition-colors"
          >
            {t.kobePoints}
          </Link>
          <button
            onClick={() => setOpen(true)}
            className="relative flex items-center justify-center size-11 bg-amber text-ink hover:bg-cream transition-colors"
            aria-label={`${t.cart}, ${count}`}
          >
            <IconBasket className="size-7" />
            <span
              className={`absolute -top-1 -end-1 min-w-5 h-5 px-1 bg-forest text-cream text-[11px] font-bold flex items-center justify-center ${pulse ? "animate-cart-pop" : ""}`}
            >
              {count}
            </span>
          </button>
        </div>
      </div>

      <nav aria-label={t.shop} className="hidden md:flex justify-center gap-7 text-sm pb-2.5">
        <Link href="/shop" className="hover:text-amber transition-colors">
          {t.shop}
        </Link>
        <Link href="/shop?category=turkish" className="hover:text-amber transition-colors">
          {t.turkish}
        </Link>
        <Link href="/shop?category=espresso" className="hover:text-amber transition-colors">
          {t.espresso}
        </Link>
        <Link href="/shop?category=single_origin" className="hover:text-amber transition-colors">
          {t.singleOrigin}
        </Link>
        <Link href="/shop?category=bundle" className="hover:text-amber transition-colors">
          {t.bundles}
        </Link>
        <Link href="/articles" className="hover:text-amber transition-colors">
          {t.articles}
        </Link>
        <Link href="/about" className="hover:text-amber transition-colors">
          {t.about}
        </Link>
        <Link href="/contact" className="hover:text-amber transition-colors">
          {t.contact}
        </Link>
      </nav>

      <div className="lg:hidden px-4 pb-3">
        <SearchBox placeholder={t.searchPlaceholder} />
      </div>

      <Drawer
        open={menu}
        onClose={() => setMenu(false)}
        title={t.menu}
        side="start"
        panelClassName="bg-gradient-to-b from-mint via-[#eaf6ee] to-leaf text-forest"
      >
        <div className="flex justify-between items-center px-5 py-4 border-b border-forest/10">
          <BrandLink size="sm" />
          <button
            onClick={() => setMenu(false)}
            aria-label={t.close}
            className="px-3 py-1.5 text-sm font-semibold hover:bg-forest/10"
          >
            {t.close}
          </button>
        </div>
        <nav className="flex-1 overflow-y-auto p-5 space-y-6">
          <div>
            <p className="text-xs tracking-[0.25em] uppercase opacity-60 mb-3">{t.shop}</p>
            <div className="grid grid-cols-1 gap-2">
              {CATEGORY_KEYS.map((key) => (
                <Link
                  key={key}
                  href={`/shop?category=${key}`}
                  onClick={() => setMenu(false)}
                  className="flex items-center gap-4 bg-cream/60 px-3 py-2.5 hover:bg-cream"
                >
                  <span className="relative size-14 shrink-0 overflow-hidden bg-cream">
                    <Image src={CATEGORY_PACKS[key]} alt="" fill sizes="56px" className="object-contain p-0.5" />
                  </span>
                  <span className="font-bold text-base">{t.categories[key]}</span>
                </Link>
              ))}
            </div>
          </div>

          <div className="space-y-1 pt-2">
            {[
              ["/shop", t.allProducts],
              ["/articles", t.articles],
              ["/gallery", t.gallery],
              ["/about", t.about],
              ["/contact", t.contact],
              ["/account", t.kobePoints],
              ["/cart", t.cart],
            ].map(([href, label]) => (
              <Link
                key={href}
                href={href}
                onClick={() => setMenu(false)}
                className="block py-3 px-1 border-b border-forest/10 font-semibold hover:text-forest"
              >
                {label}
              </Link>
            ))}
          </div>
          <div className="pt-2 pb-6">
            <SocialLinks tone="onLight" />
          </div>
        </nav>
      </Drawer>
    </header>
  );
}

function LangToggle() {
  const { t, toggle } = useI18n();
  return (
    <button
      onClick={toggle}
      aria-label={t.langAria}
      className="text-xs font-bold border border-amber text-amber px-2.5 py-1 hover:bg-amber hover:text-ink shrink-0"
    >
      {t.lang}
    </button>
  );
}
