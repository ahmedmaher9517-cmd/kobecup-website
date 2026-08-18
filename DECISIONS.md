# Decisions

A log of resolved choices. Each entry is final until explicitly revisited here.
Open questions live in `BLUEPRINT.md` section 4.

---

## D1 — Catalog is loaded from an Excel/CSV sheet

**Date:** 2026-08-13
**Status:** Resolved.

The Shopify Admin API is ruled out. No Shopify migration script will be built.
The catalog will be uploaded from an Excel/CSV sheet, filled in by hand, after the
storefront is built.

**Therefore:**
- Do not request or store Shopify credentials.
- Do not depend on Shopify for products, images, or variants.
- The catalog data model is designed independently of Shopify's structure.
- The importer lives in `kobecup-backend`. See `BLUEPRINT.md` section 7.

**Built during Phase 0, not at the end.** Two things are designed up front even though
the real data arrives last: the sheet template (its columns are the contract with the
data model) and the importer itself. Leaving either to the end means discovering at
launch that the sheet cannot express what the schema needs.

**Development does not wait for the real catalog.** Phase 0 creates a seed dataset of
roughly 20 realistic products so browse, cart, and checkout can be built and tested.

**Unaffected:** ruling out Shopify as a data source does not remove the need for 301
redirects from the existing Shopify storefront URLs. That remains in Phase 3.

---

## D9 — Images are public URLs in the sheet

**Date:** 2026-08-13
**Status:** Confirmed in principle, blocked in practice. Superseded by D12.

Inspecting the real `.xlsx` confirmed the sheet does carry links: each image cell has a
Google Drive hyperlink behind the displayed filename. The approach is right.

It cannot be used as-is for two reasons. Drive `/view` URLs are viewer pages, not image
files, so they cannot be served to customers. And only one link exists per product while
several products list three photos, so most of the photography has no reachable link.
See `docs/catalog-audit.md`.

Original decision, kept for reference:

Product images are not uploaded as files. The sheet holds a public link per image, and
the importer stores the link.

**Therefore:**
- The importer validates that each URL resolves and returns an image before accepting
  the row. A dead link must fail loudly at import, not silently render a broken product page.
- Image URLs must be stable. If the host moves or deletes a file, the product page breaks
  with no warning. This is the main risk of links over uploaded files.
- The single-product form (path B) also takes image URLs, for consistency with the sheet.

**Still open:** D12 — where the images are hosted.

---

## D10 — One row per product, variants in separate columns

**Date:** 2026-08-13
**Status:** Layout confirmed. Variants are wanted. Dimensions still undefined.

The sheet has a `Vareints` column but it holds exactly one value across all 21 products
(`وسط` on row 3), so no variant data exists yet. The layout below stands; what the variants
actually *are* is open as D10. Candidates visible in the data: weight and grind.

Decision as recorded:

A product occupies a single row. Its variants are laid out across separate columns
rather than as additional rows.

**Consequences accepted:**
- The template has a fixed number of variant slots. A product cannot have more variants
  than the template has columns. The cap is D11.
- Each variant carries its own price and stock, so the columns come in repeating sets
  — variant name, variant price, variant stock — not one column per variant.
- The database still stores variants as proper rows in their own table. The flat layout
  is a property of the sheet only, and the importer expands it. The schema is not
  flattened to match the spreadsheet.

**Still open:** D11 — the variant cap.

---

## D11 (context) — Catalog management must be no-code

**Date:** 2026-08-13
**Status:** Resolved as a standing requirement. Recorded as constraint 6 in `BLUEPRINT.md`.

Adding, editing, and removing products must never require a developer, a terminal, or a
code change.

**Therefore:**
- The bulk importer is a protected web page with a file picker, a preview, and a confirm
  button — not a script someone runs from a command line.
- The empty template is downloadable from that same page.
- A single-product add/edit form is required, and it ships in Phase 3 rather than Phase 5,
  because the store cannot launch without a way to fix a price or add a product.
- Import errors are written for a non-technical reader: which row, which column, what to fix.

---

## D10 — Variant dimensions: weight and grind

**Date:** 2026-08-13
**Status:** Resolved.

Products vary along two dimensions: **weight** and **grind**. A customer picks both.

**Pricing:** price is a function of weight only. Grind does not change the price.

