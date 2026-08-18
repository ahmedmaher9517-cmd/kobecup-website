import { enrichProduct } from "@/lib/product-copy";

export type ProductReview = {
  id: string;
  sku: string;
  name: string;
  rating: number;
  text: string;
  video_url: string;
  verified: boolean;
  created_at: string;
  product_name_ar?: string;
  product_slug?: string;
};

export type CatalogProduct = {
  sku: string;
  slug: string;
  category: string;
  published: boolean;
  name_ar: string;
  name_en: string;
  description_ar: string;
  description_en: string;
  weight: number;
  unit: string;
  price: number;
  stock: number;
  grind_options: string[];
  variant_skus: string[];
  images: string[];
  related?: CatalogProduct[];
  reviews?: ProductReview[];
  brew_ar?: string;
  brew_en?: string;
  roast_captions?: string[];
  roast_options?: string[];
  bundle_items?: Array<{ sku: string; qty: number }>;
  compare_at_price?: number;
  back_image?: string;
  pdp?: PdpLayout;
};

export type PdpLayout = {
  badge?: string;
  show_english?: boolean;
  show_brew?: boolean;
  show_reviews?: boolean;
  show_related?: boolean;
  sections?: Array<{ title: string; body: string }>;
};

export function pdpOf(product: CatalogProduct): {
  badge: string;
  show_english: boolean;
  show_brew: boolean;
  show_reviews: boolean;
  show_related: boolean;
  sections: Array<{ title: string; body: string }>;
} {
  const p = product.pdp ?? {};
  return {
    badge: p.badge ?? "",
    show_english: p.show_english !== false,
    show_brew: p.show_brew !== false,
    show_reviews: p.show_reviews !== false,
    show_related: p.show_related !== false,
    sections: p.sections ?? [],
  };
}

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://127.0.0.1:8000";

export function apiUrl(path: string) {
  return `${API_URL}${path}`;
}

export function storeImage(path: string) {
  if (!path) return path;
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  if (path.startsWith("/media/")) return `${API_URL}${path}`;
  return path;
}

export async function fetchProducts(opts?: {
  category?: string;
  q?: string;
  maxPrice?: string;
}): Promise<CatalogProduct[]> {
  const url = new URL("/api/v1/products", API_URL);
  if (opts?.category) url.searchParams.set("category", opts.category);
  if (opts?.q) url.searchParams.set("q", opts.q);
  if (opts?.maxPrice) url.searchParams.set("max_price", opts.maxPrice);
  const response = await fetch(url, { cache: "no-store" });
  if (!response.ok) {
    throw new Error("فشل تحميل المنتجات");
  }
  const data = (await response.json()) as { products: CatalogProduct[] };
  return data.products.map(hydrateProduct);
}

export async function fetchProduct(slug: string): Promise<CatalogProduct | null> {
  const response = await fetch(`${API_URL}/api/v1/products/${slug}`, {
    cache: "no-store",
  });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error("فشل تحميل المنتج");
  const product = (await response.json()) as CatalogProduct;
  return hydrateProduct(product);
}

function hydrateReview(review: ProductReview): ProductReview {
  return {
    ...review,
    video_url: review.video_url ? storeImage(review.video_url) : "",
  };
}

export async function fetchReviews(opts?: { sku?: string; limit?: number }): Promise<ProductReview[]> {
  const url = new URL("/api/v1/reviews", API_URL);
  if (opts?.sku) url.searchParams.set("sku", opts.sku);
  if (opts?.limit) url.searchParams.set("limit", String(opts.limit));
  const response = await fetch(url, { cache: "no-store" });
  if (!response.ok) throw new Error("فشل تحميل التقييمات");
  const data = (await response.json()) as { reviews: ProductReview[] };
  return data.reviews.map(hydrateReview);
}

