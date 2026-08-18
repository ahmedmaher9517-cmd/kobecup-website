<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Agent Instructions — Kobe Cup

Read `BLUEPRINT.md` before writing or changing any code. It is the source of truth for
architecture, constraints, and phase order. Read `DECISIONS.md` for choices already made
and `BLOCKED.md` for known blockers.

## Non-negotiable rules

1. No API keys, tokens, or provider credentials in this repo. Secrets live only in
   `kobecup-backend`.
2. Never call Supabase directly from the storefront. Go through `kobecup-backend`.
3. Storefront tables live in the `storefront` schema. Never write to the ERP's `public` schema.
4. Keep pillars separate. Do not add admin-web, admin-mobile, or backend code to this repo.
5. Payments and messaging stay in test mode unless a human explicitly approves otherwise.

## Before writing code

- Check the current phase in `BLUEPRINT.md`.
- Query Context7 for current Next.js / Tailwind / shadcn syntax.
- Frontend never talks to Supabase.

## Conventions

- Arabic and RTL are first-class. Prices are in EGP.
- Use the Next.js Image component for all product imagery.
