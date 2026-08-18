import type { CatalogProduct } from "@/lib/catalog";

// Each SKU maps to a single clean pack image: bag cut out on a transparent
// canvas, fully visible, at a uniform size — no shadows or other effects.
// Product names/mapping are refined by the owner later; a few SKUs share a
// design where no distinct artwork exists yet.
const IMAGES: Record<string, string[]> = {
  "TRK-REG-PLAIN": ["/brand/packs/trk-reg-plain.png"],
  "TRK-SPC-PLAIN": ["/brand/packs/trk-spc.png"],
  "TRK-REG-SPICED": ["/brand/packs/trk-reg-spiced.png"],
  "TRK-SPC-SPICED": ["/brand/packs/trk-spc-spiced.png"],
  "TRK-FLV-CHOC": ["/brand/packs/trk-flv-choc.png"],
  "TRK-FLV-LOTUS": ["/brand/packs/trk-flv-lotus.png"],
  "TRK-FLV-HAZEL": ["/brand/packs/trk-flv-hazel.png"],
  "TRK-FLV-FRENCH": ["/brand/packs/trk-flv-french.png"],
  "ESP-REG": ["/brand/packs/esp.png"],
  "ESP-SPC": ["/brand/packs/esp.png"],
  "SO-GTM": ["/brand/packs/so-gtm.png"],
  "SO-YIRG": ["/brand/packs/so-eth.png"],
  "SO-NIC": ["/brand/packs/so-nic.png"],
  "SO-CR": ["/brand/packs/so-cr.png"],
  "SO-YEM": ["/brand/packs/so-yem.png"],
  "SO-PER": ["/brand/packs/so-per.png"],
  "SO-KEN": ["/brand/packs/so-ken.png"],
  "SO-BRA": ["/brand/packs/so-bra.png"],
  "SO-DCF": ["/brand/packs/so-dcf.png"],
  "INST-100": ["/brand/packs/instant.png"],
  "CB-200": ["/brand/packs/cb-200.png"],
  "BUNDLE-HOUSE": ["/brand/packs/trk-reg-plain.png", "/brand/packs/esp.png"],
  "BUNDLE-FILTER": ["/brand/packs/so-gtm.png", "/brand/packs/so-per.png"],
  "BUNDLE-MORNING": ["/brand/packs/trk-reg-plain.png", "/brand/packs/cb-200.png"],
};

type Copy = { description_ar: string; description_en: string; brew_ar: string; brew_en: string };

const TURKISH_BREW_AR = `في الكنكة:
1. حط مية ساقعة بمقدار الفنجان.
2. ضيف معلقة قهوة تركي ناعمة لكل فنجان (سكر لو بتحب، من الأول).
3. على نار هادية من 3 إلى 4 دقايق، من غير تقليب مستمر.
4. لما الوش يطلع رغوة غامقة، شيليها قبل ما تغلي وتفيض.
5. وزّع الرغوة على الفناجين، بعدين القهوة. استنى ثواني عشان الرواسب تهدى.`;

const TURKISH_BREW_EN = `In a cezve (kanaka):
1. Add cold water, one cup at a time.
2. Add one heaping teaspoon of extra-fine Turkish coffee per cup (sugar now, if you want it).
3. Heat slowly for 3–4 minutes. Do not rush a rolling boil.
4. When dark foam rises, lift the pot just before it overflows.
5. Share the foam, then pour. Let the grounds settle before the first sip.`;

