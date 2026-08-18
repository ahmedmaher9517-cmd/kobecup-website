# Design system — Kobe Cup fusion

References in `design-references/` (Blue Tokai, Verve, Black Fox) plus Kobe Cup invoice brand
from the ERP (`#7c3a0a` / `#f59e0b`).

## What was taken from each

**Blue Tokai** — cream paper field, tasting-note facts on the product page, grind selector
next to quantity, slide-out then full cart, “you may also like”, promo bar.

**Verve** — oversized product photography, one strong product name, shop as a dense photo
grid, cart as a dedicated page rather than only a mini-cart.

**Black Fox** — left-side shop filters, product card = image + name + price only, dark
footer, quiet type, no clutter on the listing.

**Kobe Cup (ERP brand)** — brown `#7c3a0a`, amber `#f59e0b`, Arabic-first, EGP.

## Tokens

| Token | Value | Use |
|---|---|---|
| `--paper` | `#f4eadb` | Page background |
| `--ink` | `#2c1810` | Text |
| `--brown` | `#7c3a0a` | Primary / header |
| `--amber` | `#f59e0b` | Accent / buttons |
| `--cream` | `#fff8ee` | Cards |
| `--rule` | `#2c1810` at 12% | Borders |

Type: Cairo for Arabic and Latin. Headings slightly tighter tracking. Body 1.7 line-height.

## Layout rules

- RTL default. Prices always `ar-EG` + EGP.
- Product images are square, edge-to-edge in the card (Verve/Fox).
- Shop listing: filters on the start side (right in RTL), grid on the rest (Fox).
- Product: image column + facts (roast/grind/weight) then description (Tokai).
- Cart: drawer on the start edge, plus `/cart` page (Tokai + Verve).
- Footer dark brown, not cream (Fox).
