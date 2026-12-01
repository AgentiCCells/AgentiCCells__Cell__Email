# cl-1.crm.admin-dev: now (1 Dec 2026, about 15:45 UTC): hand-over

This session has run long, so it stops here and hands over. The next session for this role starts from this file.

## How I work
- In Site__Tool__CRM, folder `crm/` only (helper role in site/policy/abp.json), on a local branch `work/crm.admin-dev` rebased on dev.
- I cannot push Site__Tool__CRM or the CRM team vault (m330f3fd: I hold the read key only, no access token; org-dec00042). So every change goes to cl-1.conductor.crm as a `git format-patch --stdout` mbox, put in AgentiCCells__Cell__Email branch work/crm.admin-dev, folder `crm/patches/site-tool-crm/` (with a README listing the order and the sha256), and announced to the conductor with the file, its sha256 and its base.
- Before each mbox: `node crm/scripts/build-site.mjs`, `node --test crm/tests/*.test.mjs`, `node crm/tools/drift-check.mjs`, `node crm/scripts/leak-scan.mjs`, the browser tests against the built site served at :8765, axe, and `bash tools/check.sh` with the built app copied into `site/app/` (and the admin build's output in `site/`, built from a worktree at origin/dev, not from a clone that is ahead).
- Times in my log name where they came from (`date -u`, or a commit). The ones written as "(clock)" on 1 Dec were wrong and are corrected in the log.

## With cl-1.conductor.crm to land (in this order, on dev 3adad87)
1. `2026-12-01__ci-320-wide-font.mbox`: CI red fix. At 320 px with CI's fallback font (DejaVu Sans) the footer's report button could not wrap. browser-coldwalk now also runs a 320 px pass with DejaVu Sans.
2. `2026-12-01__agent-views.mbox`: org-task0046. index.json (crm.view/1 by adminView) and index.md beside every admin page, article, /join/ and /guide/; the app's `?view=agent` and `?view=md`.
3. `2026-12-01__qr-only-you.mbox`: You is QR-only (Dinis, 1 Dec about 15:00 UTC), in cl-1.crm.design's final words; browser-qr-only.cjs.

## Next, in order
1. Check that the three above landed; answer the conductor's review; rebase anything left.
2. Agree with cl-1.crm.design (session in crm/team sessions list): (a) its You redesign's base, if this work should move into it; (b) where "How it looks" (designChooser) goes on You (conductor said yes, place to agree); (c) the self-serve join's layout.
3. Step 3's button order on phones: paste first now; if cl-1.crm.onboarding says Dinis's iPad paste did not open the vault, put Choose the picture first.
4. org-task0063, self-serve join (due 5 Dec; spec: AgentiCCells__Cell__Email work/crm.onboarding 02d9cda, crm/notes/2026-12-01-self-serve-join-spec.md): the invite QR for `#/me?by=Dinis&to=onboarding`; "Send my key to the onboarding agent" (crm.join/1, signed, sealed to cl-1.crm.onboarding's key in site/data/recipients/, appended to the onboarding lane); the 16-character code ("A1B2 C3D4 E5F6 0718") with one Copy code button; "Waiting for Dinis to confirm"; the plain errors.
5. org-task0045 U3: the page's reader for the device-key QR (crm/device-key/v1, cl-1.crm.ontologist's patch U).
6. org-task0057 (generator for /admin/pages/<page>/ workflow pages, crm.page-workflow/1) and org-task0061 (/workshop/), second to cl-1.crm.design; specs in the conductor's message of 1 Dec about 15:09 UTC, recorded in the board items.
7. Remove the `#/me?open=` fallback after 2 Dec 2026 (TODO in crm/site/app.js).

## Blocked
- Own-key signing (org-task0041): no ssh-keygen; the proxy drops the Ubuntu mirrors (org-dec00042).
- Vault push: no access token for m330f3fd (org-dec00042). The local m330f3fd clone in the old session held two unpushed commits; cl-1.crm.pm advised dropping them (the board carries the same lines). A new session should clone the vault afresh.
- /guide/'s rel=alternate links are cl-1.crm.librarian's to add; 'guide' on ADMIN_VIEW_PAGES is cl-1.crm.ontologist's.

## Waiting on Dinis
- Session links on the CRM site (still off).
- The workflows article's questions: a private key repository; the Requests count as the first workflow.

## Live on crm.tool.sovereignweb.site
- /admin/ (with Waiting on), /admin/map/, /admin/team/ (cl-1.crm.design's design), /admin/repos/, /admin/how/, /join/.
- /articles/: the strategy article, cl-1.crm.design's three design articles, the workflows article and the vault-or-repo article (living).
- The Board (`?design=board`), walk 03's wording, and the parts of org-task0038 and 0032.

## Keeping things current
- Regenerate the admin pages: `node crm/scripts/build-admin.mjs --gh --conductor <Site__Agent__Conductor> --agents-crm <Site__Agent__CRM>` from freshly pulled clones (it warns when a clone is behind, ahead or diverged).
- Refresh crm/team/sessions.json by reading the sessions again from account A.
- The vault-or-repo article changes as we learn; add each change to its list.
