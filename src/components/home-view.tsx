"use client";

import Image from "next/image";
import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";
import { ButtonLink } from "@/components/ui/button";
import { SocialLinks } from "@/components/social-links";
import { ApiDown } from "@/components/api-down";
import { HeroCarousel } from "@/components/hero-carousel";
import { ProductCard } from "@/components/product-card";
import { TestimonialsSection } from "@/components/testimonials-section";
import { IconRoast, IconTruck, IconWallet } from "@/components/ui/icons";
import { type CatalogProduct, type ProductReview, type SiteSettings, asset, shippingCopy } from "@/lib/catalog";
import { useI18n } from "@/lib/i18n";

const CATEGORY_IMAGES: Record<string, string> = {
  turkish: "/brand/cat-turkish.png",
  turkish_flavored: "/brand/cat-flavored.png",
  espresso: "/brand/cat-espresso.png",
  single_origin: "/brand/cat-single.png",
  instant: "/brand/cat-instant.png",
  cold_brew: "/brand/cat-coldbrew.png",
  bundle: "/brand/hero-mix.png",
};

function mixFeatured(products: CatalogProduct[]) {
  const order = ["bundle", "turkish", "espresso", "single_origin", "instant", "cold_brew", "turkish_flavored"];
  const picked: CatalogProduct[] = [];
  const used = new Set<string>();
  for (const cat of order) {
    const hit = products.find((item) => item.category === cat && !used.has(item.sku));
    if (hit) {
      picked.push(hit);
      used.add(hit.sku);
    }
  }
  for (const product of products) {
    if (picked.length >= 8) break;
    if (!used.has(product.sku)) {
      picked.push(product);
      used.add(product.sku);
    }
  }
  return picked;
}

export function HomeView({
  products,
  failed,
  settings,
  reviews = [],
}: {
  products: CatalogProduct[];
  failed: boolean;
  settings?: SiteSettings;
  reviews?: ProductReview[];
}) {
  const { t, locale } = useI18n();
  const copy = shippingCopy(locale, settings);
  const featured = mixFeatured(products);
  const categories = (Object.keys(t.categories) as Array<keyof typeof t.categories>).map((key) => ({
    key,
    label: t.categories[key],
    blurb: t.blurbs[key],
    image: CATEGORY_IMAGES[key],
    count: products.filter((p) => p.category === key).length,
  }));

  const show = (key: string) => settings?.sections?.[key] !== false;

  const promises = [
    { title: t.roastFresh, body: t.roastFreshBody, icon: IconRoast },
    { title: t.deliverEgypt, body: copy.deliver, icon: IconTruck },
    { title: t.payCod, body: t.payCodBody, icon: IconWallet },
  ];

  return (
    <div>
      {show("hero") ? (
      <HeroCarousel
        settings={settings}
        images={{
          hero_1: settings?.hero_1,
          hero_2: settings?.hero_2,
          hero_3: settings?.hero_3,
        }}
      />
      ) : null}

      {show("promises") ? (
      <section className="border-b border-ink/10 bg-paper">
        <div className="max-w-6xl mx-auto px-6 py-8 grid md:grid-cols-3 gap-6">
          {promises.map(({ title, body, icon: Icon }) => (
            <div key={title} className="flex gap-3">
              <span className="mt-0.5 text-forest shrink-0">
                <Icon />
              </span>
              <div>
                <p className="font-bold">{title}</p>
                <p className="text-sm opacity-70 mt-1">{body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      ) : null}

      <section className="px-6 py-12 max-w-6xl mx-auto">
        {show("categories") ? (
        <>
        <h2 className="text-2xl font-bold mb-5">{t.chooseType}</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-16">
          {categories.map((category) => (
            <Link
              key={category.key}
              href={`/shop?category=${category.key}`}
              className="group relative aspect-[16/9] overflow-hidden text-cream bg-paper border border-forest/10"
            >
              <Image
                src={asset(category.image)}
                alt=""
                fill
                sizes="(min-width: 768px) 33vw, 50vw"
                className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-forest/80 via-forest/30 to-transparent" />
              <span className="absolute inset-x-0 bottom-0 p-4">
                <span className="block font-bold text-lg">{category.label}</span>
                <span className="block text-sm text-cream/85 mt-0.5">{category.blurb}</span>
                {category.count > 0 ? (
                  <span className="block text-xs text-cream/70 mt-1">
                    {category.count} {t.productCount}
                  </span>
                ) : null}
              </span>
            </Link>
          ))}
        </div>
        </>
        ) : null}

        {show("bestsellers") ? (
        <>
        <div className="flex items-baseline justify-between mb-5">
          <h2 className="text-2xl font-bold">{t.bestsellers}</h2>
          <Link href="/shop" className="text-sm underline underline-offset-4 hover:text-forest">
            {t.seeAll}
          </Link>
        </div>
        {failed ? (
          <ApiDown />
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {featured.map((product, index) => (
              <ProductCard key={product.sku} product={product} priority={index < 4} />
            ))}
          </div>
        )}
        </>
        ) : null}

        <div className="grid sm:grid-cols-2 gap-3 mb-16">
          <Link href="/about" className="relative aspect-[16/9] overflow-hidden">
            <Image src={asset("/brand/editorial-roast.jpg")} alt="" fill sizes="50vw" className="object-cover" />
          </Link>
          <Link href="/shop?category=bundle" className="relative aspect-[16/9] overflow-hidden">
            <Image src={asset("/brand/editorial-pack.jpg")} alt="" fill sizes="50vw" className="object-cover" />
          </Link>
        </div>
      </section>

      {show("testimonials") && !failed ? <TestimonialsSection reviews={reviews} /> : null}

      {show("about") ? (
      <section className="bg-forest text-cream">
        <div className="max-w-3xl mx-auto px-6 py-14 text-center">
          <div className="flex justify-center mb-5">
            <BrandMark size="lg" />
          </div>
          <h2 className="text-2xl font-bold mb-3">{settings?.about_title || t.about}</h2>
          <p className="opacity-80 leading-8 mb-6 whitespace-pre-line">
            {settings?.about_body || copy.about}
          </p>
          <div className="flex flex-wrap gap-3 justify-center mb-6">
            <ButtonLink href="/about">{t.about}</ButtonLink>
            <ButtonLink href="/articles" variant="inverse">
              {t.articles}
            </ButtonLink>
            <ButtonLink href="/gallery" variant="inverse">
              {t.gallery}
            </ButtonLink>
          </div>
          <SocialLinks tone="onDark" className="justify-center" settings={settings} />
        </div>
      </section>
      ) : null}
    </div>
  );
}
