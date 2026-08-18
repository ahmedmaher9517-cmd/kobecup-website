# Admin catalog + flexible product page

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Let a non-developer add/edit a product with photos from admin, and turn product-page sections on or off plus add extra text blocks per SKU.

**Architecture:** Keep one `CatalogProduct` row. Add a `pdp` JSON object (defaults so old `state.json` still loads). Admin-web becomes a photo grid + a short form. The storefront PDP reads `pdp` and skips hidden blocks. No homepage builder and no Shopify-style dashboard in this slice.

**Tech Stack:** FastAPI (`CatalogProduct`, `upsert_catalog_product`, `/api/v1/admin/products`), Next.js admin-web catalog page, Next.js storefront `src/app/product/[slug]/page.tsx`.

## Global Constraints

- Secrets stay in `kobecup-backend` only. Frontends never talk to Supabase.
- Storefront tables stay in the `storefront` schema if DB is on.
- Arabic/RTL first. Prices EGP.
- Do not change D5 shipping (60 / free over 1000) or flip live Paymob.
- Existing products must keep working if `pdp` is missing (all current sections stay visible).
- Do not build a free-form page builder. Extra sections are title + body only.

## Out of this slice

Shopify-like home dashboard, homepage section editor, Klaviyo/Valu/pixels, staff roles.

---

### Task 1: `pdp` field on the product

**Files:**
- Modify: `kobecup-backend/app/catalog_csv.py` (`CatalogProduct`)
- Modify: `kobecup-backend/app/commerce.py` (`upsert_catalog_product`)
- Modify: `kobecup-backend/app/db.py` (`product_row` / `product_from_row`)
- Modify: `kobecup-backend/app/main.py` (`ProductBody`)
- Modify: `kobecup-backend/app/seed.py` (`product_to_dict`)
- Test: `kobecup-backend/tests/test_pdp.py`

**Interfaces:**
- Produces: `PdpSection = {"title": str, "body": str}`
- Produces: `PdpLayout` default:

```python
{
    "badge": "",
    "show_english": True,
    "show_brew": True,
    "show_reviews": True,
    "show_related": True,
    "sections": [],  # list[{"title": str, "body": str}] max 6
}
```

- `CatalogProduct.pdp: dict` default as above.
- `upsert_catalog_product` copies `fields["pdp"]` if present, else default.
- `product_to_dict` includes `pdp`.

- [ ] **Step 1: Write the failing test**

```python
from app.commerce import upsert_catalog_product
from app.seed import load_seed_products, product_to_dict

def test_pdp_defaults_when_missing():
    catalog = load_seed_products()
    product = upsert_catalog_product(catalog, {
        "sku": catalog[0].sku,
        "category": catalog[0].category,
        "name_ar": catalog[0].name_ar,
        "name_en": catalog[0].name_en,
        "description_ar": catalog[0].description_ar,
        "description_en": catalog[0].description_en,
        "weight": catalog[0].weight,
        "price": catalog[0].price,
        "stock": catalog[0].stock,
        "grind_options": catalog[0].grind_options,
    })
    assert product.pdp["show_brew"] is True
    assert product.pdp["sections"] == []

def test_pdp_extra_section_roundtrip():
    catalog = load_seed_products()
    product = upsert_catalog_product(catalog, {
        "sku": catalog[0].sku,
        "category": catalog[0].category,
        "name_ar": catalog[0].name_ar,
        "name_en": catalog[0].name_en,
        "description_ar": catalog[0].description_ar,
        "description_en": catalog[0].description_en,
        "weight": catalog[0].weight,
        "price": catalog[0].price,
        "stock": catalog[0].stock,
        "grind_options": catalog[0].grind_options,
        "pdp": {
            "badge": "تحميص الأسبوع",
            "show_english": False,
            "show_brew": False,
            "show_reviews": True,
            "show_related": False,
            "sections": [{"title": "نوتات الطعم", "body": "شوكولاتة وتين"}],
        },
    })
    dumped = product_to_dict(product)
    assert dumped["pdp"]["badge"] == "تحميص الأسبوع"
    assert dumped["pdp"]["show_brew"] is False
    assert dumped["pdp"]["sections"][0]["title"] == "نوتات الطعم"
```