const COPY: Record<string, Copy> = {
  "TRK-REG-PLAIN": {
    description_ar:
      "تركي سادة، 250 جم. شوكولاتة وكثافة، رغوة كنكة. تحميص فاتح أو وسط أو غامق بنفس السعر.",
    description_en:
      "Plain Turkish, 250 g. Chocolate and density, cezve foam. Light, medium, or dark roast at the same price.",
    brew_ar: TURKISH_BREW_AR,
    brew_en: TURKISH_BREW_EN,
  },
  "TRK-REG-SPICED": {
    description_ar: "تركي محوج، 250 جم. حبهان دافي وجسم ثقيل. كوباية الضيافة في الكنكة.",
    description_en: "Spiced Turkish, 250 g. Warm cardamom and a heavy body. The hospitality cezve cup.",
    brew_ar: TURKISH_BREW_AR,
    brew_en: TURKISH_BREW_EN,
  },
  "TRK-SPC-PLAIN": {
    description_ar: "تركي سبيشال سادة، 250 جم. جسم أوضح ورغوة أثبت من الريجولر. نفس طقس الكنكة.",
    description_en:
      "Special plain Turkish, 250 g. Clearer body and steadier foam than the regular lot. Same cezve ritual.",
    brew_ar: TURKISH_BREW_AR,
    brew_en: TURKISH_BREW_EN,
  },
  "TRK-SPC-SPICED": {
    description_ar: "تركي سبيشال محوج، 250 جم. حبهان أوضح ونهاية طويلة. التحميص الغامق ما بيغطّيش التوابل.",
    description_en:
      "Special spiced Turkish, 250 g. Clearer cardamom and a long finish. Dark roast does not bury the spice.",
    brew_ar: TURKISH_BREW_AR,
    brew_en: TURKISH_BREW_EN,
  },
  "TRK-FLV-CHOC": {
    description_ar: "تركي بنكهة الشوكولاتة، 250 جم. شوكولاتة ناعمة فوق قهوة كنكة كثيفة.",
    description_en: "Chocolate Turkish, 250 g. Soft chocolate over a dense cezve cup.",
    brew_ar: TURKISH_BREW_AR,
    brew_en: TURKISH_BREW_EN,
  },
  "TRK-FLV-LOTUS": {
    description_ar: "تركي بنكهة اللوتس، 250 جم. حلاوة كراميل وبسكويت، رغوة ثابتة.",
    description_en: "Lotus Turkish, 250 g. Caramel-biscuit sweetness and dense foam.",
    brew_ar: TURKISH_BREW_AR,
    brew_en: TURKISH_BREW_EN,
  },
  "TRK-FLV-HAZEL": {
    description_ar: "تركي بنكهة البندق، 250 جم. مكسرات محمّصة فوق قهوة تركي كثيفة.",
    description_en: "Hazelnut Turkish, 250 g. Roasted nuts over a dense Turkish base.",
    brew_ar: TURKISH_BREW_AR,
    brew_en: TURKISH_BREW_EN,
  },
  "TRK-FLV-FRENCH": {
    description_ar: "تركي بنكهة فرنش، 250 جم. فانيليا وكريمة مع رغوة الكنكة.",
    description_en: "French-flavour Turkish, 250 g. Vanilla and cream with cezve foam.",
    brew_ar: TURKISH_BREW_AR,
    brew_en: TURKISH_BREW_EN,
  },
  "ESP-REG": {
    description_ar: "إسبريسو يومي، 250 جم. شوكولاتة وكريمة، 80٪ أرابيكا و20٪ روبوستا. للماكينة والموكا بوت.",
    description_en:
      "Everyday espresso, 250 g. Chocolate and crema, 80% Arabica and 20% Robusta. For machines and moka pots.",
    brew_ar: `إسبريسو: اطحن ناعم، 18 جم في البورتافيلتر، استخرج حوالي 36 جم في 25–30 ثانية.\nموكا بوت: املأ الخزان مية سخنة، الفلتر بن وسط-ناعم من غير كبس شديد.`,
    brew_en: `Espresso: fine grind, 18 g in, about 36 g out in 25–30 seconds.\nMoka pot: fill the boiler with hot water; medium-fine grind, do not tamp hard.`,
  },
  "ESP-SPC": {
    description_ar: "إسبريسو سبيشال، 250 جم. 100٪ أرابيكا، كريمة أسمك ومشروبات بالحليب.",
    description_en: "Special espresso, 250 g. 100% Arabica, thicker crema, built for milk drinks.",
    brew_ar: `إسبريسو: نفس المعيار 1:2. لو اللاتيه مرّ، اطحن أنعم درجة أو قصّر الاستخراج ثانيتين.`,
    brew_en: `Espresso at a 1:2 ratio. If milk drinks taste sharp, grind a notch finer or shorten the shot by two seconds.`,
  },
  "SO-GTM": {
    description_ar: "سنجل أوريجن جواتيمالا، 200 جم. شوكولاتة وكاكاو، ينفع فيلتر أو كيمكس.",
    description_en: "Guatemala single origin, 200 g. Chocolate and cocoa — built for V60 or Chemex.",
    brew_ar: POUR_AR(),
    brew_en: POUR_EN(),
  },
  "SO-YIRG": {
    description_ar: "يرجاتشيف إثيوبي، 200 جم. ورديات وحمضيات خفيفة. أفضل كوب على فيلتر بفتحة واسعة.",
    description_en: "Ethiopian Yirgacheffe, 200 g. Floral and light citrus. Best as a wide-pour filter cup.",
    brew_ar: POUR_AR(),
    brew_en: POUR_EN(),
  },
  "SO-NIC": {
    description_ar: "نيكاراجوا، 200 جم. جسم ناعم وسكر بني. هادي في الفيلتر، وثابت في المكبس.",
    description_en: "Nicaragua, 200 g. Soft body and brown sugar. Calm on filter, steady in a press.",
    brew_ar: POUR_AR(),
    brew_en: POUR_EN(),
  },
  "SO-CR": {
    description_ar: "كوستاريكا، 200 جم. حلاوة عسل ونظافة عالية. كوب الصباح على V60.",
    description_en: "Costa Rica, 200 g. Honey sweetness and a clean finish. A morning V60.",
    brew_ar: POUR_AR(),
    brew_en: POUR_EN(),
  },
  "SO-YEM": {
    description_ar: "يمني، 200 جم. فواكه مجففة وتوابل. يتحمّل تحضير أبطأ في الفيلتر.",
    description_en: "Yemeni, 200 g. Dried fruit and spice. Takes a slower filter pour.",
    brew_ar: POUR_AR(),
    brew_en: POUR_EN(),
  },
  "SO-PER": {
    description_ar: "بيرو، 200 جم. بندق وكراميل، حموضة منخفضة. سهل لكل الطرق اليدوية.",
    description_en: "Peru, 200 g. Hazelnut and caramel, low acidity. Easy across manual brews.",
    brew_ar: POUR_AR(),
    brew_en: POUR_EN(),
  },
  "SO-KEN": {
    description_ar: "كينيا، 200 جم. حموضة توت أسود ووضوح عالي. أفضل كوب فاتح على فيلتر.",
    description_en: "Kenya, 200 g. Blackcurrant acidity and high clarity. Best as a brighter filter cup.",
    brew_ar: POUR_AR(),
    brew_en: POUR_EN(),
  },
  "SO-BRA": {
    description_ar: "برازيلي، 200 جم. شوكولاتة وفول سوداني. أساس ممتاز للإسبريسو المنزلي كمان.",
    description_en: "Brazil, 200 g. Chocolate and peanut. Also a solid base for home espresso.",
    brew_ar: POUR_AR(),
    brew_en: POUR_EN(),
  },
  "SO-DCF": {
    description_ar: "منزوع الكافيين، 200 جم. نفس طقس الفيلتر من غير كافيين الليل.",
    description_en: "Decaf, 200 g. The same filter ritual without evening caffeine.",
    brew_ar: POUR_AR(),
    brew_en: POUR_EN(),
  },
  "INST-100": {
    description_ar: "فورية، 100 جم. نكهة كاملة في ثواني. معلقة، مية تحت الغليان، تقليبة.",
    description_en: "Instant, 100 g. Full flavour in seconds. A spoon, water just off the boil, a stir.",
    brew_ar: `حط معلقة في الفنجان، صب مية سخنة مش بتغلي، وقلّب لحد الذوبان. freeze لو حابب آيس.`,
    brew_en: `One spoon in the cup, water just off the boil, stir until dissolved. Add ice if you want it cold.`,
  },
  "CB-200": {
    description_ar: "كولد برو، 200 مل. ناعم وحمضية أقل. جاهز على التلج.",
    description_en: "Cold brew, 200 ml. Smooth, lower acidity. Ready over ice.",
    brew_ar: `رجّ كويس. صب على تلج. لو حابب تخفّفه، زوّد مية ساقعة مش سخنة.`,
    brew_en: `Shake well. Pour over ice. If you want it lighter, add cold water — not hot.`,
  },
  "BUNDLE-HOUSE": {
    description_ar: "باقة البيت: تركي سادة 250 جم وإسبريسو يومي 250 جم. شوكولاتة وكثافة في الكنكة والماكينة.",
    description_en:
      "House bundle: plain Turkish 250 g and everyday espresso 250 g. Chocolate and density for cezve and machine.",
    brew_ar: "",
    brew_en: "",
  },
  "BUNDLE-FILTER": {
    description_ar: "باقة الفيلتر: جواتيمالا وبيرو، 200 جم لكل باكت. شوكولاتة وكراميل لحد نهاية الأسبوع.",
    description_en: "Filter bundle: Guatemala and Peru, 200 g each. Chocolate and caramel for the week.",
    brew_ar: "",
    brew_en: "",
  },
  "BUNDLE-MORNING": {
    description_ar: "باقة الصباح: تركي سادة 250 جم وكولد برو 200 مل. كنكة، أو كوباية باردة لو الوقت ضيق.",
    description_en:
      "Morning bundle: plain Turkish 250 g and cold brew 200 ml. Cezve, or a cold cup when time is short.",
    brew_ar: "",
    brew_en: "",
  },
};

