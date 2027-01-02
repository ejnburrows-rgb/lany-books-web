# Internal tools archive

Corrected Jan 1, 2027 (owner-approved remaining LANY cleanup, draft for owner review).

Truthful state on this draft branch: these internal screens are **still present in `src/`** — they have not been moved or deleted yet:

- `src/components/ClientShareSession.tsx`
- `src/components/CrmPresentationDeck.tsx`
- `src/components/CrmShowcase.tsx`
- `src/components/MasterVisualApprovalBoard.tsx`
- `src/config/masterHandoffData.ts`
- `src/utils/qrCodeGenerator.ts` (only used by ClientShareSession)

They are not imported by the public storefront (`src/App.tsx` / `src/main.tsx`), verified Jan 1, 2027. A local build with all six files removed passed (`tsc -b && vite build`, 383 modules) on Jan 1, 2027, so removal is proven safe for the storefront build. Actual deletion from `src/` happens only on Emilio's explicit yes; until then this note must not claim they were archived or moved.

Nothing is lost either way: every file remains in Git history on `main` at commit `f8d37f6b4faf5f31413e7cab83e695ac2c4e8ae8` and can be restored from there if Emilio wants an internal tool back.
