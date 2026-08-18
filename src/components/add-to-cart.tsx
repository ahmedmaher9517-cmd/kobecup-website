"use client";

import { useState } from "react";
import { useCart } from "@/components/cart-provider";
import { FreeShippingBar } from "@/components/free-shipping-bar";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/field";
import { QtyStepper } from "@/components/ui/qty-stepper";
import { IconTruck, IconWallet, IconReturn } from "@/components/ui/icons";
import { GRIND_LABELS, ROAST_LABELS, FREE_SHIPPING_OVER, formatEgp } from "@/lib/catalog";
import { useI18n } from "@/lib/i18n";
import { track } from "@/lib/track";

export function AddToCart({
  sku,
  name,
  price,
  compareAt,
  grinds,
  roasts,
  stock,
}: {
  sku: string;
  name: string;
  price: number;
  compareAt?: number;
  grinds: string[];
  roasts?: string[];
  stock: number;
}) {
  const { add, cart } = useCart();
  const { t } = useI18n();
  const roastOptions = roasts ?? [];
  const [grind, setGrind] = useState(grinds[0] ?? "");
  const [roast, setRoast] = useState(roastOptions[1] ?? roastOptions[0] ?? "");
  const [qty, setQty] = useState(1);
  const [busy, setBusy] = useState(false);
  const soldOut = stock <= 0;
  const lineTotal = price * qty;
  const threshold = cart?.free_shipping_over ?? FREE_SHIPPING_OVER;
  const showCompare = Boolean(compareAt && compareAt > price);

  async function onAdd() {
    if (soldOut) return;
    setBusy(true);
    await add(sku, grind, qty, roast);
    track("add_to_cart", { button: "أضف للسلة" });
    setBusy(false);
  }

  return (
    <>
      <div className="mt-8 space-y-4">
        {roastOptions.length > 0 ? (
          <div className="space-y-1.5">
            <label htmlFor="roast" className="block text-sm font-semibold">
              {t.roast}
            </label>
            <Select id="roast" value={roast} onChange={(e) => setRoast(e.target.value)}>
              {roastOptions.map((option) => (
                <option key={option} value={option}>
                  {ROAST_LABELS[option] ?? option}
                </option>
              ))}
            </Select>
            <p className="text-sm opacity-65">{t.roastHint}</p>
          </div>
        ) : null}

        {grinds.length > 0 ? (
          <div className="space-y-1.5">
            <label htmlFor="grind" className="block text-sm font-semibold">
              درجة الطحن
            </label>
            <Select id="grind" value={grind} onChange={(e) => setGrind(e.target.value)}>
              {grinds.map((option) => (
                <option key={option} value={option}>
                  {GRIND_LABELS[option] ?? option}
                </option>
              ))}
            </Select>
            <p className="text-sm opacity-65">الطحن بيتعمل وقت الطلب ومش بيغيّر السعر.</p>
          </div>
        ) : null}

        <div className="flex items-center gap-4">
          <span className="text-sm font-semibold">الكمية</span>
          <QtyStepper
            value={qty}
            onChange={setQty}
            min={1}
            max={stock || 99}
            label="الكمية"
          />
        </div>

        <div className="flex items-baseline justify-between border-t border-ink/12 pt-4">
          <span className="text-sm font-semibold">الإجمالي</span>
          <span className="text-2xl font-bold">
            {showCompare ? (
              <span className="text-base font-normal line-through opacity-50 me-2">
                {formatEgp((compareAt ?? 0) * qty)}
              </span>
            ) : null}
            {formatEgp(lineTotal)}
          </span>
        </div>

        <FreeShippingBar subtotal={cart?.subtotal ?? 0} threshold={threshold} extra={soldOut ? 0 : lineTotal} />

        <Button onClick={() => void onAdd()} loading={busy} disabled={soldOut} full size="lg">
          {soldOut ? "نفد المخزون" : "أضف للسلة"}
        </Button>

        <ul className="text-sm space-y-2.5 pt-2">
          <li className="flex gap-2.5 items-start">
            <IconTruck className="size-4 mt-0.5 text-forest shrink-0" />
            <span className="opacity-80">التوصيل من 2 إلى 4 أيام عمل داخل مصر</span>
          </li>
          <li className="flex gap-2.5 items-start">
            <IconWallet className="size-4 mt-0.5 text-forest shrink-0" />
            <span className="opacity-80">الدفع عند الاستلام متاح</span>
          </li>
          <li className="flex gap-2.5 items-start">
            <IconReturn className="size-4 mt-0.5 text-forest shrink-0" />
            <span className="opacity-80">استرجاع أو استبدال خلال 48 ساعة لو الطلب وصل غلط أو تالف</span>
          </li>
        </ul>
      </div>

      <div className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-cream border-t border-ink/15 p-3 flex items-center gap-3 shadow-[0_-4px_16px_rgba(0,0,0,0.08)]">
        <div className="min-w-0">
          <p className="text-sm font-semibold truncate">{name}</p>
          <p className="text-sm">{formatEgp(lineTotal)}</p>
        </div>
        <Button
          onClick={() => void onAdd()}
          loading={busy}
          disabled={soldOut}
          className="ms-auto shrink-0"
        >
          {soldOut ? "نفد" : "أضف للسلة"}
        </Button>
      </div>
    </>
  );
}
