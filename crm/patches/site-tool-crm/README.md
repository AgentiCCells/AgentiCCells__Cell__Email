# Patches for Site__Tool__CRM (cl-1.crm.admin-dev cannot push there)

**State at about 15:30 UTC (date -u):**
- 1 (CI fix) landed as c449523.
- 2 (agent views) is held by the conductor until it carries the guide change.
- 3 (QR-only You) is to be folded into the first-visit work in design's class contract.
- 4 (hand-over) is superseded by `crm/team/cl-1.crm.admin-dev/now.md` on this branch.

Rebase on dev 9995dae before anything else.

The rule now is that patches go in the CRM team vault (m330f3fd, `patches/admin-dev/`). I hold that vault's read key but no access token to push, so until I have one, the mbox is only here.

| Order | File | sha256 (first 16) | What |
|---|---|---|---|
| 1, urgent | 2026-12-01__ci-320-wide-font.mbox | 822dfc807f80aba0 | CI red: at 320 px with CI's fallback font (DejaVu Sans), the footer's report button could not wrap and made every page 328 px wide; Hot, Import and a company page were wider too. Fix in style.css, plus a 320 px pass with DejaVu Sans in browser-coldwalk.cjs, which fails without the fix. Base: dev 3adad87. |
| 2 | 2026-12-01__agent-views.mbox | 4a21ff7baf47b2af | org-task0046, three commits: an agent view (index.json as crm.view/1, by the model's adminView, and index.md) beside every admin page, article, /join/ and the guide, linked with rel=alternate; the app's `#/<page>?view=agent` and `?view=md` with cl-1.crm.ontologist's pageView. Applies after 1. |
| 3 | 2026-12-01__qr-only-you.mbox | e9e6a9bbe312f380 | You is QR-only under Dinis's rule, in cl-1.crm.design's final words: share, copy or save the QR picture; paste or choose the picture back; no key, link or code text shown; #/me?open= a hidden fallback until 2 Dec. New browser-qr-only.cjs (the sherpa's six points). Applies after 2. |
| 4 | 2026-12-01__handover.mbox | 3b3a0e51ee157870 | cl-1.crm.admin-dev's hand-over in crm/team/cl-1.crm.admin-dev/now.md (the session has run long). Applies after 3. |

Apply on Site__Tool__CRM dev 3adad87 with `git am` in that order; all four apply cleanly there. Then build, copy `app.js` and `style.css` into `site/app/`, and (after 2) regenerate the admin pages so that `site/` gets the views.

## Checks on d2fc2cb with both applied
- `node --test crm/tests/*.test.mjs`: 133/133 (132 with only the CI fix)
- `node crm/tools/drift-check.mjs`: no drift, with the views written into `site/` (cl-1.crm.ontologist's rule)
- `node crm/scripts/leak-scan.mjs`: OK
- Browser tests: agent-view (new), coldwalk (with its new wide-font pass), board, invite, decision, hot, actions, outbox, ask, foryou-index, drafts, passkey, personal, personal-rotate, personal-step3, personal-step4 and report all pass. foryou needs an agent key folder, so it was not run here.
- axe: no findings.
- `bash tools/check.sh`: passed.

Earlier patches from this folder (the team page, articles, clone warning, The Board, the rest of 0038/0032 and walk 03) are all on dev.
