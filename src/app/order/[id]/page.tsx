"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Button, ButtonLink, buttonClass } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Notice } from "@/components/ui/notice";
import { GRIND_LABELS, apiUrl, formatEgp, storeImage, type CatalogProduct } from "@/lib/catalog";
import { formatStoredAddress, type StoredAddress } from "@/lib/egypt-address";

type Order = {
  id: string;
  status: string;
  total: number;
  subtotal: number;
  shipping: number;
  discount: number;
  points_value?: number;
  payment_method: string;
  payment_url?: string;
  courier?: string;
  tracking_number?: string;
  tracking_url?: string;
  address?: StoredAddress;
  items: Array<{
    sku: string;
    name_ar: string;
    qty: number;
    grind: string;
    line_total: number;
    images?: string[];
  }>;
};

const STATUS_LABELS: Record<string, string> = {
  pending: "قيد المراجعة",
  payment_pending: "في انتظار الدفع",
  paid: "تم تأكيد الطلب",
  fulfilled: "تم الشحن",
  delivered: "تم التسليم",
  cancelled: "ملغي",
  refunded: "تم الاسترداد",
};

const PAYMENT_LABELS: Record<string, string> = {
  cod: "الدفع عند الاستلام",
  paymob_card: "بطاقة بنكية",
  paymob_wallet: "محفظة إلكترونية",
  paymob_valu: "تقسيط فاليو",
};

const COURIER_LABELS: Record<string, string> = {
  bosta: "بوسطة",
  aramex: "أرامكس",
};

