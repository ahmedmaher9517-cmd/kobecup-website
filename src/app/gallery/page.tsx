import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SITE_URL, asset } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "الصور",
  description: "صور باكتات كوبي كاب، التحميص، وأقسام التركي والإسبريسو والسنجل أوريجن.",
  alternates: { canonical: `${SITE_URL}/gallery` },
};

const SHOTS = [
  { src: "/brand/editorial-roast.jpg", alt: "تحميص على دفعات", href: "/about" },
  { src: "/brand/editorial-pack.jpg", alt: "تعبئة الباكتات", href: "/shop?category=bundle" },
  { src: "/brand/hero-mix.png", alt: "باكتات كوبي كاب مع بعض", href: "/shop" },
  { src: "/brand/hero-farm.jpg", alt: "من المزرعة للكوب", href: "/about" },
  { src: "/brand/cat-turkish.png", alt: "قسم القهوة التركي", href: "/shop?category=turkish" },
  { src: "/brand/cat-flavored.png", alt: "تركي بنكهات", href: "/shop?category=turkish_flavored" },
  { src: "/brand/cat-espresso.png", alt: "إسبريسو", href: "/shop?category=espresso" },
  { src: "/brand/cat-single.png", alt: "سنجل أوريجن", href: "/shop?category=single_origin" },
  { src: "/brand/cat-instant.png", alt: "قهوة فورية", href: "/shop?category=instant" },
  { src: "/brand/cat-coldbrew.png", alt: "كولد برو", href: "/shop?category=cold_brew" },
  { src: "/brand/packs/trk-reg-plain.png", alt: "تركي سادة", href: "/shop?category=turkish" },
  { src: "/brand/packs/trk-reg-spiced.png", alt: "تركي محوج", href: "/shop?category=turkish" },
  { src: "/brand/packs/trk-spc.png", alt: "تركي سبيشال", href: "/shop?category=turkish" },
  { src: "/brand/packs/trk-flv-choc.png", alt: "تركي بنكهة الشوكولاتة", href: "/shop?category=turkish_flavored" },
  { src: "/brand/packs/instant.png", alt: "قهوة فورية", href: "/shop?category=instant" },
  { src: "/brand/packs/cb-200.png", alt: "كولد برو", href: "/shop?category=cold_brew" },
  { src: "/brand/packs/so-eth.png", alt: "سنجل أوريجن إثيوبيا", href: "/shop?category=single_origin" },
  { src: "/brand/packs/esp.png", alt: "إسبريسو كوبي كاب", href: "/shop?category=espresso" },
];

export default function GalleryPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 py-12">
      <h1 className="text-4xl font-bold mb-3">الصور</h1>
      <p className="opacity-75 mb-8 max-w-2xl leading-8">
        الباكتات الحقيقية، وألوان التحميص، ومقدمات الأقسام. اضغط أي صورة تدخل القسم.
      </p>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {SHOTS.map((shot) => (
          <Link key={shot.src} href={shot.href} className="relative aspect-square overflow-hidden bg-ink/5 group">
            <Image
              src={asset(shot.src)}
              alt={shot.alt}
              fill
              sizes="(min-width: 768px) 25vw, 50vw"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </Link>
        ))}
      </div>
    </div>
  );
}
