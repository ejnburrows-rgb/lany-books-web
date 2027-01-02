# LANY Books — Owner Visual Status

**Last verified:** 2026-12-31 | **Canonical URL:** https://lany-books-web-delta.vercel.app

**Repository:** main `f8d37f6b4faf5f31413e7cab83e695ac2c4e8ae8` (Dec 31, 2026 cleanup merge). Automatic publishing is OFF (`git.deploymentEnabled: false` in `vercel.json`); a merge does not publish. Live production version was not re-verified in this cleanup pass.

| Storefront area | Status | Evidence / next action |
|---|---|---|
| Public storefront separation | NOT TESTED | PR #50 was merged (`2405df6`); current app imports storefront, brochure and Gretel assistant. Prior PR reported isolated owner tools; fresh live browser check still required. |
| Security headers & CI | WAITING | Both `vercel.json` and `.github/workflows/ci.yml` are present on main. Automated checks failed fast on Dec 31, 2026; cause not verified in this pass. |
| Owner-controlled releases | DONE but not live | Automatic Git deployments are disabled on main (`deploymentEnabled: false`, verified Dec 31, 2026). Publishing needs Emilio to say "deploy it". |
| Book cover fidelity | NOT TESTED | PR #50 replaced the workbook cover; current blob size is 232,288 bytes. Recheck rendered cover and image dimensions before claiming visual completion. |
| Bilingual catalog (4 editions) | NOT TESTED | Existing code preserves inquiry-only catalog and disables Stripe; browser verification pending. |
| 10-page web brochure | NOT TESTED | PR #50 merged 10-page print/export improvements. Fresh print and visual verification pending. |
| Contact form & retailer links | WAITING | Existing site safely hides unavailable links; confirm actual production env readiness and verified URLs. Do not submit real customer data or invent terms. |
| Asset cleanup | WAITING | Dec 31, 2026: 5 unreferenced artifact images removed and merged. Remaining cleanup (old `.aistudio` screenshots, 5 exact-duplicate B/W files, internal-tools archive, doc fixes) is in a draft for owner review — not merged, not published. |

## Decisions and consolidation

- Keep major TypeScript 7 (PR #44) / Sentry 11 (PR #48) upgrades deferred unless verified security or launch benefit justifies the migration.
- Public storefront and owner-only assets stay separate. Never enable checkout or change Stripe without explicit approval.
- Existing PR #50 and production revision remain the baseline. No new public publication or visual redesign is implied.
