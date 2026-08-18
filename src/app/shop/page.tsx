import Image from "next/image";
import Link from "next/link";
import { ApiDown } from "@/components/api-down";
import { ProductCard } from "@/components/product-card";
import { ShopNav } from "@/components/shop-nav";
import { ButtonLink } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { CATEGORY_LABELS, fetchProducts, fetchSettings, asset } from "@/lib/catalog";

type Params = { category?: string; q?: string; max_price?: string };

const SHOP_BANNERS: Record<string, string> = {
  turkish: "/brand/cat-turkish.png",
  turkish_flavored: "/brand/cat-flavored.png",
  espresso: "/brand/cat-espresso.png",
  single_origin: "/brand/cat-single.png",
  instant: "/brand/cat-instant.png",
  cold_brew: "/brand/cat-coldbrew.png",
  bundle: "/brand/hero-mix.png",
};

function buildHref(params: Params, patch: Partial<Params>) {
  const next = { ...params, ...patch };
  const query = new URLSearchParams();
  if (next.category) query.set("category", next.category);
  if (next.q) query.set("q", next.q);
  if (next.max_price) query.set("max_price", next.max_price);
  const qs = query.toString();
  return qs ? `/shop?${qs}` : "/shop";
}

export default async function ShopPage({ searchParams }: { searchParams: Promise<Params> }) {
  const params = await searchParams;
  let products: Awaited<ReturnType<typeof fetchProducts>> = [];
  let failed = false;
  try {
    products = await fetchProducts({
      category: params.category,
      q: params.q,
      maxPrice: params.max_price,
    });
  } catch {
    failed = true;
  }

  const settings = await fetchSettings();
  const rawBanner = params.category ? settings.category_banners[params.category] : undefined;
  const banner = params.category
    ? SHOP_BANNERS[params.category] ?? rawBanner
    : undefined;
  const categoryLabel = params.category ? (CATEGORY_LABELS[params.category] ?? params.category) : "المتجر";

  const activeFilters: Array<{ label: string; href: string }> = [];
  if (params.category) {
    activeFilters.push({
      label: CATEGORY_LABELS[params.category] ?? params.category,
      href: buildHref(params, { category: undefined }),
    });
  }
  if (params.max_price) {
    activeFilters.push({
      label: `حتى ${params.max_price} ج.م`,
      href: buildHref(params, { max_price: undefined }),
    });
  }
  if (params.q) {
    activeFilters.push({ label: `«${params.q}»`, href: buildHref(params, { q: undefined }) });
  }

  return (
    <div>
      {banner ? (
        <section className="relative overflow-hidden bg-paper text-forest aspect-[5/4] sm:aspect-[16/9] md:aspect-auto md:h-80">
          <Image
            src={asset(banner)}
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-[center_30%] md:object-center"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-paper/80 via-paper/30 to-transparent" />
          <div className="absolute inset-0 flex items-end">
            <div className="max-w-6xl mx-auto px-6 pb-8 w-full">
              <p className="text-sm tracking-[0.3em] uppercase text-forest/70 mb-2">Kobe Cup</p>
              <h1 className="text-4xl md:text-5xl font-bold">{categoryLabel}</h1>
            </div>
          </div>
        </section>
      ) : null}

      <div className="px-4 md:px-6 py-8 md:py-12 max-w-6xl mx-auto grid md:grid-cols-[220px_1fr] gap-8 md:gap-10">
        <ShopNav params={params} />

        <div>
          {banner ? null : <h1 className="text-3xl font-bold mb-2">المتجر</h1>}
          <p className="mb-4 opacity-70 text-sm">
            {failed ? "تعذّر التحميل" : `${products.length} منتج`}
          </p>

          {activeFilters.length > 0 ? (
            <div className="flex flex-wrap gap-2 mb-6">
              {activeFilters.map((filter) => (
                <Link
                  key={filter.label}
                  href={filter.href}
                  className="inline-flex items-center gap-2 bg-cream border border-ink/20 px-3 py-1.5 text-sm hover:border-forest"
                >
                  {filter.label}
                  <span aria-hidden>×</span>
                  <span className="sr-only">شيل الفلتر</span>
                </Link>
              ))}
              <Link href="/shop" className="px-3 py-1.5 text-sm underline underline-offset-4">
                امسح الكل
              </Link>
            </div>
          ) : null}

          {failed ? (
            <ApiDown />
          ) : products.length === 0 ? (
            <EmptyState title="مفيش منتجات مطابقة" body="جرّب تشيل بعض الفلاتر أو تدوّر بكلمة تانية.">
              <ButtonLink href="/shop" variant="outline">
                اعرض كل المنتجات
              </ButtonLink>
            </EmptyState>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-5 md:gap-6">
              {products.map((product, index) => (
                <ProductCard key={product.sku} product={product} priority={index < 3} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