function hydrateProduct(product: CatalogProduct): CatalogProduct {
  const hydrated = enrichProduct(product);
  return {
    ...hydrated,
    images: hydrated.images.map(storeImage),
    back_image: hydrated.back_image ? storeImage(hydrated.back_image) : hydrated.back_image,
    reviews: product.reviews?.map(hydrateReview),
    related: product.related?.map((item) => {
      const related = enrichProduct({ ...item, related: undefined });
      return {
        ...related,
        images: related.images.map(storeImage),
        back_image: related.back_image ? storeImage(related.back_image) : related.back_image,
      };
    }),
  };
}

export function formatEgp(price: number): string {
  const grouped = String(Math.round(Math.abs(price))).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return `${price < 0 ? "−" : ""}${grouped} ج.م`;
}

export function formatWeight(weight: number, unit: string): string {
  return unit === "ml" ? `${weight} مل` : `${weight} جم`;
}

export const CATEGORY_LABELS: Record<string, string> = {
  turkish: "تركي",
  turkish_flavored: "تركي بنكهات",
  espresso: "إسبريسو",
  single_origin: "سنجل أوريجن",
  instant: "فورية",
  cold_brew: "كولد برو",
  bundle: "باقات",
};

export const CATEGORY_BLURBS: Record<string, string> = {
  turkish: "الكلاسيك المصري — غني وكثيف",
  turkish_flavored: "شوكولاتة، لوتس، بندق",
  espresso: "للماكينة والموكا بوت",
  single_origin: "أصل واحد، نكهة أوضح",
  instant: "جاهزة في ثواني",
  cold_brew: "باردة ومنقوعة ببطء",
  bundle: "باكتين مع بعض بسعر أوفر",
};

export const GRIND_LABELS: Record<string, string> = {
  whole_bean: "حبّة كاملة",
  coarse: "خشن",
  medium: "وسط",
  fine: "ناعم",
  turkish: "تركي",
};

export const ROAST_LABELS: Record<string, string> = {
  light: "فاتح",
  medium: "وسط",
  dark: "غامق",
};

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
export const CONTACT_PHONE = "01027766055";
export const CONTACT_PHONE_INTL = "201027766055";
export const CONTACT_EMAIL = "kobecupcoffee@gmail.com";
export const WHATSAPP_URL = "https://wa.me/201027766055";
export const FREE_SHIPPING_OVER = 1000;
export const SHIPPING_FLAT = 60;
export const ASSET_V = "27";

export type SiteSettings = {
  shipping_flat: number;
  free_shipping_over: number;
  hero_1: string;
  hero_2: string;
  hero_3: string;
  hero_1_title: string;
  hero_1_sub: string;
  hero_1_cta: string;
  hero_1_href: string;
  hero_2_title: string;
  hero_2_sub: string;
  hero_2_cta: string;
  hero_2_href: string;
  hero_3_title: string;
  hero_3_sub: string;
  hero_3_cta: string;
  hero_3_href: string;
  hero_title: string;
  hero_subtitle: string;
  hero_cta: string;
  hero_href: string;
  sections: Record<string, boolean>;
  about_title: string;
  about_body: string;
  footer_instagram: string;
  footer_facebook: string;
  footer_tiktok: string;
  footer_email: string;
  footer_phone: string;
  footer_offers: string[];
  legal_privacy: string;
  legal_returns: string;
  legal_terms: string;
  ga_measurement_id: string;
  meta_pixel_id: string;
  google_site_verification: string;
  category_banners: Record<string, string>;
};

