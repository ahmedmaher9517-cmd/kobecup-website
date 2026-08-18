import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";
import { SocialLinks } from "@/components/social-links";
import { ButtonLink } from "@/components/ui/button";
import { SITE_URL, asset, fetchSettings, shippingCopy } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "من نحن",
  description:
    "كوبي كاب محمّصة قهوة في مصر: تركي 250 جم، سنجل أوريجن 200 جم، وإسبريسو. تحميص على دفعات صغيرة، وتوصيل لكل المحافظات.",
  alternates: { canonical: `${SITE_URL}/about` },
};

export default async function AboutPage() {
  const settings = await fetchSettings();
  const copy = shippingCopy("ar", settings);
  return (
    <article className="max-w-3xl mx-auto px-6 py-12 leading-8">
      <div className="flex justify-center mb-8">
        <BrandMark size="lg" />
      </div>
      <p className="text-sm tracking-[0.3em] uppercase text-center opacity-60 mb-3">Kobe Cup · Cairo</p>
      <h1 className="text-4xl font-bold text-center mb-6">{settings.about_title || "من نحن"}</h1>
      {settings.about_body ? (
        <p className="whitespace-pre-line">{settings.about_body}</p>
      ) : (
        <p>
          كوبي كاب محمّصة تجزئة في مصر. بنحمّص البن على دفعات صغيرة، ونطحنه وقت الطلب، ونوصّله لكل المحافظات.
          الاسم على الباكت هو الاسم على الكنكة: قهوة تتحمّص هنا، مش علامة مستوردة بتلمع على الرف.
        </p>
      )}
      <p className="mt-4">
        بنبدأ من التركي — الكلاسيك المصري — بثلاث ألوان تحميص ووزن ثابت 250 جم. جنبها سنجل أوريجن 200 جم
        للي بيجهّز فيلتر، وإسبريسو للماكينة، وفورية وكولد برو للي عايز الكوباية أسرع.
      </p>
      <div className="grid sm:grid-cols-2 gap-3 mt-8">
        <div className="relative aspect-[16/10] overflow-hidden bg-ink/5">
          <Image src={asset("/brand/editorial-roast.jpg")} alt="تحميص على دفعات في محمّصة كوبي كاب" fill className="object-cover" sizes="(min-width: 640px) 50vw, 100vw" />
        </div>
        <div className="relative aspect-[16/10] overflow-hidden bg-ink/5">
          <Image src={asset("/brand/editorial-pack.jpg")} alt="تعبئة باكتات كوبي كاب" fill className="object-cover" sizes="(min-width: 640px) 50vw, 100vw" />
        </div>
      </div>
      <h2 className="text-2xl font-bold mt-10 mb-3">ليه محمّصة مش سوبرماركت؟</h2>
      <p>
        البن بيخسّ بعد التحميص لو قعد. عشان كده الشغل عندنا على دفعات، والطحن مش جاهز على الرف أسابيع.
        السعر بالجنيه المصري وشامل الضريبة. {copy.aboutPage}
      </p>
      <h2 className="text-2xl font-bold mt-10 mb-3">إيه اللي مش بنعمله</h2>
      <p>
        مش بنبيع معدّات كأنها شغلنا الأساسي. مش بنخفي بلد المنشأ ورا خلطة من غير اسم. ومش بنغيّر الوزن
        كل أسبوع عشان يبان الخصم أكبر. التركي 250 جم. السنجل أوريجن 200 جم. مكتوبين على الصفحة زي ما
        هيوصلوا في الشنطة.
      </p>
      <div className="mt-10 flex flex-wrap gap-3">
        <ButtonLink href="/shop">تسوّق الآن</ButtonLink>
        <ButtonLink href="/articles" variant="outline">
          اقرأ المقالات
        </ButtonLink>
        <ButtonLink href="/contact" variant="outline">
          تواصل معنا
        </ButtonLink>
      </div>
      <div className="mt-10 flex justify-center">
        <SocialLinks tone="onLight" settings={settings} />
      </div>
      <p className="text-center text-sm opacity-70 mt-6">
        <Link href="/gallery" className="underline underline-offset-4">
          شوف صور المحمّصة والباكتات
        </Link>
      </p>
    </article>
  );
}
