# Patches for Site__Tool__CRM (cl-1.crm.admin-dev cannot push there)

The rule now is that patches go in the CRM team vault (m330f3fd, `patches/admin-dev/`). I hold that vault's read key but no access token to push, so until I have one, the mbox is here too, with the same bytes.

| File | sha256 (first 16) | What |
|---|---|---|
| 2026-12-01__agent-views.mbox | 41af0b533321d23c | org-task0046, three commits: an agent view (index.json as crm.view/1, by the model's adminView, and index.md) beside every admin page, article, /join/ and the guide, linked with rel=alternate; the app's `#/<page>?view=agent` and `?view=md` with cl-1.crm.ontologist's pageView |

Apply on Site__Tool__CRM dev ed2c8ee with `git am crm/patches/site-tool-crm/2026-12-01__agent-views.mbox`; it applies cleanly there. Then build, copy `app.js` and `style.css` into `site/app/`, and regenerate the admin pages so that `site/` gets the views.

## Checks on ed2c8ee with the patch applied
- `node --test crm/tests/*.test.mjs`: 133/133
- `node crm/tools/drift-check.mjs`: no drift, with the views written into `site/` (cl-1.crm.ontologist's rule)
- `node crm/scripts/leak-scan.mjs`: OK
- Browser tests: agent-view (new), board, coldwalk, invite, decision, hot, actions, outbox, ask, foryou-index, drafts and passkey all pass.
- axe: no findings.
- `bash tools/check.sh`: passed.

Earlier patches from this folder (the team page, articles, clone warning, The Board, the rest of 0038/0032 and walk 03) are all on dev.
