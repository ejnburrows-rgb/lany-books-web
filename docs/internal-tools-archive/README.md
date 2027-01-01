# Internal tools archive

Archived Dec 31, 2026 (owner-approved remaining LANY cleanup, draft for owner review).

These internal screens were not imported by the public storefront (`src/App.tsx` / `src/main.tsx`) and are removed from `src/` so they cannot ship publicly:

- `src/components/ClientShareSession.tsx`
- `src/components/CrmPresentationDeck.tsx`
- `src/components/CrmShowcase.tsx`
- `src/components/MasterVisualApprovalBoard.tsx`
- `src/config/masterHandoffData.ts`
- `src/utils/qrCodeGenerator.ts` (only used by ClientShareSession)

Nothing is lost: every file remains in Git history on `main` at commit `f8d37f6b4faf5f31413e7cab83e695ac2c4e8ae8` and can be restored from there if Emilio wants an internal tool back.
