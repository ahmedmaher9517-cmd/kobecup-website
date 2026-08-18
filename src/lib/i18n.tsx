"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

export type Locale = "ar" | "en";

const DICT = {
  ar: {
    skip: "تخطّي إلى المحتوى",
    brand: "كوبي كاب",
    shop: "المتجر",
    turkish: "تركي",
    espresso: "إسبريسو",
    singleOrigin: "سنجل أوريجن",
    account: "حسابي",
    cart: "السلة",
    menu: "القايمة",
    close: "إغلاق",
    allProducts: "كل المنتجات",
    accountPoints: "كوبي بوينتس",
    kobePoints: "كوبي بوينتس",
    freeShipping: "شحن مجاني للطلبات فوق",
    taxIncluded: "الأسعار شاملة الضريبة",
    searchPlaceholder: "دور على قهوة...",
    heroKicker: "Kobe Cup · Cairo",
    hero1Title: "قهوة تتحمّص هنا",
    hero1Sub: "تركي، إسبريسو، وسنجل أوريجن — محمّصة في مصر",
    hero1Cta: "تسوّق الآن",
    hero2Title: "من المزرعة لكوبك",
    hero2Sub: "بنختار أجود حبوب القهوة من المزارع مباشرة",
    hero2Cta: "اعرف أكتر",
    hero3Title: "تركي في البيت",
    hero3Sub: "كنكة، رغوة، و250 جم جاهزة للطحن الناعم",
    hero3Cta: "تسوّق التركي",
    chooseType: "اختار نوعك",
    bestsellers: "الأكثر طلبًا",
    seeAll: "شوف الكل",
    productCount: "منتج",
    roastFresh: "تحميص طازج",
    roastFreshBody: "بنحمّص على دفعات صغيرة، والطحن بيتعمل وقت الطلب.",
    deliverEgypt: "توصيل لكل مصر",
    deliverEgyptBody: "من 2 إلى 4 أيام عمل · 60 ج.م، ومجاني فوق 1000.",
    payCod: "ادفع عند الاستلام",
    payCodBody: "استلم الأول وادفع بعدين، أو ادفع بالبطاقة.",
    footerTag: "تجزئة · تجربة القهوة · مصر",
    privacy: "سياسة الخصوصية",
    terms: "الشروط",
    returns: "الاسترجاع والاستبدال",
    about: "من نحن",
    articles: "المقالات",
    contact: "تواصل معنا",
    gallery: "الصور",
    brewMethod: "طريقة التحضير",
    localeAbout:
      "محمّصة في مصر. تركي 250 جم بثلاث ألوان تحميص، وسنجل أوريجن 200 جم للفيلتر. الشحن مجاني فوق 1,000 ج.م.",
    footerPrices: "الأسعار شاملة الضريبة · الشحن داخل مصر",
    footerDelivery: "التوصيل من 2 إلى 4 أيام عمل",
    footerCod: "الدفع عند الاستلام متاح",
    trustCod: "دفع عند الاستلام",
    trustDelivery: "توصيل خلال 2–4 أيام",
    trustReturns: "استرجاع خلال 48 ساعة",
    trustRoast: "تحميص طازج على دفعات",
    newsletterTitle: "أول ما نحمّص دفعة جديدة",
    newsletterHint: "اكتب رقمك أو إيميلك وهنكلّمك بالعروض.",
    newsletterPlaceholder: "موبايل أو إيميل",
    newsletterCta: "أبعت",
    newsletterThanks: "اتسجل. هنكلّمك أول ما نحمّص دفعة جديدة.",
    lang: "EN",
    langAria: "Switch to English",
    whatsapp: "واتساب",
    bundles: "باقات",
    roast: "درجة التحميص",
    roastHint: "نفس السعر — اختار الفاتح أو الوسط أو الغامق.",
    categories: {
      turkish: "تركي",
      turkish_flavored: "تركي بنكهات",
      espresso: "إسبريسو",
      single_origin: "سنجل أوريجن",
      instant: "فورية",
      cold_brew: "كولد برو",
      bundle: "باقات",
    },
    blurbs: {
      turkish: "الكلاسيك المصري — غني وكثيف",
      turkish_flavored: "شوكولاتة، لوتس، بندق",
      espresso: "للماكينة والموكا بوت",
      single_origin: "أصل واحد، نكهة أوضح",
      instant: "جاهزة في ثواني",
      cold_brew: "باردة ومنقوعة ببطء",
      bundle: "باكتين مع بعض بسعر أوفر",
    },
  },
  en: {
    skip: "Skip to content",
    brand: "Kobe Cup",
    shop: "Shop",
    turkish: "Turkish",
    espresso: "Espresso",
    singleOrigin: "Single Origin",
    account: "Account",
    cart: "Cart",
    menu: "Menu",
    close: "Close",
    allProducts: "All products",
    accountPoints: "Kobe Points",
    kobePoints: "Kobe Points",
    freeShipping: "Free shipping over",
    taxIncluded: "Prices include tax",
    searchPlaceholder: "Search coffee...",
    heroKicker: "Kobe Cup · Cairo",
    hero1Title: "Roasted here",
    hero1Sub: "Turkish, espresso, and single origin — roasted in Egypt",
    hero1Cta: "Shop now",
    hero2Title: "From farm to cup",
    hero2Sub: "We pick the best beans straight from the farms",
    hero2Cta: "Learn more",
    hero3Title: "Turkish at home",
    hero3Sub: "Cezve, foam, and 250 g ready for a powder grind",
    hero3Cta: "Shop Turkish",
    chooseType: "Pick your style",
    bestsellers: "Most loved",
    seeAll: "See all",
    productCount: "products",
    roastFresh: "Fresh roast",
    roastFreshBody: "Small batches. Ground when you order.",
    deliverEgypt: "Delivered across Egypt",
    deliverEgyptBody: "2–4 business days · 60 EGP, free over 1,000.",
    payCod: "Cash on delivery",
    payCodBody: "Receive first, then pay — or pay by card.",
    footerTag: "Retail · Coffee · Egypt",
    privacy: "Privacy",
    terms: "Terms",
    returns: "Returns & exchanges",
    about: "About us",
    articles: "Journal",
    contact: "Contact",
    gallery: "Gallery",
    brewMethod: "How to brew",
    localeAbout:
      "Roasted in Egypt. Turkish coffee in 250 g with three roast colours, and 200 g single origin for filter. Free shipping over 1,000 EGP.",
    footerPrices: "Prices include tax · Shipping inside Egypt",
    footerDelivery: "Delivery in 2–4 business days",
    footerCod: "Cash on delivery available",
    trustCod: "Cash on delivery",
    trustDelivery: "Delivery in 2–4 days",
    trustReturns: "Returns within 48 hours",
    trustRoast: "Fresh small-batch roast",
    newsletterTitle: "Be first when we roast",
    newsletterHint: "Leave your phone or email and we’ll send offers.",
    newsletterPlaceholder: "Phone or email",
    newsletterCta: "Send",
    newsletterThanks: "Saved. We’ll write when a fresh batch is ready.",
    lang: "عربي",
    langAria: "التحويل للعربية",
    whatsapp: "WhatsApp",
    bundles: "Bundles",
    roast: "Roast",
    roastHint: "Same price — pick light, medium, or dark.",
    categories: {
      turkish: "Turkish",
      turkish_flavored: "Flavored Turkish",
      espresso: "Espresso",
      single_origin: "Single Origin",
      instant: "Instant",
      cold_brew: "Cold Brew",
      bundle: "Bundles",
    },
    blurbs: {
      turkish: "The Egyptian classic — rich and dense",
      turkish_flavored: "Chocolate, lotus, hazelnut",
      espresso: "For machines and moka pots",
      single_origin: "One origin, clearer taste",
      instant: "Ready in seconds",
      cold_brew: "Cold and slow-steeped",
      bundle: "Two bags together, a better price",
    },
  },
} as const;

type Dict = (typeof DICT)[Locale];

const LanguageContext = createContext<{
  locale: Locale;
  t: Dict;
  toggle: () => void;
}>({
  locale: "ar",
  t: DICT.ar,
  toggle: () => {},
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocale] = useState<Locale>("ar");

  useEffect(() => {
    const saved = window.localStorage.getItem("kobecup_lang");
    if (saved === "en" || saved === "ar") setLocale(saved);
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
    window.localStorage.setItem("kobecup_lang", locale);
  }, [locale]);

  const value = useMemo(
    () => ({
      locale,
      t: DICT[locale],
      toggle: () => setLocale((current) => (current === "ar" ? "en" : "ar")),
    }),
    [locale],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useI18n() {
  return useContext(LanguageContext);
}
