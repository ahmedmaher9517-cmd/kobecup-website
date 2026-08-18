"use client";

import { useEffect, useState } from "react";
import { useCart } from "@/components/cart-provider";
import { useI18n } from "@/lib/i18n";

export function CartToast() {
  const { flash, setOpen } = useCart();
  const { locale } = useI18n();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!flash) return;
    setVisible(true);
    const timer = window.setTimeout(() => setVisible(false), 2400);
    return () => window.clearTimeout(timer);
  }, [flash]);

  if (!visible) return null;

  return (
    <div className="fixed top-24 inset-x-0 z-[60] flex justify-center pointer-events-none">
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="pointer-events-auto bg-forest text-cream px-4 py-2.5 text-sm font-semibold shadow-lg animate-fadeIn"
        role="status"
      >
        {locale === "en" ? "Added to cart" : "اتضاف للسلة"}
      </button>
    </div>
  );
}
