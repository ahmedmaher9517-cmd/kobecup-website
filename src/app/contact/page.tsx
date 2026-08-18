import type { Metadata } from "next";
import { BrandMark } from "@/components/brand-mark";
import { ContactForm } from "@/components/contact-form";
import { SocialLinks } from "@/components/social-links";
import { CONTACT_EMAIL, CONTACT_PHONE, SITE_URL, WHATSAPP_URL } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "تواصل معنا",
  description: "كلّم كوبي كاب للطلبات، الاسترجاع، أو سؤال عن التحميص. إنستجرام وفيسبوك وتيك توك.",
  alternates: { canonical: `${SITE_URL}/contact` },
};

export default function ContactPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <div className="flex justify-center mb-6">
        <BrandMark size="lg" />
      </div>
      <h1 className="text-4xl font-bold text-center mb-3">تواصل معنا</h1>
      <p className="text-center opacity-75 leading-8 mb-6">
        للطلب، الاسترجاع والاستبدال، أو سؤال عن درجة التحميص. ابعت الرسالة من هنا أو من واتساب.
      </p>
      <p className="text-center text-sm mb-8 space-x-3 space-x-reverse">
        <a href={`tel:${CONTACT_PHONE}`} className="underline underline-offset-4" dir="ltr">
          {CONTACT_PHONE}
        </a>
        <a href={`mailto:${CONTACT_EMAIL}`} className="underline underline-offset-4" dir="ltr">
          {CONTACT_EMAIL}
        </a>
        <a href={WHATSAPP_URL} className="underline underline-offset-4">
          واتساب
        </a>
      </p>
      <div className="flex justify-center mb-10">
        <SocialLinks tone="onLight" />
      </div>
      <ContactForm />
    </div>
  );
}
