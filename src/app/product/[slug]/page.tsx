import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AddToCart } from "@/components/add-to-cart";
import { ProductCard } from "@/components/product-card";
import { ProductGallery } from "@/components/product-gallery";
import { Badge } from "@/components/ui/badge";
import {
  CATEGORY_LABELS,
  GRIND_LABELS,
  SITE_URL,
  fetchProduct,
  formatEgp,
  formatWeight,
  pdpOf,
} from "@/lib/catalog";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await fetchProduct(slug);
  if (!product) return { title: "المنتج غير موجود" };
  return {
    title: product.name_ar,
    description: product.description_ar.slice(0, 160),
    alternates: { canonical: `${SITE_URL}/product/${product.slug}` },
    openGraph: {
      title: product.name_ar,
      description: product.description_ar.slice(0, 160),
      images: product.images.slice(0, 1),
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await fetchProduct(slug);
  if (!product) notFound();
  const pdp = pdpOf(product);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name_ar,
    description: product.description_ar,
    sku: product.sku,
    image: product.images,
    offers: {
      "@type": "Offer",
      priceCurrency: "EGP",
      price: product.price,
      availability:
        product.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
    },
  };

  return (
    <div className="px-4 md:px-6 py-8 md:py-12 max-w-5xl mx-auto pb-28 md:pb-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <nav aria-label="مسار التصفح" className="text-sm opacity-70 mb-6 flex gap-2">
        <Link href="/" className="hover:text-forest">
          الرئيسية
        </Link>
        <span aria-hidden>/</span>
        <Link href={`/shop?category=${product.category}`} className="hover:text-forest">
          {CATEGORY_LABELS[product.category]}
        </Link>
      </nav>

      <div className="grid md:grid-cols-2 gap-8 md:gap-10">
        <ProductGallery
          images={product.images}
          alt={product.name_ar}
          captions={product.roast_captions}
          backSrc={product.back_image}
        />

        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <p className="text-sm opacity-70">{CATEGORY_LABELS[product.category]}</p>
            {pdp.badge ? <Badge tone="good">{pdp.badge}</Badge> : null}
            {product.stock <= 0 ? (
              <Badge tone="danger">نفد المخزون</Badge>
            ) : product.stock < 10 ? (
              <Badge tone="warn">آخر {product.stock} قطع</Badge>
            ) : null}
          </div>
          <h1 className="text-3xl font-bold mt-1">{product.name_ar}</h1>
          <p className="mt-1 opacity-70">{product.name_en}</p>
          <p className="text-3xl mt-4 font-bold">
            {product.compare_at_price && product.compare_at_price > product.price ? (
              <span className="text-lg font-normal line-through opacity-50 me-2">
                {formatEgp(product.compare_at_price)}
              </span>
            ) : null}
            {formatEgp(product.price)}
          </p>
          <p className="text-sm opacity-65">شامل الضريبة · {formatWeight(product.weight, product.unit)}</p>

          <dl className="mt-6 grid grid-cols-2 gap-4 text-sm border border-ink/12 p-4 bg-cream">
            <div>
              <dt className="opacity-60">الوزن</dt>
              <dd className="font-semibold">{formatWeight(product.weight, product.unit)}</dd>
            </div>
            <div>
              <dt className="opacity-60">الطحن المتاح</dt>
              <dd className="font-semibold">
                {product.grind_options.map((g) => GRIND_LABELS[g] ?? g).join(" · ") || "جاهز"}
              </dd>
            </div>
            <div>
              <dt className="opacity-60">التوفّر</dt>
              <dd className="font-semibold">{product.stock > 0 ? "متوفر" : "نفد"}</dd>
            </div>
            <div>
              <dt className="opacity-60">كود المنتج</dt>
              <dd className="font-semibold" dir="ltr">
                {product.sku}
              </dd>
            </div>
          </dl>

          <AddToCart
            sku={product.sku}
            name={product.name_ar}
            price={product.price}
            compareAt={product.compare_at_price}
            grinds={product.grind_options}
            roasts={product.roast_options}
            stock={product.stock}
          />

          <div className="mt-8 border-t border-ink/12 pt-6">
            <h2 className="font-bold mb-2">عن القهوة دي</h2>
            <p className="leading-8 whitespace-pre-line">{product.description_ar}</p>
            {pdp.show_english && product.description_en ? (
              <p className="leading-8 whitespace-pre-line mt-4 opacity-80 text-sm" dir="ltr">
                {product.description_en}
              </p>
            ) : null}
          </div>

          {pdp.sections.map((section) => (
            <div key={section.title} className="mt-8 border-t border-ink/12 pt-6">
              <h2 className="font-bold mb-2">{section.title}</h2>
              <p className="leading-8 whitespace-pre-line">{section.body}</p>
            </div>
          ))}

          {pdp.show_brew && product.brew_ar ? (
            <div className="mt-8 border-t border-ink/12 pt-6">
              <h2 className="font-bold mb-2">طريقة التحضير</h2>
              <p className="leading-8 whitespace-pre-line">{product.brew_ar}</p>
            </div>
          ) : null}

          {pdp.show_reviews ? (
          <p className="mt-8">
            <Link href={`/product/${product.slug}/reviews`} className="underline underline-offset-4 hover:text-forest">
              تقييمات المنتج · أرسل رأيك بفيديو أو كتابة
            </Link>
          </p>
          ) : null}
        </div>
      </div>

      {pdp.show_reviews ? (
      <section className="mt-16">
        <div className="flex items-baseline justify-between gap-4 mb-4">
          <h2 className="text-2xl font-bold">آراء المشترين</h2>
          <Link href={`/product/${product.slug}/reviews`} className="text-sm underline underline-offset-4 hover:text-forest">
            {product.reviews && product.reviews.length > 0 ? "كل التقييمات" : "أرسل رأيك"}
          </Link>
        </div>
        {product.reviews && product.reviews.length > 0 ? (
          <ul className="space-y-4">
            {product.reviews.slice(0, 3).map((review) => (
              <li key={review.id || `${review.sku}-${review.created_at}`} className="bg-cream p-4 border border-ink/10">
                <p className="text-amber" aria-label={`${review.rating} من 5`}>
                  {"★".repeat(review.rating)}
                  <span className="opacity-30">{"★".repeat(5 - review.rating)}</span>
                </p>
                {review.video_url ? (
                  <video className="mt-3 w-full aspect-video bg-ink/10" src={review.video_url} controls playsInline preload="metadata" />
                ) : null}
                {review.text ? <p className="mt-2">{review.text}</p> : null}
                <p className="text-sm opacity-60 mt-2">{review.name}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="opacity-70">لسه مفيش تقييمات على الباكت ده. شارك ذوقك بالكتابة أو بفيديو.</p>
        )}
      </section>
      ) : null}

      {pdp.show_related && product.related && product.related.length > 0 ? (
        <section className="mt-16">
          <h2 className="text-2xl font-bold mb-6">قد يعجبك كمان</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-5 md:gap-6">
            {product.related.map((related) => (
              <ProductCard key={related.sku} product={related} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
