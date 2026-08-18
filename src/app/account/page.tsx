"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { Button, ButtonLink } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Field, Input, Select, Textarea } from "@/components/ui/field";
import { Notice } from "@/components/ui/notice";
import { Panel } from "@/components/ui/panel";
import { apiUrl, formatEgp } from "@/lib/catalog";

type Order = {
  id: string;
  total: number;
  status: string;
  items: Array<{ sku: string; name_ar: string; qty: number }>;
};

type Me = {
  name: string;
  phone: string;
  points_balance: number;
  orders: Order[];
};

const STATUS_LABELS: Record<string, string> = {
  pending: "قيد المراجعة",
  payment_pending: "في انتظار الدفع",
  paid: "مدفوع",
  fulfilled: "تم الشحن",
  delivered: "تم التسليم",
  cancelled: "ملغي",
  refunded: "تم الاسترداد",
};

const EG_PHONE = /^01[0125][0-9]{8}$/;

export default function AccountPage() {
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");
  const [step, setStep] = useState<"phone" | "code">("phone");
  const [me, setMe] = useState<Me | null>(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const [review, setReview] = useState({ sku: "", rating: 5, text: "", order_id: "" });

  async function load(token: string) {
    const res = await fetch(apiUrl("/api/v1/me"), { headers: { Authorization: `Bearer ${token}` } });
    if (res.ok) setMe(await res.json());
  }

  useEffect(() => {
    const token = localStorage.getItem("kobecup_token");
    if (token) void load(token);
  }, []);

  async function requestOtp(event: FormEvent) {
    event.preventDefault();
    setError("");
    if (!EG_PHONE.test(phone.trim())) {
      setError("اكتب رقم مصري صحيح، 11 رقم يبدأ بـ 010 أو 011 أو 012 أو 015");
      return;
    }
    setBusy(true);
    const res = await fetch(apiUrl("/api/v1/auth/otp/request"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ phone: phone.trim() }),
    });
    const data = await res.json();
    setBusy(false);
    if (!res.ok) {
      setError(typeof data.detail === "string" ? data.detail : "فشل إرسال الكود");
      return;
    }
    setStep("code");
  }

  async function verify(event: FormEvent) {
    event.preventDefault();
    setError("");
    setBusy(true);
    const res = await fetch(apiUrl("/api/v1/auth/otp/verify"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ phone: phone.trim(), code }),
    });
    const data = await res.json();
    setBusy(false);
    if (!res.ok) {
      setError("الكود غلط أو منتهي");
      return;
    }
    localStorage.setItem("kobecup_token", data.token);
    await load(data.token);
  }

  async function submitReview(event: FormEvent) {
    event.preventDefault();
    setError("");
    setNotice("");
    const token = localStorage.getItem("kobecup_token");
    const res = await fetch(apiUrl("/api/v1/reviews"), {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify(review),
    });
    if (!res.ok) setError("التقييم متاح للمشترين فقط");
    else setNotice("شكرًا، اتسجّل تقييمك");
  }

  function signOut() {
    localStorage.removeItem("kobecup_token");
    setMe(null);
    setStep("phone");
    setCode("");
  }

  const orders = me?.orders ?? [];
  const boughtSkus = Array.from(
    new Map(orders.flatMap((o) => o.items.map((i) => [i.sku, i.name_ar]))).entries(),
  );

  return (
    <div className="px-4 md:px-6 py-10 md:py-12 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">حسابي</h1>
      {error ? (
        <div className="mb-5">
          <Notice tone="danger">{error}</Notice>
        </div>
      ) : null}
      {notice ? (
        <div className="mb-5">
          <Notice tone="good">{notice}</Notice>
        </div>
      ) : null}

      {!me ? (
        <Panel className="space-y-5">
          {step === "phone" ? (
            <form onSubmit={requestOtp} className="space-y-4">
              <Field label="رقم الموبايل" hint="هنبعتلك كود دخول">
                {(props) => (
                  <Input
                    {...props}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel"
                    dir="ltr"
                    className="text-start"
                    required
                  />
                )}
              </Field>
              <Button type="submit" variant="secondary" loading={busy} full>
                ابعت الكود
              </Button>
            </form>
          ) : (
            <form onSubmit={verify} className="space-y-4">
              <Field label="كود الدخول">
                {(props) => (
                  <Input
                    {...props}
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    maxLength={6}
                    dir="ltr"
                    className="text-center text-2xl tracking-[0.5em]"
                    required
                    autoFocus
                  />
                )}
              </Field>
              <Button type="submit" loading={busy} full>
                دخول
              </Button>
              <button
                type="button"
                onClick={() => setStep("phone")}
                className="w-full text-sm underline underline-offset-4"
              >
                غيّر الرقم
              </button>
            </form>
          )}
        </Panel>
      ) : (
        <div className="space-y-10">
          <Panel className="flex items-start justify-between gap-4">
            <div>
              <p className="font-semibold" dir="ltr">
                {me.phone}
              </p>
              <p className="text-sm font-semibold text-forest">كوبي بوينتس</p>
              <p className="text-2xl font-bold mt-2">{me.points_balance} نقطة</p>
              <p className="text-sm opacity-70">كل 100 نقطة كوبي بوينتس = 10 ج.م خصم عند الدفع</p>

            </div>
            <Button variant="outline" size="sm" onClick={signOut}>
              خروج
            </Button>
          </Panel>

          <section>
            <h2 className="font-bold mb-3">طلباتي</h2>
            {orders.length === 0 ? (
              <EmptyState title="لسه مفيش طلبات.">
                <ButtonLink href="/shop" variant="outline">
                  ابدأ التسوّق
                </ButtonLink>
              </EmptyState>
            ) : (
              <ul className="divide-y divide-ink/10 border border-ink/12">
                {orders.map((order) => (
                  <li key={order.id}>
                    <Link
                      href={`/order/${order.id}`}
                      className="flex justify-between gap-3 px-4 py-3 hover:bg-cream"
                    >
                      <span className="font-semibold" dir="ltr">
                        {order.id}
                      </span>
                      <span className="opacity-70 text-sm">
                        {STATUS_LABELS[order.status] ?? order.status}
                      </span>
                      <span className="font-semibold">{formatEgp(order.total)}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </section>

          {boughtSkus.length > 0 ? (
            <form onSubmit={submitReview} className="space-y-4">
              <Panel className="space-y-4">
              <h2 className="font-bold">قيّم منتج اشتريته</h2>
              <div className="space-y-1.5">
                <label htmlFor="review-sku" className="block text-sm font-semibold">
                  المنتج
                </label>
                <Select
                  id="review-sku"
                  value={review.sku}
                  onChange={(e) => setReview({ ...review, sku: e.target.value })}
                  required
                >
                  <option value="">اختار منتج</option>
                  {boughtSkus.map(([sku, name]) => (
                    <option key={sku} value={sku}>
                      {name}
                    </option>
                  ))}
                </Select>
              </div>
              <div className="space-y-1.5">
                <label htmlFor="review-order" className="block text-sm font-semibold">
                  الطلب
                </label>
                <Select
                  id="review-order"
                  value={review.order_id}
                  onChange={(e) => setReview({ ...review, order_id: e.target.value })}
                  required
                >
                  <option value="">اختار طلب</option>
                  {orders.map((order) => (
                    <option key={order.id} value={order.id}>
                      {order.id}
                    </option>
                  ))}
                </Select>
              </div>
              <div className="space-y-1.5">
                <span className="block text-sm font-semibold">التقييم</span>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setReview({ ...review, rating: star })}
                      aria-label={`${star} من 5`}
                      aria-pressed={review.rating === star}
                      className={`text-2xl leading-none ${
                        star <= review.rating ? "text-amber" : "text-ink/25"
                      }`}
                    >
                      ★
                    </button>
                  ))}
                </div>
              </div>
              <Field label="رأيك">
                {(props) => (
                  <Textarea
                    {...props}
                    value={review.text}
                    onChange={(e) => setReview({ ...review, text: e.target.value })}
                    rows={3}
                    required
                  />
                )}
              </Field>
              <Button type="submit">إرسال التقييم</Button>
              </Panel>
            </form>
          ) : null}
        </div>
      )}
    </div>
  );
}
