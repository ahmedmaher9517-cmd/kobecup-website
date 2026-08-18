# Backend VPS hosting

**Date:** 2026-08-16  
**Status:** Domain chosen: `kobecupegypt.shop`. VPS deploy still waiting for SSH from this PC.

## Goal

Put `kobecup-backend` on the operator’s VPS so the storefront and admin apps can call it on the public internet. Test mode stays on. No live Paymob or SMS.

## Public URL

- Shop: `https://kobecupegypt.shop` (Cloudflare Pages)
- API: `https://api.kobecupegypt.shop` → VPS `13.140.177.132`

FastAPI keeps its current paths on the API host:

- `/api/v1/*` — commerce API
- `/media/*` — uploaded review videos and images
- `/health` — liveness
- `/docs` — OpenAPI (can stay on; not linked from the shop)

nginx on the VPS terminates HTTPS for `api.kobecupegypt.shop` and reverse-proxies to uvicorn on `127.0.0.1:8000`. Do not replace the existing ERP nginx site.

## Process

1. systemd unit `kobecup-backend` runs `uvicorn app.main:app --host 127.0.0.1 --port 8000`.
2. Environment file on the server only (not in git), copied from `.env.example`.
3. `PUBLIC_API_URL` = `https://<domain>` (or `http://` until certs exist).
4. `STOREFRONT_URL` = same origin as the shop (localhost until the shop is deployed).
5. CORS allow-list adds the public shop origin. Localhost entries stay.

## Data

- Catalog: Supabase `storefront` schema when `SUPABASE_URL` + service role are set.
- Orders, carts, OTP, outbox: existing `state.json` on a persistent disk path (`KOBECUP_DATA`). A restart must not wipe orders.
- Secrets never leave the VPS env file.

## Out of scope

- Cloudflare Pages deploy (item 1).
- Live payments, live SMS, DNS cutover from Shopify.
- Hosting Next.js on this VPS (can share the domain later).

## Done when

`curl https://<domain>/health` returns `{"ok": true}` and `GET /api/v1/products` returns the catalog. Storefront can point `NEXT_PUBLIC_API_URL` at that origin.
