import type { Metadata } from "next";
import { CONTACT_EMAIL, CONTACT_PHONE, SITE_URL, WHATSAPP_URL, fetchSettings } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "سياسة الخصوصية",
  description: "إزاي كوبي كاب بتجمع وتستخدم بيانات الطلب والتواصل في مصر.",
  alternates: { canonical: `${SITE_URL}/legal/privacy` },
};

function ContactLine() {
  return (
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
  );
}

export default async function PrivacyPage() {
  const settings = await fetchSettings();
  if (settings.legal_privacy) {
    return (
      <article className="px-6 py-12 max-w-2xl mx-auto leading-8">
        <h1 className="text-3xl font-bold mb-6">سياسة الخصوصية</h1>
        <p className="whitespace-pre-line">{settings.legal_privacy}</p>
        <ContactLine />
      </article>
    );
  }
  return (
    <article className="px-6 py-12 max-w-2xl mx-auto leading-8">
      <h1 className="text-3xl font-bold mb-6">سياسة الخصوصية</h1>
      <p>
        كوبي كاب تجمع الاسم ورقم الموبايل والعنوان والإيميل لو كتبته عشان نكمّل الطلب، ونقاط الولاء، واستعادة
        السلة المتروكة، والرد على رسائل الموقع. البيانات على خادم كوبي كاب ومش بتُباع لطرف ثالث.
      </p>
      <p className="mt-4">
        بنستخدم الموبايل لإرسال رمز الدخول وإشعارات الطلب. النشرة الإخبارية اختيارية: لو سيبت رقمك أو إيميلك
        في الفوتر، بنخزّنه عشان نكلّمك بالعروض الجديدة بس.
      </p>
      <p className="mt-4">
        تقدر تطلب تصحيح أو مسح بياناتك من نفس قنوات التواصل. الدفع الإلكتروني يمر عبر Paymob؛ إحنا منحتفظش
        بأرقام الكروت.
      </p>
      <ContactLine />
    </article>
  );
}