**This is what makes the flat sheet workable.** A full weight × grind price matrix would
mean 3 weights × 5 grinds = 15 priced combinations per product, which no spreadsheet row
can hold sensibly. Because grind is free, the sheet only needs a price per weight, plus a
single list of which grinds that product is offered in.

**Layout in the sheet:**
- Weight is a repeating set of columns: weight, price, stock — one set per weight offered.
- Grind is one column holding a comma-separated list of the allowed grinds.

**Stock is tracked per weight, not per combination**, on the assumption that coffee is
ground to order. If Kobe Cup pre-grinds and stocks each grind separately, this must change
before Phase 0 ends.

---

## D11 — Weight is fixed, not a variant

**Date:** 2026-08-13
**Status:** Resolved.

Weight is not a variant dimension. Each product is sold at a single weight, nominally
250 g. There are no weight slots and no repeating column sets.

**This supersedes part of D10.** Since weight was the only dimension that affected price,
and it is now fixed, **grind is the only variant dimension and it is free**. The template
collapses to single `weight`, `price`, and `stock` columns plus a grind list.

**Weights stay varied.** Confirmed 2026-08-13. "Fixed" means one weight per product, not
one weight across the catalog. The existing figures stand: 250 g for Turkish and espresso,
200 g for single origins, 100 g for instant, 200 ml for cold brew. The template has a
single `weight` column plus a `unit` column of `g` or `ml`.

---

## D15 — Cloudflare hosts images only; the database stays on Supabase

**Date:** 2026-08-13
**Status:** Resolved.

Cloudflare's role is Pages for deployment and R2 for image storage. The database is not
moving to D1.

**Why this matters:** there is a live ERP running on Supabase that the storefront must sync
with. Moving the storefront to D1 would put it in a different system from the ERP, turning
sync into a cross-system integration built from scratch, and would swap Postgres for SQLite
across the schema, the queries, and the FastAPI data layer.

**Constraints 2 and 3 stand unchanged:** storefront tables live in the `storefront` schema
in Supabase, the ERP's `public` schema is never written to, and the frontend reaches
Supabase only through `kobecup-backend`.

---

## D12 — Images move off Google Drive to real image hosting

**Date:** 2026-08-13
**Status:** Resolved in direction; the host itself is still to be picked.

Product photos will be copied from Google Drive to proper image hosting, and the catalog
will store those URLs.

**Why Drive cannot stay:** the existing links are `drive.google.com/file/d/<id>/view`
viewer pages, not image files, so they cannot go in an `<img>` tag. Drive also throttles
hotlinking, and a permissions change would break every product photo at once.

**Work this implies, which is not small:**
- Roughly two thirds of the listed photos have no working link today — one hyperlink per
  cell, but up to three filenames listed. Those files must be located in Drive by hand.
- The link on row 3 is malformed (two URLs pasted into one) and must be re-created.
- Decaf has no photo at all.
- Every photo needs a unique, stable filename. The current names (`1 (1).jpg`) repeat
  across products and only work because they sit in separate folders.

**Host: Cloudflare R2.** Confirmed 2026-08-13. The free tier covers product photography and
charges nothing for egress, and the site already deploys to Cloudflare Pages.

**Images only.** Cloudflare's role is limited to hosting and storage. The database stays on
Supabase — see D15.

**Who does the work:** the photo migration and re-linking will be handled by the client
after the build, not by the agent.

---

## D2 — Next.js App Router, deployed with OpenNext Cloudflare

**Date:** 2026-08-13
**Status:** Resolved.

The storefront is Next.js with the App Router, TypeScript, and Tailwind CSS.
Deployment uses `@opennextjs/cloudflare` (Workers), which is the current Cloudflare
path for Next.js. The original "Cloudflare Pages" wording in the goal still holds as
the hosting surface; the adapter is OpenNext, not the older `@cloudflare/next-on-pages`.

Scaffold command: `npx create-next-app@latest` with TypeScript, Tailwind, App Router.

---

## D13 — SKU scheme

**Date:** 2026-08-13
**Status:** Resolved. Adopted as proposed.

The sheet carries one SKU per product. Variant SKUs are derived by appending the grind,
so they never need to be typed or maintained by hand.

Proposed shape: `CATEGORY-PRODUCT`, uppercase, hyphenated, ASCII only — for example
`TRK-REG-PLAIN`, which yields `TRK-REG-PLAIN-FINE` and `TRK-REG-PLAIN-TURKISH`.

