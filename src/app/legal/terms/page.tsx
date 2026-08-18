import type { Metadata } from "next";
import { CONTACT_EMAIL, CONTACT_PHONE, SITE_URL, WHATSAPP_URL, fetchSettings, shippingCopy } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "الشروط والأحكام",
  description: "شروط الطلب والشحن والدفع في محمّصة كوبي كاب.",
  alternates: { canonical: `${SITE_URL}/legal/terms` },
};

export default async function TermsPage() {
  const settings = await fetchSettings();
  if (settings.legal_terms) {
    return (
      <article className="px-6 py-12 max-w-2xl mx-auto leading-8">
        <h1 className="text-3xl font-bold mb-6">الشروط والأحكام</h1>
        <p className="whitespace-pre-line">{settings.legal_terms}</p>
      </article>
    );
  }
  const copy = shippingCopy("ar", settings);
  return (
    <article className="px-6 py-12 max-w-2xl mx-auto leading-8">
      <h1 className="text-3xl font-bold mb-6">الشروط والأحكام</h1>
      <p>{copy.terms}</p>
      <p className="mt-4">الدفع عند الاستلام متاح. الدفع بالبطاقة أو المحفظة أو فاليو يمر عبر Paymob.</p>
      <p className="mt-4">
        القهوة تُطحن عند الطلب. الوزن ثابت لكل منتج. الطحن ودرجة تحميص التركي (فاتح / وسط / غامق) لا يغيّران
        السعر.
      </p>
      <p className="mt-4">
        للتواصل:{" "}
        <a href={`tel:${CONTACT_PHONE}`} className="underline underline-offset-4" dir="ltr">
          {CONTACT_PHONE}
        </a>
        {" · "}
        <a href={`mailto:${CONTACT_EMAIL}`} className="underline underline-offset-4" dir="ltr">
          {CONTACT_EMAIL}
        </a>
        {" · "}
        <a href={WHATSAPP_URL} className="underline underline-offset-4">
          واتساب
        </a>
      </p>
    </article>
  );
}
