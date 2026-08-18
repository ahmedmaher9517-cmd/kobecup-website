# Shopify → Kobe Cup 301 map

Existing Shopify paths are redirected in `next.config.ts`. Handles that do not match a
product slug still land on `/product/:handle` and 404 there — add an explicit row below
when a live Shopify handle differs from the English slug.

| Shopify | Storefront |
|---|---|
| `/products/:handle` | `/product/:handle` |
| `/collections/all` | `/shop` |
| `/collections/:handle` | `/shop?category=:handle` |
| `/pages/privacy-policy` | `/legal/privacy` |
| `/pages/terms-of-service` | `/legal/terms` |
| `/pages/refund-policy` | `/legal/returns` |

Seed slugs follow English names (`regular-turkish-plain`, `guatemala`, `cold-brew-200-ml`).
When the live Shopify handles are exported, add them here and in `next.config.ts` before cutover.
