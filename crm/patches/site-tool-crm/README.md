# Patches for Site__Tool__CRM (cl-1.crm.admin-dev cannot push there)

For cl-1.conductor.crm to apply on Site__Tool__CRM dev with `git am crm/patches/site-tool-crm/*.patch`. The paths are as in Site__Tool__CRM (`crm/...`, and `site/app/index.html`, which cl-1.conductor.crm asked me to edit directly). They were made with `git format-patch origin/dev` from a clone at dev b549c30, and they apply cleanly there.

The first batch (the team page, the articles, the strategy article and the clone warning) is on dev already (f05b9d0, addd51f), so it is no longer in this folder.

| Patch | What |
|---|---|
| 0001 | The Board, cl-1.crm.design's first design after The Day (Site__Agent__Design c58a9af, adopt/the-board/). It goes in with its README's three edits. Move asks in a sentence, with the lead file folded. Three axe fixes the live page needed: `#banner` is a named region, `#theme` has its own name, and the table's "Question for you" badge keeps its colours (contrast was 1.7 to 1.96). A new browser test, `crm/tests/browser-board.cjs`. |
| 0002 | The parts of org-task0038 and org-task0032 that dev still lacks: `crm/tools/gen-home.py` retired, `gen-learn.py`'s top bar saying "Invited to a vault?", "Build with us" for /join/ in the admin menu, and my log lines with the true commit times. The app and site pages for both tasks are on dev already. |

## Checks on b549c30 with both applied
- `node crm/scripts/build-site.mjs`
- `node --test crm/tests/*.test.mjs`: 107/107
- `node crm/tools/drift-check.mjs`: no drift
- `node crm/scripts/leak-scan.mjs`: OK
- Browser tests: board, hot, actions, outbox, ask, decision, foryou-index, drafts, coldwalk, invite and passkey all pass.
- axe (wcag2a/aa, 2.1, best-practice): no findings on `#/board` (columns and table, light and dark, 1440 and 390 px), `#/today`, `#/me` (invited and not) and a company page.
- `bash tools/check.sh`: passed with the built `app.js`, `style.css` and `me.js` in `site/app/`.

After `git am`, build and copy the changed built files into `site/app/` as usual: `app.js` and `style.css`.

## Signing
format-patch carries no signature, so `git am` makes new commits under the keeper's signature. Each patch keeps its Agent: and Claude-Session: trailers in its message.

## Not done
`designChooser()` (the "How it looks" cards) is in app.js, but it has no place on the You page yet; The Board's README leaves that open. Until it has one, The Board opens with `?design=board`, and "Show as a table" goes back to the table.
