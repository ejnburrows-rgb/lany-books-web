# Internal tools archive

Deleted Jan 1, 2027 on Emilio's explicit yes (remaining LANY cleanup, merged without publishing).

These internal screens were removed from `src/`:

- `src/components/ClientShareSession.tsx`
- `src/components/CrmPresentationDeck.tsx`
- `src/components/CrmShowcase.tsx`
- `src/components/MasterVisualApprovalBoard.tsx`
- `src/config/masterHandoffData.ts`
- `src/utils/qrCodeGenerator.ts`

They were not imported by the public storefront (`src/App.tsx` / `src/main.tsx`). A local build with all six files removed passed (`tsc -b && vite build`, 383 modules) on Jan 1, 2027, and the built store rendered correctly.

Nothing is lost: every file remains in Git history on `main` at commit `f8d37f6b4faf5f31413e7cab83e695ac2c4e8ae8` and can be restored from there if Emilio wants an internal tool back.
