# LANY Books — Owner Visual Status

**Last verified:** 2026-12-30 | **Canonical URL:** https://lany-books-web-delta.vercel.app

**Repository:** main `4c3908a592e8fdf34b80d50a4dce0414ff1a3c50`, matching Vercel production record `dpl_3iYLk9d4FkjUZXVXC4TxijCcuay2` (READY, Git source main). Vercel also lists `tcbworks.net` and the two Git main/project aliases. This is deployment metadata, not a new browser verification.

| Storefront area | Status | Evidence / next action |
|---|---|---|
| Public storefront separation | NOT TESTED | PR #50 was merged (`2405df6`); current app imports storefront, brochure and Gretel assistant. Prior PR reported isolated owner tools; fresh live browser check still required. |
| Security headers & CI | WAITING | Both `vercel.json` and `.github/workflows/ci.yml` are present on main. Actions failed before running; account billing restriction reported by prior operator. No billing change authorized. |
| Owner-controlled releases | WAITING | Candidate restores disabled automatic Git deployments; production/main still use the previous config with deploymentEnabled true until approved integration. |
| Book cover fidelity | NOT TESTED | PR #50 replaced the workbook cover; current blob size is 232,288 bytes. Recheck rendered cover and image dimensions before claiming visual completion. |
| Bilingual catalog (4 editions) | NOT TESTED | Existing code preserves inquiry-only catalog and disables Stripe; browser verification pending. |
| 10-page web brochure | NOT TESTED | PR #50 merged 10-page print/export improvements. Fresh print and visual verification pending. |
| Contact form & retailer links | WAITING | Existing site safely hides unavailable links; confirm actual production env readiness and verified URLs. Do not submit real customer data or invent terms. |
| Asset cleanup | WAITING | Five unreferenced B/W files are exact byte-for-byte Git-blob duplicates of their colorized counterparts (1,042,772 bytes). Candidates only; preserve every file pending approved recovery/archive and clean-build proof. |

## Decisions and consolidation

- Keep major TypeScript 7 (PR #44) / Sentry 11 (PR #48) upgrades deferred unless verified security or launch benefit justifies the migration.
- Public storefront and owner-only assets stay separate. Never enable checkout or change Stripe without explicit approval.
- Existing PR #50 and production revision remain the baseline. No new public publication or visual redesign is implied.
