"use client";

import Image from "next/image";
import { useCart } from "@/components/cart-provider";
import { Button, ButtonLink, Spinner } from "@/components/ui/button";
import { Drawer } from "@/components/ui/drawer";
import { EmptyState } from "@/components/ui/empty-state";
import { QtyStepper } from "@/components/ui/qty-stepper";
import { FreeShippingBar } from "@/components/free-shipping-bar";
import { GRIND_LABELS, ROAST_LABELS, formatEgp } from "@/lib/catalog";

export function CartDrawer() {
  const { cart, suggestions, loading, pendingKey, open, setOpen, setQty, add } = useCart();
  const items = cart?.items ?? [];
  const count = items.reduce((n, i) => n + i.qty, 0);

  return (
    <Drawer open={open} onClose={() => setOpen(false)} title="سلة المشتريات" side="end">
      <div className="flex justify-between items-center p-5 border-b border-ink/10 bg-forest text-cream">
        <h2 className="text-lg font-bold">السلة {count > 0 ? `(${count})` : ""}</h2>
        <Button variant="ghost" size="sm" onClick={() => setOpen(false)} aria-label="إغلاق السلة" className="text-cream hover:bg-cream/10">
          إغلاق
        </Button>
      </div>

      <div className="flex-1 overflow-y-auto p-5">
        {loading ? (
          <ul className="space-y-4" aria-hidden>
            {[0, 1, 2].map((i) => (
              <li key={i} className="flex gap-3">
                <div className="size-16 bg-ink/8 animate-pulse" />
                <div className="flex-1 space-y-2 pt-1">
                  <div className="h-4 w-2/3 bg-ink/8 animate-pulse" />
                  <div className="h-3 w-1/3 bg-ink/8 animate-pulse" />
                </div>
              </li>
            ))}
          </ul>
        ) : items.length === 0 ? (
          <EmptyState title="السلة لسه فاضية" body="ابدأ من التركي أو السنجل أوريجن.">
            <ButtonLink href="/shop" variant="secondary" onClick={() => setOpen(false)}>
              تصفّح المتجر
            </ButtonLink>
          </EmptyState>
        ) : (
          <ul className="space-y-5">
            {items.map((item) => {
              const key = `${item.sku}-${item.grind}-${item.roast ?? ""}`;
              const busy = pendingKey === key;
              return (
                <li key={key} className={`flex gap-3 ${busy ? "opacity-60" : ""}`}>
                  <div className="relative size-16 bg-paper shrink-0">
                    <Image src={item.images[0]} alt="" fill sizes="64px" className="object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold truncate">{item.name_ar}</p>
                    {item.grind || item.roast ? (
                      <p className="text-sm opacity-70">
                        {[item.roast_label || (item.roast ? ROAST_LABELS[item.roast] : ""), item.grind ? GRIND_LABELS[item.grind] ?? item.grind : ""]
                          .filter(Boolean)
                          .join(" · ")}
                      </p>
                    ) : null}
                    <div className="flex items-center gap-2 mt-2 text-sm">
                      <QtyStepper
                        size="sm"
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
                </li>
              );
            })}
          </ul>
        )}

        {suggestions.length > 0 && items.length > 0 ? (
          <div className="mt-10 border-t border-ink/10 pt-6">
            <h3 className="font-bold mb-4">كمّل الطلب</h3>
            <ul className="space-y-3">
              {suggestions.map((product) => {
                const key = `${product.sku}-${product.grind_options[0] ?? ""}`;
                return (
                  <li key={product.sku} className="flex gap-3 items-center">
                    <div className="relative size-12 bg-paper shrink-0">
                      <Image src={product.images[0]} alt="" fill sizes="48px" className="object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold truncate">{product.name_ar}</p>
                      <p className="text-sm opacity-70">{formatEgp(product.price)}</p>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      loading={pendingKey === key}
                      onClick={() => void add(product.sku, product.grind_options[0] ?? "", 1)}
                    >
                      أضف
                    </Button>
                  </li>
                );
              })}
            </ul>
          </div>
        ) : null}
      </div>

      {items.length > 0 ? (
        <div className="border-t border-ink/10 p-5 space-y-3">
          <FreeShippingBar subtotal={cart?.subtotal ?? 0} threshold={cart?.free_shipping_over ?? 0} />
          <div className="flex justify-between font-bold text-lg">
            <span>المجموع</span>
            <span>{formatEgp(cart?.subtotal ?? 0)}</span>
          </div>
          <ButtonLink href="/checkout" full size="lg" onClick={() => setOpen(false)}>
            إتمام الطلب
          </ButtonLink>
          <ButtonLink href="/cart" variant="ghost" full size="sm" onClick={() => setOpen(false)}>
            عرض السلة كاملة
          </ButtonLink>
        </div>
      ) : null}
      {pendingKey ? <span className="sr-only" role="status"><Spinner /> جاري التحديث</span> : null}
    </Drawer>
  );
}
