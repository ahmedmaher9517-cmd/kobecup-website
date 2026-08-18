"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ButtonLink } from "@/components/ui/button";
import { asset, type SiteSettings } from "@/lib/catalog";
import { useI18n } from "@/lib/i18n";

type Slide = {
  src: string;
  titleKey: "hero1Title" | "hero2Title" | "hero3Title";
  subKey: "hero1Sub" | "hero2Sub" | "hero3Sub";
  ctaKey: "hero1Cta" | "hero2Cta" | "hero3Cta";
  href: string;
  alt: string;
  tone: "light" | "dark";
};

function resolveHeroSrc(src: string) {
  return src.replace("/brand/hero-farm.png", "/brand/hero-farm.jpg");
}

const SLIDES: Slide[] = [
  {
    src: "/brand/hero-mix.png",
    titleKey: "hero1Title",
    subKey: "hero1Sub",
    ctaKey: "hero1Cta",
    href: "/shop",
    alt: "باكتات كوبي كاب",
    tone: "light",
  },
  {
    src: "/brand/hero-farm.jpg",
    titleKey: "hero2Title",
    subKey: "hero2Sub",
    ctaKey: "hero2Cta",
    href: "/about",
    alt: "من المزرعة للكوب",
    tone: "dark",
  },
  {
    src: "/brand/cat-turkish.png",
    titleKey: "hero3Title",
    subKey: "hero3Sub",
    ctaKey: "hero3Cta",
    href: "/shop?category=turkish",
    alt: "كنكة قهوة تركي",
    tone: "light",
  },
];

export function HeroCarousel({
  images,
  settings,
}: {
  images?: Partial<Record<"hero_1" | "hero_2" | "hero_3", string>>;
  settings?: SiteSettings;
}) {
  const { t } = useI18n();
  const slides = SLIDES.map((slide, index) => {
    const n = index + 1;
    const key = (`hero_${n}` as "hero_1" | "hero_2" | "hero_3");
    const fromSettings = images?.[key] || settings?.[key];
    const pick = (field: "title" | "sub" | "cta" | "href") => {
      const keyed = settings?.[`${key}_${field}` as keyof SiteSettings];
      const shared = n === 1 ? settings?.[`hero_${field === "title" ? "title" : field === "sub" ? "subtitle" : field}`] : "";
      return (typeof keyed === "string" && keyed) || (typeof shared === "string" && shared) || "";
    };
    const title = pick("title") || t[slide.titleKey];
    const sub = pick("sub") || t[slide.subKey];
    const cta = pick("cta") || t[slide.ctaKey];
    const href = pick("href") || slide.href;
    return { ...slide, src: resolveHeroSrc(fromSettings || slide.src), title, sub, cta, href };
  });
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [allowNext, setAllowNext] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setAllowNext(true), 1800);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % slides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [paused, slides.length]);

  const slide = slides[current];
  const light = slide.tone === "light";
  const nextIndex = (current + 1) % slides.length;

  return (
    <section
      className={`relative overflow-hidden ${light ? "bg-paper text-ink" : "bg-forest text-cream"}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative h-[22rem] md:h-[34rem] bg-paper">
        {slides.map((item, index) => {
          const visible = index === current;
          const preload = allowNext && index === nextIndex;
          if (!visible && !preload) return null;
          return (
            <div
              key={item.titleKey}
              className={`absolute inset-0 transition-opacity duration-700 ${
                visible ? "opacity-100 z-10" : "opacity-0 z-0"
              }`}
              aria-hidden={!visible}
            >
              <Image
                src={asset(item.src)}
                alt={visible ? item.alt : ""}
                fill
                priority={index === 0}
                quality={75}
                sizes="100vw"
                className="object-cover object-[center_40%] md:object-center"
              />
            <div
              className={
                item.tone === "light"
                  ? "absolute inset-0 bg-gradient-to-l from-paper/80 via-paper/35 to-transparent"
                  : "absolute inset-0 bg-gradient-to-l from-forest/80 via-forest/45 to-transparent"
              }
            />
          </div>
          );
        })}
      </div>

      <div className="absolute inset-0 z-20 flex items-center">
        <div className="max-w-6xl mx-auto px-6 w-full">
          <div className="max-w-xl">
            <p className={`text-sm tracking-[0.35em] uppercase mb-4 ${light ? "text-forest/70" : "opacity-70"}`}>
              {t.heroKicker}
            </p>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-4">{slide.title}</h1>
            <p className={`text-lg leading-8 mb-8 ${light ? "text-ink/75" : "opacity-85"}`}>{slide.sub}</p>
            <ButtonLink href={slide.href} size="lg">
              {slide.cta}
            </ButtonLink>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3 z-30">
        {slides.map((item, index) => (
          <button
            key={item.titleKey}
            onClick={() => setCurrent(index)}
            className={`h-2 rounded-full transition-all duration-300 ${
              index === current
                ? "bg-amber w-8"
                : light
                  ? "bg-ink/25 w-2 hover:bg-ink/40"
                  : "bg-cream/40 w-2 hover:bg-cream/60"
            }`}
            aria-label={`${index + 1}`}
          />
        ))}
      </div>

      <button
        onClick={() => setCurrent((c) => (c - 1 + slides.length) % slides.length)}
        className={`absolute start-4 top-1/2 -translate-y-1/2 z-30 size-12 flex items-center justify-center ${
          light ? "bg-ink/5 hover:bg-ink/10" : "bg-cream/10 hover:bg-cream/20"
        }`}
        aria-label="prev"
      >
        <span className="text-2xl">‹</span>
      </button>
      <button
        onClick={() => setCurrent((c) => (c + 1) % slides.length)}
        className={`absolute end-4 top-1/2 -translate-y-1/2 z-30 size-12 flex items-center justify-center ${
          light ? "bg-ink/5 hover:bg-ink/10" : "bg-cream/10 hover:bg-cream/20"
        }`}
        aria-label="next"
      >
        <span className="text-2xl">›</span>
      </button>
    </section>
  );
}
