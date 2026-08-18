# Blockers

Log anything that stopped progress after 3 self-correction attempts, or that needs a
human. Include what was attempted so the next person does not repeat it.

Format:

```
## [Phase / Step] — short title
Date:
What was attempted:
Exact failure:
What is needed to unblock:
```

---

## [Phase 0] — Cloudflare production deploy

Date: 2026-08-13
What was attempted: OpenNext config (`wrangler.jsonc`, `open-next.config.ts`) was added. Live `wrangler deploy` was not run from this session because it needs a Cloudflare account login.
Exact failure: Human credentials / DNS are out of scope.
What is needed to unblock: `npx wrangler login`, then install `@opennextjs/cloudflare` and deploy. Point the custom domain after DNS is ready.

## [Phase 1] — Verve cart screenshot was empty

Date: 2026-08-13
What was attempted: Playwright add-to-cart on vervecoffee.com (live URL; vervecoffeeroasters.com redirects). A Klaviyo popup blocked the cart three times.
Exact failure: Cart screenshot is an empty cart.
What is needed to unblock: Optional re-capture later. Design fusion already used homepage, shop, and PDP.

## [Phase 2] — Live SMS / Paymob / WhatsApp

Date: 2026-08-13
What was attempted: Test-double OTP (`test_code` in TEST_MODE), COD complete path, Paymob webhook stub, SMS outbox (no send).
Exact failure: No Egypt SMS provider, no Paymob HMAC secret, no Meta WhatsApp approval.
What is needed to unblock: Human provider accounts. Do not flip TEST_MODE until approved in writing.

## [Phase 0/1] — Real product photos

Date: 2026-08-13
What was attempted: Seed catalog uses placehold.co. Drive `/view` links from the sheet cannot be used in `<img>`.
Exact failure: Photos are the client's post-build job (D12).
What is needed to unblock: Upload to Cloudflare R2 and re-import the CSV with direct image URLs.

## [Phase 6] — Physical push notifications

Date: 2026-08-13
What was attempted: Admin mobile registers a test device token; new orders enqueue `channel=push` in the outbox.
Exact failure: Expo push on a physical device was not verified.
What is needed to unblock: Run the app on a device with an Expo project ID and a real push token.