function POUR_AR() {
  return `فيلتر V60:
1. اطحن وسط-ناعم، 15 جم قهوة لـ 250 جم مية.
2. بلّل الورق، ارمي مية البلّ.
3. صب 45 جم وانتظر 30 ثانية (بلوم).
4. كمّل دوائر هادية لحد 250 جم في حوالي 2:30–3:00 دقايق.`;
}
function POUR_EN() {
  return `V60:
1. Medium-fine grind, 15 g coffee to 250 g water.
2. Rinse the paper and discard the rinse.
3. Bloom with 45 g for 30 seconds.
4. Pour slow circles to 250 g in about 2:30–3:00.`;
}

export const CATEGORY_BANNERS: Record<string, string> = {
  turkish: "/brand/cat-turkish.png",
  turkish_flavored: "/brand/cat-flavored.png",
  espresso: "/brand/cat-espresso.png",
  single_origin: "/brand/cat-single.png",
  instant: "/brand/cat-instant.png",
  cold_brew: "/brand/cat-coldbrew.png",
  bundle: "/brand/hero-mix.png",
};

export const CATEGORY_PACKS: Record<string, string> = {
  turkish: "/brand/packs/trk-reg-plain.png",
  turkish_flavored: "/brand/packs/trk-flv-hazel.png",
  espresso: "/brand/packs/esp.png",
  single_origin: "/brand/packs/so-gtm.png",
  instant: "/brand/packs/instant.png",
  cold_brew: "/brand/packs/cb-200.png",
  bundle: "/brand/packs/trk-reg-plain.png",
};

/** Front pack path → back-of-bag photo. */
export const PACK_BACKS: Record<string, string> = {};

const BACK_BY_SKU: Record<string, string> = {};

export function enrichProduct(product: CatalogProduct): CatalogProduct {
  const copy = COPY[product.sku];
  const images = IMAGES[product.sku] ?? product.images;
  const roastSku = product.sku.startsWith("TRK-REG-") || product.sku.startsWith("TRK-SPC-");
  return {
    ...product,
    images,
    description_ar: copy?.description_ar || product.description_ar,
    description_en: copy?.description_en || product.description_en,
    brew_ar: product.brew_ar || copy?.brew_ar,
    brew_en: product.brew_en || copy?.brew_en,
    roast_captions: product.roast_captions?.length
      ? product.roast_captions
      : roastSku && images.length >= 3
        ? ["تحميص فاتح", "تحميص وسط", "تحميص غامق"]
        : undefined,
    back_image:
      product.back_image ||
      BACK_BY_SKU[product.sku] ||
      (IMAGES[product.sku]?.[0] ? PACK_BACKS[IMAGES[product.sku][0]] : undefined),
  };
}
