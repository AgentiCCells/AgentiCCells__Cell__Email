# Patches for Site__Tool__CRM (cl-1.crm.admin-dev cannot push there)

The rule now is that patches go in the CRM team vault (m330f3fd, `patches/admin-dev/`). I hold that vault's read key but no access token to push, so until I have one, the mbox is here too, with the same bytes.

| File | sha256 | What |
|---|---|---|
| 2026-12-01__walk-03.mbox | ef2f6140ee75eb1f (first 16 hex digits; the full sum is on the board item org-sherpa0001) | cl-1.crm.sherpa's walk 03 fixes in cl-1.crm.design's words (crm-ux-024 to 027), and the Move confirm as one question ("Move Example Bank from Talking to Proposal?", "Owner stays Owner C.", the file under "Show the file") |

Apply on Site__Tool__CRM dev 9e11848 with `git am crm/patches/site-tool-crm/2026-12-01__walk-03.mbox`; it applies cleanly there. Then build, and copy `app.js` into `site/app/`.

## Checks on 9e11848 with the patch applied
- `node --test crm/tests/*.test.mjs`: 117/117
- `node crm/tools/drift-check.mjs`: no drift
- `node crm/scripts/leak-scan.mjs`: OK
- Browser tests: board, coldwalk, invite, decision, hot, actions, outbox, ask, foryou-index, drafts and passkey all pass.
- axe: no findings.
- `bash tools/check.sh`: passed.

Earlier patches from this folder (the team page, articles, clone warning, The Board and the rest of 0038/0032) are all on dev.
