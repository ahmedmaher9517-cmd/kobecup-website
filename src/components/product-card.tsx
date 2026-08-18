"use client";

import Link from "next/link";
import { useState } from "react";
import { PackShot } from "@/components/pack-shot";
import { useCart } from "@/components/cart-provider";
import { Badge } from "@/components/ui/badge";
import { formatEgp, formatWeight, type CatalogProduct } from "@/lib/catalog";
import { useI18n } from "@/lib/i18n";

export function ProductCard({
  product,
  priority = false,
}: {
  product: CatalogProduct;
  priority?: boolean;
}) {
  const { locale, t } = useI18n();
  const { add } = useCart();
  const [busy, setBusy] = useState(false);
  const soldOut = product.stock <= 0;
  const low = !soldOut && product.stock < 10;
  const name = locale === "en" ? product.name_en : product.name_ar;
  const category =
    t.categories[product.category as keyof typeof t.categories] ?? product.category;
  const href = `/product/${product.slug}`;

  async function quickAdd() {
    if (soldOut || busy) return;
    setBusy(true);
    await add(product.sku, product.grind_options[0] ?? "", 1, product.roast_options?.[1] ?? product.roast_options?.[0] ?? "");
    setBusy(false);
  }

  return (
    <div className="group">
      <div className={`relative ${soldOut ? "opacity-55" : ""}`}>
        <PackShot
          src={product.images[0]}
          alt={name}
          href={href}
          backSrc={product.back_image}
          priority={priority}
          className="shadow-sm transition-all duration-300 group-hover:shadow-lg group-hover:-translate-y-1"
        />
        {soldOut ? null : (
          <button
            type="button"
            onClick={() => void quickAdd()}
            disabled={busy}
            aria-label={locale === "en" ? `Add ${name} to cart` : `أضف ${name} للسلة`}
            className="absolute bottom-2 start-2 z-10 h-8 px-2.5 flex items-center bg-amber text-ink text-[10px] font-bold tracking-wide hover:bg-amber/85 transition-opacity opacity-100 md:opacity-0 md:group-hover:opacity-100 focus-visible:opacity-100 disabled:opacity-60"
          >
            {busy ? "…" : locale === "en" ? "+ Add" : "+ أضف"}
          </button>
        )}
      </div>
      {soldOut ? (
        <span className="block mt-2">
          <Badge tone="danger">{locale === "en" ? "Sold out" : "نفد المخزون"}</Badge>
        </span>
      ) : low ? (
        <span className="block mt-2">
          <Badge tone="warn">
            {locale === "en" ? `Last ${product.stock}` : `آخر ${product.stock} قطع`}
          </Badge>
        </span>
      ) : null}
      <Link href={href} className="block">
        <h2 className="mt-3 font-semibold leading-snug group-hover:text-forest">{name}</h2>
      </Link>
      <p className="text-sm opacity-70">
        {category} · {formatWeight(product.weight, product.unit)}
      </p>
      <p className="mt-1 font-semibold">
        {product.compare_at_price && product.compare_at_price > product.price ? (
          <span className="text-sm font-normal line-through opacity-50 me-2">
            {formatEgp(product.compare_at_price)}
          </span>
        ) : null}
        {formatEgp(product.price)}
      </p>
    </div>
  );
}
