# Kobe Cup — Ecosystem Blueprint (V4)

This document is the durable source of truth for the Kobe Cup ecosystem: architecture,
constraints, scope, and phase order. It describes *what* is being built and *why*.

Agent operating instructions live in `AGENTS.md`. Resolved choices live in `DECISIONS.md`.
Blockers live in `BLOCKED.md`.

---

## 1. Goal

Replace the current Shopify storefront with a custom e-commerce system where the
conversion features (upsell, abandoned cart recovery, reviews, search, loyalty) are
built natively rather than bought as third-party apps.

Market: Egypt. Currency: EGP. Primary language: Arabic (RTL), with English secondary.

---

## 2. The Four Pillars

Each pillar is a separate folder and repository. Code is never shared by copy between them.

| Pillar | Stack | Role |
|---|---|---|
| `kobecup-storefront` | Next.js + Tailwind + shadcn/ui, on Cloudflare Pages | Customer-facing storefront |
| `kobecup-admin-web` | Next.js | Internal dashboard: analytics, operations, ERP data |
| `kobecup-admin-mobile` | React Native (Expo) | Admin app: live orders + push notifications |
| `kobecup-backend` | FastAPI | The "Brain": payments, shipping, ERP sync, OTP, notifications |

Expected layout on disk:

```text
kobetech/
├── kobecup-storefront/
├── kobecup-admin-web/
├── kobecup-admin-mobile/
└── kobecup-backend/
```

---

## 3. Hard Constraints

These are non-negotiable and apply to every phase.

1. **Secrets live only in `kobecup-backend`.** No API keys, tokens, or provider
   credentials in storefront, admin-web, or admin-mobile code or environment.
2. **Frontend and mobile never talk to Supabase directly.** All data access goes
   through `kobecup-backend`.
3. **Schema isolation.** Supabase is shared with the ERP, but all storefront tables
   live in a separate `storefront` schema. The ERP's `public` schema is read-only
   at most, and never written to by storefront code.
4. **No mixing pillars.** Never place code for one pillar inside another's folder.
5. **Money and messaging are always test mode** unless a human explicitly approves
   otherwise, in writing, for that specific action.
6. **Catalog management is no-code.** Adding, editing, and removing products must never
   require a developer, a terminal, or a code change. Every catalog operation is done
   through a browser UI by a non-technical person.

---

## 4. Open Decisions (must be resolved before the phases that depend on them)

These are unresolved. Do not invent an answer — ask, then record it in `DECISIONS.md`.

| # | Open question | Blocks |
|---|---|---|
| ~~D1~~ | ~~How does the product catalog get into the system?~~ **Resolved: Excel/CSV import.** See `DECISIONS.md`. | — |
| ~~D2~~ | ~~Next.js version and Cloudflare adapter?~~ **Resolved: Next.js App Router + OpenNext Cloudflare.** | — |
| ~~D3~~ | ~~SMS/OTP provider?~~ **Resolved: test-double OTP; live SMS later.** | — |
| ~~D4~~ | ~~Payment?~~ **Resolved: COD + Paymob sandbox session (test only).** | — |
| ~~D5~~ | ~~Shipping?~~ **Resolved: 60 EGP / free over 1,000; Bosta + Aramex adapters.** | — |
| ~~D6~~ | ~~VAT?~~ **Resolved: prices include VAT.** | — |
| ~~D7~~ | ~~Loyalty redemption?~~ **Resolved: 100 points = 10 EGP.** | — |
| ~~D8~~ | ~~Recovery channel?~~ **Resolved: SMS outbox until WhatsApp is approved.** | — |
| ~~D9~~ | ~~Image delivery.~~ Folded into D12. | — |
| ~~D10~~ | ~~Variant dimensions?~~ **Resolved: grind only, and it does not affect price.** | — |
| ~~D11~~ | ~~Weight slots?~~ **Resolved: weight is fixed per product, not a variant.** | — |
| ~~D12~~ | ~~Which image host?~~ **Resolved: Cloudflare R2.** | — |
| ~~D15~~ | ~~Cloudflare for storage or for the database?~~ **Resolved: images only. The database stays on Supabase.** | — |
| ~~D13~~ | ~~SKU scheme?~~ **Resolved: `CATEGORY-PRODUCT`; variant SKUs append grind.** | — |
| ~~D14~~ | ~~Arabic descriptions?~~ **Resolved: yes. Copy is in `docs/catalog-copy.md`.** | — |

---

## 5. Requires a Human (cannot be done autonomously)

Work in these areas can be *built*, but cannot be *verified* without a person.
Build against a test double, then hand off.

- Creating merchant/provider accounts and obtaining credentials
- Any live payment transaction
- Receiving a real OTP on a real phone number
- WhatsApp Business API onboarding and Meta template approval
- Push notifications on a physical device
- DNS changes and production cutover

---

## 6. Phase Order

The ordering principle: build something visible and demoable first, add money and
identity second, make it launch-safe third, and only then add conversion features.

### Phase 0 — Foundations
Unblocks everything else. Nothing below can start until this is done.

- Resolve D2, D11, and D12. **Done.**
- Define the catalog data model in the `storefront` schema: products, variants,
  images, categories, stock.
- **Define the sheet template and publish it as `docs/catalog-template.csv`.**
  The sheet's columns are a contract between the data model and the person filling it in.
  Design both together, in this phase — not at the end.
- Build the bulk import page and its backend, per section 7 path A.
- Create a seed dataset of ~20 realistic products so Phases 1 and 2 have something
  to render. The real catalog arrives later; development must not wait for it.