export default function OrderPage() {
  const params = useParams<{ id: string }>();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [upsells, setUpsells] = useState<CatalogProduct[]>([]);
  const [busySku, setBusySku] = useState("");
  const [msg, setMsg] = useState("");

  useEffect(() => {
    void fetch(apiUrl(`/api/v1/orders/${params.id}`))
      .then((r) => (r.ok ? r.json() : null))
      .then(setOrder)
      .finally(() => setLoading(false));
    void fetch(apiUrl("/api/v1/products?category=cold_brew"))
      .then((r) => r.json())
      .then((d: { products: CatalogProduct[] }) => setUpsells(d.products.slice(0, 2)))
      .catch(() => setUpsells([]));
  }, [params.id]);

  async function upsell(sku: string, grind: string) {
    setBusySku(sku);
    const token = localStorage.getItem("kobecup_token");
    const res = await fetch(apiUrl("/api/v1/checkout/upsell"), {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify({ order_id: params.id, sku, grind, qty: 1 }),
    });
    const data = await res.json();
    setBusySku("");
    if (res.ok) {
      setOrder(data.order);
      setMsg("اتضاف للطلب");
    } else {
      setMsg("مش قادرين نضيفه دلوقتي");
    }
  }

  if (loading) {
    return (
      <div className="px-6 py-16 max-w-5xl mx-auto space-y-4" role="status" aria-label="جاري التحميل">
        <div className="h-8 w-2/3 bg-ink/8 animate-pulse" />
        <div className="h-4 w-1/3 bg-ink/8 animate-pulse" />
        <div className="h-48 bg-ink/8 animate-pulse" />
      </div>
    );
  }

  if (!order) {
    return (
      <div className="px-6 py-20 max-w-lg mx-auto">
        <EmptyState title="الطلب مش موجود">
          <ButtonLink href="/shop">رجوع للمتجر</ButtonLink>
        </EmptyState>
      </div>
    );
  }

  const firstName = (order.address?.name || "").trim().split(/\s+/)[0];
  const addressLines = formatStoredAddress(order.address);
  const confirmed = order.status !== "cancelled" && order.status !== "refunded";

  return (
    <div className="bg-[#f6f1e8]">
      <div className="px-4 md:px-6 py-8 md:py-12 max-w-5xl mx-auto grid lg:grid-cols-[1.15fr_0.85fr] gap-8 lg:gap-12 items-start">
        <div>
          <div className="flex items-start gap-4">
            <span className="mt-1 flex size-12 shrink-0 items-center justify-center rounded-full border-2 border-forest text-forest text-2xl">
              ✓
            </span>
            <div>
              <p className="text-sm opacity-60">طلب رقم {order.id}</p>
              <h1 className="text-3xl font-bold mt-1">
                {firstName ? `شكرًا يا ${firstName}` : "شكرًا لطلبك"}
              </h1>
            </div>
          </div>

          <div className="mt-8 bg-cream border border-ink/10 p-5 md:p-6 space-y-3">
            <h2 className="text-xl font-bold">
              {confirmed ? "تم تأكيد طلبك" : STATUS_LABELS[order.status] ?? order.status}
            </h2>
            <p className="text-sm leading-7 opacity-80">
              هنتواصل معاك على الرقم{" "}
              <span dir="ltr" className="font-semibold">
                {order.address?.phone}
              </span>{" "}
              لتأكيد التوصيل.
              {order.address?.email ? " وكمان هنبعت تفاصيل الطلب على الإيميل." : ""}
            </p>
            {order.tracking_number ? (
              <p className="text-sm">
                رقم التتبع:{" "}
                {order.tracking_url ? (
                  <a href={order.tracking_url} className="underline underline-offset-4" dir="ltr">
                    {order.tracking_number}
                  </a>
                ) : (
                  <strong dir="ltr">{order.tracking_number}</strong>
                )}
              </p>
            ) : (
              <p className="text-sm opacity-70">رقم التتبع هيظهر هنا أول ما الشحنة تتحرك.</p>
            )}
          </div>

          {order.status === "payment_pending" ? (
            <div className="mt-5 space-y-3">
              <Notice tone="warn">كمّل الدفع عشان يتأكد الطلب ويتسجل الشحن.</Notice>
              {order.payment_url ? (
                <a href={order.payment_url} className={buttonClass({ variant: "secondary", full: true })}>
                  كمّل الدفع
                </a>
              ) : null}
            </div>
          ) : null}

          <div className="mt-8 bg-cream border border-ink/10 p-5 md:p-6">
            <h2 className="text-xl font-bold mb-5">بيانات العميل</h2>
            <div className="grid sm:grid-cols-2 gap-6 text-sm leading-7">
              <div>
                <p className="font-bold mb-1">التواصل</p>
                {order.address?.email ? <p>{order.address.email}</p> : null}
                {order.address?.phone ? (
                  <p dir="ltr" className="text-start">
                    {order.address.phone}
                  </p>
                ) : null}
              </div>
              <div>
                <p className="font-bold mb-1">عنوان الشحن</p>
                {addressLines.length > 0 ? (
                  addressLines.map((line) => <p key={line}>{line}</p>)
                ) : (
                  <p className="opacity-60">العنوان غير متوفر</p>
                )}
                <p>مصر</p>
              </div>
              <div>
                <p className="font-bold mb-1">طريقة الشحن</p>
                <p>{COURIER_LABELS[order.courier ?? ""] ?? order.courier ?? "شحن داخل مصر"}</p>
                <p className="opacity-70">من 2 إلى 4 أيام عمل</p>
              </div>
              <div>
                <p className="font-bold mb-1">طريقة الدفع</p>
                <p>
                  {PAYMENT_LABELS[order.payment_method] ?? order.payment_method} — {formatEgp(order.total)}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8">
            <ButtonLink href="/shop" variant="secondary">
              كمّل تسوّق
            </ButtonLink>
            <ButtonLink href="/account" variant="ghost" className="ms-3">
              طلباتي
            </ButtonLink>
          </div>
        </div>

        <aside className="lg:sticky lg:top-28">
          <div className="bg-cream border border-ink/10 p-5 md:p-6">
            <h2 className="font-bold mb-4">ملخص الطلب</h2>
            <ul className="space-y-4">
              {order.items.map((item) => {
                const src = item.images?.[0] ? storeImage(item.images[0]) : "";
                return (
                  <li key={`${item.sku}-${item.grind}`} className="flex gap-3 text-sm">
                    <div className="relative size-16 shrink-0 border border-ink/10 bg-paper">
                      {src ? (
                        <Image src={src} alt="" fill sizes="64px" className="object-contain p-1" />
                      ) : null}
                      <span className="absolute -top-2 -start-2 min-w-5 h-5 px-1 rounded-full bg-ink text-cream text-[11px] font-bold flex items-center justify-center">
                        {item.qty}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold leading-5">{item.name_ar}</p>
                      {item.grind ? (
                        <p className="opacity-65 mt-0.5">{GRIND_LABELS[item.grind] ?? item.grind}</p>
                      ) : null}
                    </div>
                    <span className="shrink-0">{formatEgp(item.line_total)}</span>
                  </li>
                );
              })}
            </ul>
            <div className="mt-5 pt-4 border-t border-ink/10 space-y-1.5 text-sm">
              <div className="flex justify-between">
                <span>المجموع الفرعي</span>
                <span>{formatEgp(order.subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span>الشحن</span>
                <span>{order.shipping === 0 ? "مجاني" : formatEgp(order.shipping)}</span>
              </div>
              {order.discount > 0 ? (
                <div className="flex justify-between text-forest">
                  <span>الخصم</span>
                  <span>− {formatEgp(order.discount)}</span>
                </div>
              ) : null}
              {(order.points_value ?? 0) > 0 ? (
                <div className="flex justify-between text-forest">
                  <span>كوبي بوينتس</span>
                  <span>− {formatEgp(order.points_value ?? 0)}</span>
                </div>
              ) : null}
              <div className="flex justify-between font-bold text-lg pt-3 border-t border-ink/10">
                <span>الإجمالي</span>
                <span>{formatEgp(order.total)}</span>
              </div>
            </div>
          </div>

          {upsells.length > 0 ? (
            <div className="mt-5 bg-cream border border-ink/10 p-5">
              <h2 className="font-bold mb-1">ضيف كولد برو للطلب؟</h2>
              <p className="text-sm opacity-70 mb-4">هيتشحن مع نفس الطلب من غير شحن إضافي.</p>
              {msg ? <p className="text-sm mb-3">{msg}</p> : null}
              <ul className="space-y-3">
                {upsells.map((product) => (
                  <li key={product.sku} className="flex justify-between items-center gap-3">
                    <span className="text-sm">
                      {product.name_ar} · {formatEgp(product.price)}
                    </span>
                    <Button
                      variant="outline"
                      size="sm"
                      loading={busySku === product.sku}
                      onClick={() => void upsell(product.sku, product.grind_options[0] ?? "")}
                    >
                      أضف
                    </Button>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </aside>
      </div>
    </div>
  );
}
