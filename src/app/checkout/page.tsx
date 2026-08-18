"use client";

import Image from "next/image";
import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AbandonBeacon } from "@/components/abandon-beacon";
import { useCart } from "@/components/cart-provider";
import { Button, ButtonLink } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Field, Input, Select, Textarea } from "@/components/ui/field";
import { Notice } from "@/components/ui/notice";
import { Panel } from "@/components/ui/panel";
import { Steps } from "@/components/ui/steps";
import { GRIND_LABELS, ROAST_LABELS, apiUrl, formatEgp } from "@/lib/catalog";
import { GOVERNORATES, composeAddressLine } from "@/lib/egypt-address";
import { track } from "@/lib/track";

type Customer = { id: string; name: string; phone: string; points_balance: number };
type CheckoutStep = "phone" | "code" | "address" | "pay";
type CourierOption = { code: string; name_ar: string; configured: boolean };

const EG_PHONE = /^01[0125][0-9]{8}$/;
const CHECKOUT_STEPS = ["تأكيد الرقم", "العنوان", "الدفع"];
const DEFAULT_COURIERS: CourierOption[] = [
  { code: "bosta", name_ar: "بوسطة", configured: false },
  { code: "aramex", name_ar: "أرامكس", configured: false },
];

export default function CheckoutPage() {
  const { cart, loading, refresh } = useCart();
  const router = useRouter();
  const [token, setToken] = useState("");
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [step, setStep] = useState<CheckoutStep>("phone");
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [cooldown, setCooldown] = useState(0);
  const [governorate, setGovernorate] = useState("القاهرة");
  const [area, setArea] = useState("");
  const [street, setStreet] = useState("");
  const [building, setBuilding] = useState("");
  const [floor, setFloor] = useState("");
  const [apartment, setApartment] = useState("");
  const [landmark, setLandmark] = useState("");
  const [notes, setNotes] = useState("");
  const [email, setEmail] = useState("");
  const [payment, setPayment] = useState("cod");
  const [courier, setCourier] = useState("bosta");
  const [couriers, setCouriers] = useState<CourierOption[]>(DEFAULT_COURIERS);
  const [discount, setDiscount] = useState("");
  const [redeem, setRedeem] = useState(false);
  const [error, setError] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [addressError, setAddressError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("kobecup_token");
    if (!saved) return;
    setToken(saved);
    void fetch(apiUrl("/api/v1/me"), { headers: { Authorization: `Bearer ${saved}` } })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data) {
          setCustomer(data);
          setPhone(data.phone);
          setName(data.name || "");
          setStep("address");
        }
      });
  }, []);

  useEffect(() => {
    void fetch(apiUrl("/api/v1/shipping/couriers"))
      .then((r) => (r.ok ? r.json() : null))
      .then((data: { couriers?: CourierOption[] } | null) => {
        if (data?.couriers?.length) setCouriers(data.couriers);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setTimeout(() => setCooldown((n) => n - 1), 1000);
    return () => clearTimeout(timer);
  }, [cooldown]);

  async function sendOtp() {
    setError("");
    if (!EG_PHONE.test(phone.trim())) {
      setPhoneError("اكتب رقم مصري صحيح، 11 رقم يبدأ بـ 010 أو 011 أو 012 أو 015");
      return;
    }
    setPhoneError("");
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
    setCooldown(30);
    setStep("code");
  }

  async function requestOtp(event: FormEvent) {
    event.preventDefault();
    await sendOtp();
  }

  async function verify(event: FormEvent) {
    event.preventDefault();
    setError("");
    setBusy(true);
    const res = await fetch(apiUrl("/api/v1/auth/otp/verify"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ phone: phone.trim(), code, name }),
    });
    const data = await res.json();
    setBusy(false);
    if (!res.ok) {
      setError(typeof data.detail === "string" ? data.detail : "الكود غلط");
      return;
    }
    localStorage.setItem("kobecup_token", data.token);
    setToken(data.token);
    setCustomer(data.customer);
    setStep("address");
  }

  function goPay(event: FormEvent) {
    event.preventDefault();
    if (!governorate) {
      setAddressError("اختار المحافظة");
      return;
    }
    if (area.trim().length < 2) {
      setAddressError("اكتب المنطقة أو الحي");
      return;
    }
    if (street.trim().length < 4) {
      setAddressError("اكتب اسم الشارع بوضوح");
      return;
    }
    if (!building.trim()) {
      setAddressError("اكتب رقم العمارة أو اسمها");
      return;
    }
    setAddressError("");
    setStep("pay");
    track("checkout", { button: "متابعة للدفع" });
  }

  const addressLine = composeAddressLine({
    governorate,
    area,
    street,
    building,
    floor,
    apartment,
    landmark,
  });

  async function pay(event: FormEvent) {
    event.preventDefault();
    if (!cart?.id) return;
    setBusy(true);
    setError("");
    const res = await fetch(apiUrl("/api/v1/checkout"), {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify({
        cart_id: cart.id,
        name,
        phone: phone.trim(),
        city: governorate,
        address: addressLine,
        governorate,
        area,
        street,
        building,
        floor,
        apartment,
        landmark,
        notes,
        email,
        payment_method: payment,
        courier,
        discount_code: discount || null,
        redeem_points: redeem ? customer?.points_balance ?? 0 : 0,
      }),
    });
    const data = await res.json();
    setBusy(false);
    if (!res.ok) {
      setError(typeof data.detail === "string" ? data.detail : "فشل الطلب");
      return;
    }
    await refresh();
    track("purchase", { button: payment });
    const paymentUrl = data.order?.payment_url as string | undefined;
    if (paymentUrl) {
      window.location.assign(paymentUrl);
      return;
    }
    router.push(`/order/${data.order.id}`);
  }

  const items = cart?.items ?? [];
  const stepNumber = step === "pay" ? 3 : step === "address" ? 2 : 1;
  const pointsValue = customer ? Math.floor(customer.points_balance / 100) * 10 : 0;

  if (!loading && items.length === 0) {
    return (
      <div className="px-6 py-20 max-w-lg mx-auto">
        <EmptyState title="مفيش حاجة في السلة" body="ضيف منتجات الأول عشان تكمّل الطلب.">
          <ButtonLink href="/shop">تصفّح المتجر</ButtonLink>
        </EmptyState>
      </div>
    );
  }

  return (
    <div className="px-4 md:px-6 py-10 md:py-12 max-w-5xl mx-auto grid lg:grid-cols-[1fr_320px] gap-10">
      <AbandonBeacon />

      <div>
        <h1 className="text-3xl font-bold mb-2">إتمام الطلب</h1>
        <Steps steps={CHECKOUT_STEPS} current={stepNumber} />

        {error ? (
          <div className="mb-5">
            <Notice tone="danger">{error}</Notice>
          </div>
        ) : null}

        {step === "phone" || step === "code" ? (
          <Panel className="space-y-5">
            {step === "phone" ? (
              <form onSubmit={requestOtp} className="space-y-4">
                <Field label="الاسم" hint="اللي هنكتبه على الطلب">
                  {(props) => (
                    <Input
                      {...props}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      autoComplete="name"
                    />
                  )}
                </Field>
                <Field label="رقم الموبايل" error={phoneError} hint="مثال: 01012345678">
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
                  ابعت كود التأكيد
                </Button>
              </form>
            ) : (
              <form onSubmit={verify} className="space-y-4">
                <p className="text-sm">
                  بعتنا كود لـ <span dir="ltr">{phone}</span> ·{" "}
                  <button
                    type="button"
                    onClick={() => setStep("phone")}
                    className="underline underline-offset-4"
                  >
                    غيّر الرقم
                  </button>
                </p>
                <Field label="كود التأكيد">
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
                  تأكيد الدخول
                </Button>
                <button
                  type="button"
                  disabled={cooldown > 0 || busy}
                  onClick={() => void sendOtp()}
                  className="w-full text-sm underline underline-offset-4 disabled:opacity-50 disabled:no-underline"
                >
                  {cooldown > 0 ? `إعادة الإرسال بعد ${cooldown} ثانية` : "ابعت الكود تاني"}
                </button>
              </form>
            )}
          </Panel>
        ) : null}

        {step === "address" && customer ? (
          <form onSubmit={goPay} className="space-y-5">
            <Notice>
              مسجّل بالرقم <span dir="ltr">{customer.phone}</span> · كوبي بوينتس: {customer.points_balance}
            </Notice>
            <Field label="المحافظة">
              {(props) => (
                <Select
                  {...props}
                  value={governorate}
                  onChange={(e) => setGovernorate(e.target.value)}
                  autoComplete="address-level1"
                  required
                >
                  {GOVERNORATES.map((gov) => (
                    <option key={gov} value={gov}>
                      {gov}
                    </option>
                  ))}
                </Select>
              )}
            </Field>
            <Field label="المنطقة / الحي" hint="مثال: المعادي، مدينة نصر، الدقي">
              {(props) => (
                <Input
                  {...props}
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  autoComplete="address-level2"
                  required
                />
              )}
            </Field>
            <Field label="الإيميل (اختياري)" hint="لو كتبته هنبعت تأكيد الطلب عليه">
              {(props) => (
                <Input
                  {...props}
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                  dir="ltr"
                  className="text-start"
                />
              )}
            </Field>
            <Field label="الشارع" error={addressError} hint="اسم الشارع ووصف المكان">
              {(props) => (
                <Input
                  {...props}
                  value={street}
                  onChange={(e) => setStreet(e.target.value)}
                  autoComplete="street-address"
                  required
                />
              )}
            </Field>
            <div className="grid grid-cols-3 gap-3">
              <Field label="العمارة">
                {(props) => (
                  <Input
                    {...props}
                    value={building}
                    onChange={(e) => setBuilding(e.target.value)}
                    autoComplete="off"
                    required
                  />
                )}
              </Field>
              <Field label="الدور">
                {(props) => (
                  <Input {...props} value={floor} onChange={(e) => setFloor(e.target.value)} autoComplete="off" />
                )}
              </Field>
              <Field label="الشقة">
                {(props) => (
                  <Input
                    {...props}
                    value={apartment}
                    onChange={(e) => setApartment(e.target.value)}
                    autoComplete="off"
                  />
                )}
              </Field>
            </div>
            <Field label="علامة مميزة (اختياري)" hint="مبنى معروف، كافي، مسجد… عشان المندوب يلاقيك">
              {(props) => (
                <Input {...props} value={landmark} onChange={(e) => setLandmark(e.target.value)} />
              )}
            </Field>
            <Field label="ملاحظات للمندوب (اختياري)">
              {(props) => (
                <Textarea {...props} value={notes} onChange={(e) => setNotes(e.target.value)} rows={2} />
              )}
            </Field>
            <Button type="submit" size="lg" full>
              التالي: طريقة الدفع
            </Button>
          </form>
        ) : null}

        {step === "pay" && customer ? (
          <form onSubmit={pay} className="space-y-5">
            <Panel className="text-sm space-y-1">
              <p>
                التوصيل إلى {area}، {governorate}
              </p>
              <p className="opacity-80">{addressLine}</p>
              {notes ? <p className="opacity-70">ملاحظة: {notes}</p> : null}
              <button
                type="button"
                onClick={() => setStep("address")}
                className="underline underline-offset-4"
              >
                تعديل العنوان
              </button>
            </Panel>

            <Field label="كود خصم" hint="لو معاك كود اكتبه هنا">
              {(props) => (
                <Input
                  {...props}
                  value={discount}
                  onChange={(e) => setDiscount(e.target.value.toUpperCase())}
                  placeholder="WELCOME10"
                  dir="ltr"
                  className="text-start"
                />
              )}
            </Field>

            {customer.points_balance >= 100 ? (
              <label className="flex gap-3 items-center bg-cream px-4 py-3">
                <input
                  type="checkbox"
                  checked={redeem}
                  onChange={(e) => setRedeem(e.target.checked)}
                  className="size-4"
                />
                <span>
                  استخدم {customer.points_balance} كوبي بوينتس = {formatEgp(pointsValue)} خصم
                </span>
              </label>
            ) : null}

            <fieldset className="space-y-2">
              <legend className="font-bold mb-2">شركة الشحن</legend>
              {couriers.map((option) => (
                <label
                  key={option.code}
                  className={`flex gap-3 items-start px-4 py-3 border cursor-pointer ${
                    courier === option.code ? "border-forest bg-cream" : "border-ink/20"
                  }`}
                >
                  <input
                    type="radio"
                    name="courier"
                    checked={courier === option.code}
                    onChange={() => setCourier(option.code)}
                    className="mt-1.5 size-4"
                  />
                  <span>
                    <span className="block font-semibold">{option.name_ar}</span>
                    <span className="block text-sm opacity-70">
                      سعر التوصيل ثابت: 60 جنيه، ومجاني فوق 1000
                    </span>
                  </span>
                </label>
              ))}
            </fieldset>

            <fieldset className="space-y-2">
              <legend className="font-bold mb-2">طريقة الدفع</legend>
              {[
                ["cod", "الدفع عند الاستلام", "ادفع للمندوب وقت التسليم"],
                ["paymob_card", "بطاقة بنكية", "ادفع بالفيزا أو الماستر كارد"],
                ["paymob_wallet", "محفظة إلكترونية", "فودافون كاش، أورانج، وي، إتصالات"],
                ["paymob_valu", "تقسيط فاليو", "قسّط الطلب على فاليو"],
              ].map(([value, label, hint]) => (
                <label
                  key={value}
                  className={`flex gap-3 items-start px-4 py-3 border cursor-pointer ${
                    payment === value ? "border-forest bg-cream" : "border-ink/20"
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    checked={payment === value}
                    onChange={() => setPayment(value)}
                    className="mt-1.5 size-4"
                  />
                  <span>
                    <span className="block font-semibold">{label}</span>
                    <span className="block text-sm opacity-70">{hint}</span>
                  </span>
                </label>
              ))}
            </fieldset>

            <Button type="submit" size="lg" full loading={busy} disabled={items.length === 0}>
              تأكيد الطلب · {formatEgp(cart?.total ?? 0)}
            </Button>
            <p className="text-xs opacity-65 text-center">
              بتأكيد الطلب أنت موافق على الشروط وسياسة الاسترجاع.
            </p>
          </form>
        ) : null}
      </div>

      <aside className="lg:sticky lg:top-28 h-fit order-first lg:order-last">
        <Panel className="space-y-4 bg-cream shadow-[0_12px_40px_rgba(44,24,16,0.08)]">
          <div className="flex justify-between items-baseline">
            <h2 className="font-bold">ملخص الطلب</h2>
            <ButtonLink href="/cart" variant="ghost" size="sm">
              تعديل
            </ButtonLink>
          </div>
          <ul className="space-y-3">
            {items.map((item) => (
              <li key={`${item.sku}-${item.grind}-${item.roast ?? ""}`} className="flex gap-3 text-sm">
                <div className="relative size-12 bg-paper shrink-0">
                  <Image src={item.images[0]} alt="" fill sizes="48px" className="object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold truncate">{item.name_ar}</p>
                  <p className="opacity-70">
                    {item.qty} ×{" "}
                    {[item.roast_label || (item.roast ? ROAST_LABELS[item.roast] : ""), GRIND_LABELS[item.grind] ?? (item.grind ? item.grind : "جاهز")]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                </div>
                <span className="shrink-0">{formatEgp(item.line_total)}</span>
              </li>
            ))}
          </ul>
          <div className="border-t border-ink/15 pt-3 space-y-1.5 text-sm">
            <div className="flex justify-between">
              <span>المنتجات</span>
              <span>{formatEgp(cart?.subtotal ?? 0)}</span>
            </div>
            <div className="flex justify-between">
              <span>الشحن</span>
              <span>{cart?.shipping === 0 ? "مجاني" : formatEgp(cart?.shipping ?? 0)}</span>
            </div>
            {redeem && pointsValue > 0 ? (
              <div className="flex justify-between text-forest">
                <span>كوبي بوينتس</span>
                <span>حتى {formatEgp(pointsValue)}</span>
              </div>
            ) : null}
            <div className="flex justify-between font-bold text-base pt-2 border-t border-ink/10">
              <span>الإجمالي</span>
              <span>{formatEgp(cart?.total ?? 0)}</span>
            </div>
            <p className="opacity-65 text-xs pt-1">الخصم النهائي بيتحسب بعد تأكيد الطلب.</p>
          </div>
        </Panel>
      </aside>
    </div>
  );
}
