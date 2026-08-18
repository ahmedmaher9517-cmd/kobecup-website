"use client";

import { formatEgp } from "@/lib/catalog";
import { useI18n } from "@/lib/i18n";

export function FreeShippingBar({
  subtotal,
  threshold,
  extra = 0,
}: {
  subtotal: number;
  threshold: number;
  extra?: number;
}) {
  const { locale } = useI18n();
  const projected = Math.max(0, subtotal + extra);
  const remaining = Math.max(0, threshold - projected);
  const progress = threshold > 0 ? Math.min(100, (projected / threshold) * 100) : 0;
  const unlocked = remaining <= 0 && projected > 0;
  const empty = projected <= 0;

  const label = empty
    ? locale === "en"
      ? `Free shipping on orders over ${formatEgp(threshold)}`
      : `شحن مجاني للطلبات فوق ${formatEgp(threshold)}`
    : unlocked
      ? locale === "en"
        ? "Free shipping on this order"
        : "الشحن مجاني على الطلب ده"
      : locale === "en"
        ? `${formatEgp(remaining)} left for free shipping`
        : `باقي ${formatEgp(remaining)} على الشحن المجاني`;

  return (
    <div>
      <div className="h-1.5 bg-ink/10" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress)} aria-label={label}>
        <div className="h-full bg-amber transition-all duration-300" style={{ width: `${progress}%` }} />
      </div>
      <p className="text-sm mt-2">{label}</p>
    </div>
  );
}