SKUs must never be reused or edited after a product goes live. The importer matches on SKU,
so changing one turns an edit into a new product and leaves the old one orphaned.

---

## D14 — Arabic descriptions will be written

**Date:** 2026-08-13
**Status:** Resolved.

The storefront is Arabic-first, so every product has an Arabic description. Copy for the
current catalog is in `docs/catalog-copy.md`.

Three products had no usable English source (Decaf, Instant, Cold Brew). Those
descriptions are original, written in the same voice, and should be reviewed before go-live.

---

## D3 — OTP uses a test double until an Egypt SMS provider is connected

**Date:** 2026-08-13
**Status:** Resolved for build. Provider account still required for live SMS.

OTP is 6 digits, SHA-256 hashed at rest, expires in 5 minutes, rate-limited.
`TEST_MODE=true` returns the code in the API response so checkout can be verified
without a live SMS. Live sending is a stub (`sms_provider.send` no-ops).

---

## D4 — Checkout is COD in test mode; Paymob sandbox is wired

**Date:** 2026-08-13, revised 2026-08-15
**Status:** Resolved for build.

Egypt default: cash on delivery as a complete test path. Card/wallet via Paymob
creates a payment session (`payment_pending` + `payment_url`). Without
`PAYMOB_API_KEY`, that URL is a local sandbox page that simulates a successful
payment. The signed webhook still exists. No live charges unless a human sets
`PAYMOB_LIVE` and supplies keys. Methods: `cod`, `paymob_card`, `paymob_wallet`.

---

## D5 — Flat shipping 60 EGP, free over 1,000 EGP; Bosta + Aramex adapters

**Date:** 2026-08-13, revised 2026-08-15
**Status:** Resolved for build.

Customer-facing rate is unchanged: 60 EGP national flat, free over 1,000 EGP.
The customer picks a courier at checkout (`bosta` or `aramex`). A shipment is
created after COD, or after Paymob is marked paid. Keys live only in backend
`.env`. Missing keys use stubs (`KC-BOSTA-…` / `KC-ARMX-…`) so local checkout
works. More couriers plug into `app/couriers/` without changing the rate.

---

## D6 — Listed prices include VAT

**Date:** 2026-08-13
**Status:** Resolved.

Customer-facing prices are VAT-inclusive. No extra tax line at checkout.

---

## D7 — 100 points = 10 EGP

**Date:** 2026-08-13
**Status:** Resolved.

Earn 1 point per 10 EGP spent. Redeem 100 points for 10 EGP off. Minimum redeem 100.

---

## D8 — Recovery messages go to an outbox, SMS first

**Date:** 2026-08-13
**Status:** Resolved for build.

Abandoned carts are logged. After the delay window a row is written to
`message_outbox` (channel `sms`). WhatsApp Business is not sent until Meta approval.
The outbox is the hand-off, not a silent pretend-send.

---

## D16 — Admin CMS, confirmation email, pixels, Valu stay test-safe

**Date:** 2026-08-16
**Status:** Resolved for this slice.

Homepage copy, section visibility, footer/legal text, and public tracking IDs
live in backend `SITE` and are edited from admin-web. Pixel IDs are public
measurement IDs, not secrets.

Order confirmation is rendered into the outbox. If `SMTP_*` is set on the
backend, the email is sent; otherwise it stays readable in the outbox.
`TEST_MODE` and `PAYMOB_LIVE` stay off.

Valu is `paymob_valu` through the existing Paymob sandbox path. No live
installments until a human approves Paymob live in writing.

---

## D17 — Public shop domain is kobecupegypt.shop

**Date:** 2026-08-16
**Status:** Resolved.

The customer-facing storefront will use `https://kobecupegypt.shop`.
`kobecup.com` stays on Shopify until a human cuts DNS over.

**Therefore:**
- Shop (Cloudflare Pages): `kobecupegypt.shop` and `www.kobecupegypt.shop`
- API (existing VPS nginx, do not wipe ERP): `api.kobecupegypt.shop`
- Admin web can follow later as `admin.kobecupegypt.shop`
- `STOREFRONT_URL` / `PUBLIC_API_URL` / `NEXT_PUBLIC_*` on the servers use those HTTPS origins
- CORS allows the shop origins. Secrets stay in the backend env file on the VPS