export const DEFAULT_SETTINGS: SiteSettings = {
  shipping_flat: SHIPPING_FLAT,
  free_shipping_over: FREE_SHIPPING_OVER,
  hero_1: "/brand/hero-mix.png",
  hero_2: "/brand/hero-farm.jpg",
  hero_3: "/brand/cat-turkish.png",
  hero_1_title: "",
  hero_1_sub: "",
  hero_1_cta: "",
  hero_1_href: "/shop",
  hero_2_title: "",
  hero_2_sub: "",
  hero_2_cta: "",
  hero_2_href: "/about",
  hero_3_title: "",
  hero_3_sub: "",
  hero_3_cta: "",
  hero_3_href: "/shop?category=turkish",
  hero_title: "",
  hero_subtitle: "",
  hero_cta: "",
  hero_href: "/shop",
  sections: {
    hero: true,
    promises: true,
    categories: true,
    bestsellers: true,
    testimonials: true,
    about: true,
  },
  about_title: "",
  about_body: "",
  footer_instagram: "https://www.instagram.com/kobecup_coffee/",
  footer_facebook: "https://www.facebook.com/kobecupcoffee",
  footer_tiktok: "https://www.tiktok.com/@kobecup_coffee",
  footer_email: CONTACT_EMAIL,
  footer_phone: CONTACT_PHONE,
  footer_offers: [
    "دفع عند الاستلام",
    "توصيل خلال 2–4 أيام",
    "استرجاع خلال 48 ساعة",
    "تحميص طازج على دفعات",
  ],
  legal_privacy: "",
  legal_returns: "",
  legal_terms: "",
  ga_measurement_id: "",
  meta_pixel_id: "",
  google_site_verification: "",
  category_banners: {
    turkish: "/brand/cat-turkish.png",
    turkish_flavored: "/brand/cat-flavored.png",
    espresso: "/brand/cat-espresso.png",
    single_origin: "/brand/cat-single.png",
    instant: "/brand/cat-instant.png",
    cold_brew: "/brand/cat-coldbrew.png",
    bundle: "/brand/hero-mix.png",
  },
};

export async function fetchSettings(): Promise<SiteSettings> {
  try {
    const response = await fetch(`${API_URL}/api/v1/settings`, { cache: "no-store" });
    if (!response.ok) return DEFAULT_SETTINGS;
    const data = (await response.json()) as Partial<SiteSettings>;
    return {
      ...DEFAULT_SETTINGS,
      ...data,
      category_banners: { ...DEFAULT_SETTINGS.category_banners, ...data.category_banners },
      sections: { ...DEFAULT_SETTINGS.sections, ...data.sections },
      footer_offers:
        data.footer_offers && data.footer_offers.length > 0
          ? data.footer_offers
          : DEFAULT_SETTINGS.footer_offers,
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function asset(path: string) {
  if (!path) return path;
  const resolved = storeImage(path);
  if (resolved.startsWith("http://") || resolved.startsWith("https://")) return resolved;
  const clean = resolved.split("?")[0];
  return `${clean}?v=${ASSET_V}`;
}

export function shippingCopy(
  locale: "ar" | "en",
  settings?: Pick<SiteSettings, "shipping_flat" | "free_shipping_over"> | null,
) {
  const flat = settings?.shipping_flat ?? SHIPPING_FLAT;
  const free = settings?.free_shipping_over ?? FREE_SHIPPING_OVER;
  if (locale === "en") {
    return {
      deliver: `2–4 business days · ${flat} EGP, free over ${free}.`,
      about: `Roasted in Egypt. Turkish coffee in 250 g with three roast colours, and 200 g single origin for filter. Free shipping over ${free} EGP.`,
      terms: `Prices are in EGP and include tax. Shipping inside Egypt: ${flat} EGP, free over ${free} EGP.`,
      aboutPage: `Shipping is ${flat} EGP inside Egypt, free on orders over ${free} EGP.`,
    };
  }
  return {
    deliver: `من 2 إلى 4 أيام عمل · ${flat} ج.م، ومجاني فوق ${free}.`,
    about: `محمّصة في مصر. تركي 250 جم بثلاث ألوان تحميص، وسنجل أوريجن 200 جم للفيلتر. الشحن مجاني فوق ${free} ج.م.`,
    terms: `الأسعار بالجنيه المصري وتشمل الضريبة. الشحن داخل مصر: ${flat} جنيه، ومجاني فوق ${free} جنيه.`,
    aboutPage: `الشحن ${flat} ج.م داخل مصر، ومجاني للطلبات فوق ${free} ج.م.`,
  };
}