- [ ] **Step 2: Run test to verify it fails**

Run: `python -m pytest tests/test_pdp.py -q` from `kobecup-backend`  
Expected: FAIL (`CatalogProduct` has no `pdp`)

- [ ] **Step 3: Add `pdp` with defaults and wire upsert + dict + ProductBody**

Keep defaults so `persist.py` `Order`-style field filtering still loads old catalog rows.

- [ ] **Step 4: Run tests**

Run: `python -m pytest tests/test_pdp.py tests/test_commerce.py -q`  
Expected: PASS

---

### Task 2: Storefront PDP respects `pdp`

**Files:**
- Modify: `kobecup-storefront/src/lib/catalog.ts` (`CatalogProduct` type)
- Modify: `kobecup-storefront/src/app/product/[slug]/page.tsx`

**Interfaces:**
- Consumes: `product.pdp` from `/api/v1/products/{slug}`
- If `pdp` missing, treat as all `show_* = true`, `badge = ""`, `sections = []`

Behavior:
- `badge` → extra Badge next to category
- `show_english` false → hide `description_en`
- `show_brew` false → hide brew block even if `brew_ar` is set
- `show_reviews` false → hide reviews section and the reviews link
- `show_related` false → hide related grid
- `sections` → render after description, before brew, title + `whitespace-pre-line` body

- [ ] **Step 1: Extend the TypeScript type**

```ts
export type PdpLayout = {
  badge?: string;
  show_english?: boolean;
  show_brew?: boolean;
  show_reviews?: boolean;
  show_related?: boolean;
  sections?: Array<{ title: string; body: string }>;
};
```

- [ ] **Step 2: Gate each block in `page.tsx` with the flags above**
- [ ] **Step 3: Run** `npx tsc --noEmit` in `kobecup-storefront`  
Expected: PASS

---

### Task 3: Admin catalog — photos first, easy add, PDP toggles

**Files:**
- Modify: `kobecup-admin-web/src/app/catalog/page.tsx`
- Modify: `kobecup-admin-web/src/lib/format.ts` only if needed for labels

**Interfaces:**
- Consumes: inventory products including `images` and `pdp`
- Reuses: existing `POST /api/v1/admin/upload` and `POST /api/v1/admin/products`

UI:
- Top: button «منتج جديد» that clears the form
- Grid of cards: large image, name, price, stock, published badge, تعديل
- Edit panel (not a 20-field wall): name_ar, price, stock, category, description_ar, 3 image drop zones with previews, published
- Advanced (collapsed): sku, name_en, weight, grind, brew, description_en
- **مرونة صفحة المنتج:** badge text, checkboxes for english/brew/reviews/related, up to 6 extra sections (title + body, add/remove)

Save sends the same product payload plus `pdp`.

- [ ] **Step 1: Card grid with `previewSrc` images (already used in the table)**
- [ ] **Step 2: Collapse advanced fields; keep upload on image slots**
- [ ] **Step 3: PDP checkboxes + extra sections editor**
- [ ] **Step 4: Run** `npx tsc --noEmit` in `kobecup-admin-web`  
Expected: PASS

---

### Task 4: Admin mobile — show the photo, don’t rebuild the form

**Files:**
- Modify: `kobecup-admin-mobile/App.tsx` catalog tab
- Modify: `kobecup-admin-mobile/lib.ts` (`Product.images` already exists)

- [ ] **Step 1: Show first image above the product name if `images[0]` exists (prefix `/media/` with `API`)**
- [ ] **Step 2: Leave add/PDP editing on admin-web only (phone is for stock + glance)**

---

## Done when

1. A new product can be added from admin-web with a photo and Arabic description and appears on `/shop`.
2. Hiding brew/reviews/related on one SKU hides those blocks on that PDP only.
3. An extra section «نوتات الطعم» shows on that PDP after save.
4. Old products with no `pdp` look the same as today.