- Scaffold `kobecup-storefront` and confirm a deployment to Cloudflare Pages works.
- Set up environment separation: local, staging, production.

**Done when:** a non-technical person can download the template, fill it in, upload it
through the browser, and see the products on a deployed page — without a developer.

### Phase 1 — Browse
- Design system from brand guidelines. Reference fusion: Blue Tokai + Verve Coffee Roasters.
- Home, Shop (listing), and Product Detail pages.
- Category segments, taken from the real catalog: Turkish, Flavored Turkish, Espresso,
  Single Origin, plus instant and cold brew. See `docs/catalog-audit.md`.
- Arabic/RTL layout and EGP formatting from the start, not retrofitted.
- Images via Next.js Image.

**Done when:** a visitor can browse the full catalog on a deployed URL, in Arabic, on mobile and desktop.

### Phase 2 — Buy
- Cart (persisted for guests and logged-in customers).
- Phone + OTP authentication in `kobecup-backend`. Short expiry (~5 min), OTP never
  stored in plain text, rate-limited.
- `customers` table: phone, name, points_balance, created_at. Session/JWT handling.
- Auth is required at checkout, not at browse.
- Address capture and shipping cost (per D5).
- Checkout and payment via backend webhook (per D4). Test mode only.
- Order model and order state machine: pending → paid → fulfilled → delivered,
  plus cancelled and refunded.
- Stock decrement on order.

**Done when:** a test order completes end to end and lands in the database in the
correct state, with no token or secret visible in network traffic.

### Phase 3 — Launch Readiness
This phase is what makes replacing Shopify safe. It is not optional.

- **Minimal product admin UI** — add, edit, and unpublish a single product, per
  section 7 path B. Required by constraint 6; the store cannot launch without it.
- **301 redirects from all existing Shopify URLs.** Losing these loses search
  rankings and real revenue.
- SEO: metadata, sitemap, structured data for products.
- Transactional email: order confirmation, shipping notification.
- Legal pages: returns, refunds, privacy, terms.
- Refund and return handling.
- Analytics and error monitoring.
- Performance budget and Core Web Vitals check.

**Done when:** the site could take real traffic without losing search visibility or
leaving a customer without an order confirmation, and the catalog can be maintained
without a developer.

### Phase 4 — Conversion Features
Only after the core is launch-ready. Each item is independently shippable.

- Predictive search with category and price filters.
- Cart drawer with cross-sell, bundle suggestions, and automatic bundle discounts.
- Product reviews, restricted to verified buyers.
- Loyalty points: earn 1 point per 10 EGP; redemption per D7.
- Post-purchase one-click upsell on the confirmation page.
- Abandoned cart recovery: log cart, customer, and timestamp; send a recovery
  message after a delay window with a unique discount code (per D8).

**Done when:** each feature is verified individually. Do not gate the whole phase
on the one that needs external approval.

### Phase 5 — Admin Web
- Scaffold `kobecup-admin-web` with authentication and roles.
- Analytics: revenue, average order value, conversion rate, top products.
- Tables for Inventory, Orders, Customers.
- Discount and coupon management.
- Abandoned cart monitoring and marketing broadcast triggers.

**Done when:** the dashboard reflects live data and a discount code created in the
UI applies correctly at checkout.

### Phase 6 — Admin Mobile
Lowest priority. Nothing in the storefront depends on it.

- Scaffold `kobecup-admin-mobile` (Expo).
- Dashboard and orders list.
- Expo push notifications for new orders.

**Done when:** a test order triggers a push notification and the orders list matches admin-web.

---

## 7. Catalog Management

Per constraint 6, everything here is done by a non-technical person in a browser.
There are two paths, and both are built in Phase 0.

### Path A — Bulk import from a sheet

Used to load the initial catalog after the storefront is built, and for large updates later.

**Where it lives:** the parsing and writing happen in `kobecup-backend`, because it writes
to the `storefront` schema and constraint 2 forbids the browser touching Supabase directly.

**It is a page, not a script.** A protected upload page with a file picker, a preview of
what will change, and a confirm button. Never a command a developer has to run.

**Requirements:**

- **Validate before writing.** Reject the whole file on error rather than importing half a
  catalog. Report errors by row and column, in plain language, so they can be fixed in the sheet.
- **Preview then confirm.** Show what will be added, updated, and left alone before writing.
- **Idempotent.** Re-importing the same sheet updates existing rows instead of creating
  duplicates. Match on SKU.
- **Downloadable template.** The empty template is available from the same page, so the
  columns in use are never in doubt.

**Sheet shape:**

- One row per product. Variants live in separate columns, capped per D11.
- Each variant needs its own price and stock, so variant columns come in sets
  (name, price, stock) rather than a single column.
- Images are public URLs in the sheet, per D9. The importer validates that each URL
  resolves and points at an image before accepting the row.

**Required columns at minimum:** SKU, name (Arabic and English), category, price in EGP,
stock quantity, description, image URLs.

### Path B — Single product add and edit

Used day to day, for adding one product or fixing one price. A form in the admin UI
covering the same fields as the sheet, including image URLs and variants.

This is not a Phase 5 nicety. Constraint 6 means the store cannot launch without it,
so a minimal version ships in Phase 3.

### Risk to manage

The sheet is the entry point for the entire catalog. A silent mis-parse — a price read
as text, a decimal separator misread, a truncated SKU, a dead image link — puts wrong
prices or broken pages in front of customers. Validation is not optional polish here.

---

## 8. Out of Scope for Now

Recorded so they are not silently forgotten: multi-warehouse inventory,
subscriptions, B2B/wholesale pricing, gift cards, multi-currency.
