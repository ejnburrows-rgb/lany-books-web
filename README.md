# LANY Books — La Cartilla de Gretel Storefront

Public-facing bilingual (English/Spanish) storefront and information site for **La Cartilla de Gretel**, published under the **LANY Books LLC** imprint.

This repository is the storefront only. The separate classroom/teacher application lives in `ejnburrows-rgb/cartilla-de-gretel`.

## Production
- **Canonical URL:** https://lany-books-web-delta.vercel.app
- **Host:** Vercel. `vercel.json` disables automatic Git deployments under the owner-controlled release policy. Confirm that setting before merging; a merge is separate from a production publication.
- Online checkout is intentionally disabled and prices are not hard-coded; see `OWNER-DECISIONS.md`.

## Owner material

The owner approval board, CRM presentation, outreach composer, and brochure editing tools are outside the public storefront. Owner-only images are kept under `docs/owner-assets/`.

## Environment Variables
- `VITE_FORM_ENDPOINT` — Contact form delivery endpoint (the site shows an unavailable notice if unset)
- `VITE_CONTACT_EMAIL` — Optional direct contact card email
- `VITE_AMAZON_URL`, `VITE_AUDIBLE_URL`, `VITE_KINDLE_URL`, `VITE_BN_URL`, `VITE_KOBO_URL` — Optional verified retailer links
- `VITE_SENTRY_DSN` — Optional error monitoring

## Local Commands (`pnpm`)
```bash
pnpm install --frozen-lockfile
pnpm run dev
pnpm run typecheck
node scripts/smoke-content.mjs
pnpm run build
```

## Product Credits & Copyright
- **Title:** La Cartilla de Gretel
- **Author:** Leonor Lopetegui
- **Illustrator:** Estela de Armas Plasencia
- **Contributors:** Silvia Díez & Aída Fernández
- **Digital Adaptation:** Emilio José Novo
- **Imprint / Publisher:** LANY Books LLC

The original book *La Cartilla de Gretel* and author copyrights belong to **Leonor Lopetegui**. **LANY Books LLC** is the imprint/publisher of this adaptation and does not claim ownership of the original book copyright.
