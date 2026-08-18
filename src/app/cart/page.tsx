"use client";

import Image from "next/image";
import Link from "next/link";
import { AbandonBeacon } from "@/components/abandon-beacon";
import { useCart } from "@/components/cart-provider";
import { Button, ButtonLink } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { QtyStepper } from "@/components/ui/qty-stepper";
import { FreeShippingBar } from "@/components/free-shipping-bar";
import { GRIND_LABELS, ROAST_LABELS, formatEgp } from "@/lib/catalog";

export default function CartPage() {
  const { cart, suggestions, loading, pendingKey, setQty, add } = useCart();
  const items = cart?.items ?? [];

  return (
    <div className="px-4 md:px-6 py-10 md:py-12 max-w-4xl mx-auto">
      <AbandonBeacon />
      <h1 className="text-3xl font-bold mb-8">السلة</h1>

      {loading ? (
        <div className="space-y-4" role="status" aria-label="جاري تحميل السلة">
          {[0, 1].map((i) => (
            <div key={i} className="flex gap-4 bg-cream p-4">
              <div className="size-24 bg-ink/8 animate-pulse" />
              <div className="flex-1 space-y-3 pt-1">
                <div className="h-4 w-1/2 bg-ink/8 animate-pulse" />
                <div className="h-3 w-1/4 bg-ink/8 animate-pulse" />
              </div>
            </div>
          ))}
        </div>
      ) : items.length === 0 ? (
        <EmptyState title="السلة لسه فاضية" body="اختار قهوتك وابدأ الطلب.">
          <ButtonLink href="/shop">تصفّح المتجر</ButtonLink>
        </EmptyState>
      ) : (
        <div className="space-y-6">
          {items.map((item) => {
            const key = `${item.sku}-${item.grind}-${item.roast ?? ""}`;
            const busy = pendingKey === key;
            return (
              <div key={key} className={`flex gap-4 bg-cream p-4 ${busy ? "opacity-60" : ""}`}>
                <div className="relative size-24 shrink-0 bg-paper">
                  <Image src={item.images[0]} alt="" fill sizes="96px" className="object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <Link href={`/product/${item.slug}`} className="font-semibold hover:text-forest">
                    {item.name_ar}
                  </Link>
                  {item.grind || item.roast ? (
                    <p className="text-sm opacity-70">
                      {[item.roast_label || (item.roast ? ROAST_LABELS[item.roast] : ""), item.grind ? GRIND_LABELS[item.grind] ?? item.grind : ""]
                        .filter(Boolean)
                        .join(" · ")}
                    </p>
                  ) : null}
                  <div className="flex items-center gap-3 mt-3 text-sm">
                    <QtyStepper
                      value={item.qty}
                      onChange={(next) => void setQty(item.sku, item.grind, next, item.roast)}
                      min={0}
                      disabled={busy}
                      label={`كمية ${item.name_ar}`}
                    />
                    <button
                      onClick={() => void setQty(item.sku, item.grind, 0, item.roast)}
                      disabled={busy}
                      className="opacity-60 hover:opacity-100 underline underline-offset-4"
                    >
                      حذف
                    </button>
                    <span className="ms-auto font-semibold">{formatEgp(item.line_total)}</span>
                  </div>
                </div>
              </div>
            );
          })}

          <div className="border-t border-ink/15 pt-5 space-y-3">
            <FreeShippingBar subtotal={cart?.subtotal ?? 0} threshold={cart?.free_shipping_over ?? 0} />
            <div className="flex justify-between">
              <span>المنتجات</span>
              <span>{formatEgp(cart?.subtotal ?? 0)}</span>
            </div>
            <div className="flex justify-between">
              <span>الشحن</span>
              <span>{cart?.shipping === 0 ? "مجاني" : formatEgp(cart?.shipping ?? 0)}</span>
            </div>
            <div className="flex justify-between font-bold text-xl pt-2 border-t border-ink/10">
              <span>الإجمالي</span>
              <span>{formatEgp(cart?.total ?? 0)}</span>
            </div>
          </div>

          <ButtonLink href="/checkout" full size="lg">
            إتمام الطلب
          </ButtonLink>
          <ButtonLink href="/shop" variant="ghost" full size="sm">
            كمّل تسوّق
          </ButtonLink>
        </div>
      )}

      {suggestions.length > 0 && items.length > 0 ? (
        <section className="mt-16">
          <h2 className="text-xl font-bold mb-4">أضف مع الطلب</h2>
          <ul className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {suggestions.map((product) => {
              const key = `${product.sku}-${product.grind_options[0] ?? ""}`;
              return (
                <li key={product.sku} className="bg-cream p-4 flex flex-col gap-2">
                  <p className="font-semibold">{product.name_ar}</p>
                  <p className="text-sm opacity-70">{formatEgp(product.price)}</p>
                  <Button
                    variant="outline"
                    size="sm"
                    loading={pendingKey === key}
                    onClick={() => void add(product.sku, product.grind_options[0] ?? "", 1)}
                    className="mt-auto"
                  >
                    أضف للسلة
                  </Button>
                </li>
              );
            })}
          </ul>
        </section>
      ) : null}
    </div>
  );
}
