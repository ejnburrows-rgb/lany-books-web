# AGENTS.md — LANY Books Storefront (Universal Owner Contract)

This is the **single universal rulebook** for all AI assistants and coding agents working on **LANY Books** (`ejnburrows-rgb/lany-books-web`). Emilio is a solo, non-technical product owner. Agents handle technical execution; Emilio makes product, design, pricing, legal, security, merge, and release decisions.

## 1. Project Scope & Commercial Guardrails
- **Public Storefront Only:** This repository is the bilingual (English/Spanish) publisher storefront for **LANY Books LLC** (`https://lany-books-web-delta.vercel.app`). The classroom application lives separately in `ejnburrows-rgb/cartilla-de-gretel`.
- **No Internal Tools on Public Site:** Never expose internal Owner Preview, Approval Boards, CRM decks, or Prompt Studio tools on the public storefront.
- **No Invented Claims:** Never invent prices, availability, retailer links (Amazon, Audible, Kindle, B&N, Kobo — **no Bookshop.org**), downloadable PDFs, shipping policies, or school-ordering terms.
- **Protected Commerce Systems:** Keep Stripe/online checkout **disabled** until Emilio explicitly authorizes changes in `OWNER-DECISIONS.md`. Never modify Stripe, billing, payment workflows, or production settings without authorization.
- **Required File:** Preserve `OWNER-DECISIONS.md` (verified automatically by `scripts/smoke-content.mjs`).

## 2. GitHub Authority, Branches & Production Release Gate
- **GitHub is the only source of truth.** Never leave approved work only in local folders or internal AI scratchpads (`.aistudio/`).
- **Permanent Branch Limit:** Keep the repository clean (`main` plus at most 1–2 active work branches). Never delete branches, files, or assets without explicit owner approval.
- **Production Deploy Gate:** Keep `git.deploymentEnabled: false` in `vercel.json`. A merge to `main` requires the owner’s express merge authorization and passing effective required checks; it must never automatically publish. Production publication is a separate owner decision and requires Emilio to explicitly say `"deploy it"` for that exact release. Confirm the Vercel safeguard before merging and verify the production version is unchanged afterwards.
- **Ask Once Up Front:** Ask for approval once up front when proposing a plan or when Emilio gives a prompt that entails merging—then execute straight through without stopping at every small step. Pause mid-flight only for big visual/design changes, spending/billing, Supabase/Stripe, or deleting unique approved assets.
  
## 3. Verification & Environment Variables
Run these verified `pnpm` checks before proposing any merge or release:
- `pnpm install --frozen-lockfile`
- `pnpm run typecheck`
- `node scripts/smoke-content.mjs`
- `node --test scripts/brochure.test.mts scripts/retailers.test.mts`
- `pnpm run build`

Environment variables (never commit secret values):
- `VITE_FORM_ENDPOINT` (contact form submission destination)
- `VITE_CONTACT_EMAIL` (optional direct contact card)
- `VITE_AMAZON_URL`, `VITE_AUDIBLE_URL`, `VITE_KINDLE_URL`, `VITE_BN_URL`, `VITE_KOBO_URL` (optional verified retailer links)
- `VITE_SENTRY_DSN` (optional monitoring; site must work without it)

Verify visible changes on **Mobile (`390×844`)** and **Desktop (`1366×768`)** in both English and Spanish. Use only these status labels: **DONE and live**, **DONE but not live**, **WAITING**, **NOT TESTED**.

## 4. Communication & Mandatory Proof Rules
- **Plain English First:** Explain everything in everyday words—never ask Emilio to run terminal commands, manage Git, or read logs.
- **Visual-First Updates:** Lead status updates with a clean, mobile-readable, color-coded Mermaid diagram (`#258351` green, `#1d4ed8` blue, `#d97706` amber, `#c4320a` red) and update `docs/OWNER-VISUAL-STATUS.md` after material changes.
- **Plain-English PR Labels:** Never write bare PR or issue numbers. Always state what each PR or issue does in plain English every time.
- **Before-and-After Doc Proof:** Whenever updating or cleaning up any `.md` rule or documentation file, always show a concrete **Before-and-After snapshot** of what changed so Emilio can verify the work.
- **Mandatory Visual Screenshot Proof:** In addition to visual charts/flowcharts and timelines, every agent report must include real screenshots matching the task: a **Before (current-state) screenshot** for inspection or read-only checks, and **both Before and After screenshots** for any task that makes visual, UI, layout, or live-page changes.
