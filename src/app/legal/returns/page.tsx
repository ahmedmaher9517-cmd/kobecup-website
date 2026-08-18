import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT_EMAIL, CONTACT_PHONE, SITE_URL, WHATSAPP_URL, fetchSettings } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "سياسة الاسترجاع والاستبدال",
  description:
    "استرجاع واستبدال طلبات كوبي كاب خلال 48 ساعة عند التلف أو الخطأ. البن المطحون المفتوح لا يُسترجع إلا لعيب أو صنف غلط.",
  alternates: { canonical: `${SITE_URL}/legal/returns` },
};

export default async function ReturnsPage() {
  const settings = await fetchSettings();
  if (settings.legal_returns) {
    return (
      <article className="px-6 py-12 max-w-2xl mx-auto leading-8">
        <h1 className="text-3xl font-bold mb-6">سياسة الاسترجاع والاستبدال</h1>
        <p className="whitespace-pre-line">{settings.legal_returns}</p>
      </article>
    );
  }
  return (
    <article className="px-6 py-12 max-w-2xl mx-auto leading-8">
      <h1 className="text-3xl font-bold mb-6">سياسة الاسترجاع والاستبدال</h1>
      <p>
        لو الطلب وصل تالف، ناقص، أو صنف غلط، كلّمنا خلال 48 ساعة من الاستلام — من{" "}
        <Link href="/contact" className="underline underline-offset-4">
          صفحة تواصل معنا
        </Link>{" "}
        أو من صفحاتنا على السوشيال. هنبدّل الصنف أو نرجّع القيمة حسب الحالة.
      </p>
      <h2 className="text-xl font-bold mt-8 mb-3">إيه اللي يتبدّل أو يترجع؟</h2>
      <ul className="list-disc pe-6 space-y-2">
        <li>باكت مقفول ووصلك الغلط: استبدال بنفس القيمة أو فرق السعر، أو استرجاع.</li>
        <li>باكت تالف في الشحن (مفتوح، مبلول، مفرّغ): استبدال فوري بعد صورة واضحة.</li>
        <li>البن المطحون المفتوح: لا يُسترجع إلا لو العيب منّا أو الصنف غير المطلوب.</li>
        <li>الكولد برو المفتوح: لا يُسترجع بعد الكسر أو الشرب.</li>
      </ul>
      <h2 className="text-xl font-bold mt-8 mb-3">إزاي الاسترداد؟</h2>
      <p>
        الاسترداد لنفس طريقة الدفع لما يكون متاح، أو كرصيد نقاط على الحساب. الشحن الأصلي لا يُرد إلا لو الغلط
        منّا. لو طلبك فوق 1,000 ج.م وكان الشحن مجاني، الاستبدال داخل مصر من غير رسوم إضافية على الغلط من طرفنا.
      </p>
      <h2 className="text-xl font-bold mt-8 mb-3">الاستبدال</h2>
      <p>
        تقدر تبدّل درجة تحميص أو نكهة تركي بباكت مقفول خلال 48 ساعة، لو المخزون موجود. الوزن ثابت: التركي 250
        جم، السنجل أوريجن 200 جم — الاستبدال بيتم بنفس الوزن.
      </p>
      <p className="mt-8">
        كلّمنا على{" "}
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
        .
      </p>
    </article>
  );
}
