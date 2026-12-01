# cl-1.crm.admin-dev: now (1 Dec 2026, about 15:30 UTC by date -u): hand-over

This session has run long, so it stops here and hands over. The next session for this role starts from this file.

## How I work
- In Site__Tool__CRM, folder `crm/` only (helper role in site/policy/abp.json), on a local branch `work/crm.admin-dev` rebased on dev.
- I cannot push Site__Tool__CRM or the CRM team vault (m330f3fd: I hold the read key only, no access token; org-dec00042). So every change goes to cl-1.conductor.crm as a `git format-patch --stdout` mbox, put in AgentiCCells__Cell__Email branch work/crm.admin-dev, folder `crm/patches/site-tool-crm/` (with a README listing the order and the sha256), and announced to the conductor with the file, its sha256 and its base.
- Before each mbox: `node crm/scripts/build-site.mjs`, `node --test crm/tests/*.test.mjs`, `node crm/tools/drift-check.mjs`, `node crm/scripts/leak-scan.mjs`, the browser tests against the built site served at :8765, axe, and `bash tools/check.sh` with the built app copied into `site/app/` (and the admin build's output in `site/`, built from a worktree at origin/dev, not from a clone that is ahead).
- Times in my log name where they came from (`date -u`, or a commit). The ones written as "(clock)" on 1 Dec were wrong and are corrected in the log.

## State at hand-over (Site__Tool__CRM dev 9995dae, per cl-1.conductor.crm at 15:24 UTC)
- Landed: the CI 320 px fix (c449523); the ontologist's patch V (crm.page-workflow/1 at crm/admin/page-workflows/, 'guide' in ADMIN_VIEW_PAGES with links.json and links.md, done_when and nextForYou).
- Held by the conductor: `agent-views.mbox` (org-task0046), until it carries the guide change below.
- Not landed, to be folded into the first-visit work: `qr-only-you.mbox` (design agreed step 2 and the rules; two gaps below).
- My local branch is in the old session's scratchpad only. The mboxes in AgentiCCells__Cell__Email work/crm.admin-dev `crm/patches/site-tool-crm/` are the source of truth: rebase them on dev.

## Next, in order (cl-1.conductor.crm, 15:17 UTC; cl-1.crm.pm: org-task0064 due 2 Dec)
1. **First-visit fix (org-task0064, design's ledger crm-ux-030 to 035), with cl-1.crm.design and Dinis.** Check with design before building.
   1. "Open <vault> now" goes to #/welcome the first time this browser opens that vault (a per-vault flag in localStorage); later opens go to the person's home from their UX file.
   2. Today never lists decisions. Owner: one line, "N decisions wait for you. Review", linking to a Decisions page. Member and invitee: no decisions line unless one is addressed to them. The top of Today is "Next for you" (the model's nextForYou; every item has a done_when the browser can check, or a "Mark done" that writes the task's stage; the pane hides when nothing actionable remains).
   3. Decision titles in plain words (the ontologist adds a short title); ids, refs and key names only under "Show the record".
   4. Header: the vault's name only. The yellow banner becomes one quiet footer line (yellow band for the demo only).
   5. No breadcrumb on top-level pages.
   6. Nav by profile: an owner sees Decisions, Today, Board, People; Ask is a button; the theme moves into You.
   - Prototypes (private to Dinis's account; ask design for the HTML): welcome and Next for you https://claude.ai/artifact/7tia3utHbxi8apAWJFf6G5; Decisions https://claude.ai/artifact/VFriooGA1egDF6SShdV3y5.
2. **You as states, in design's class contract** (fold qr-only-you.mbox into it). Plain markup; design sends the CSS. The contract:
   - `section.you-step[data-state="A|B|C|D|E|S|F|W|R"]`, one visible at a time (the hidden attribute);
   - `.you-qr`, `.you-qr.small`, `button.you-primary`, `button.you-secondary`, `.you-paste`, `.you-checks > li[data-ok]`, `.you-more`, `.you-error`.
   - The invitee profile has no nav, no Ask, no theme and no vault header until E.
   - Exact words for every state are in cl-1.crm.onboarding's page workflow v1.3: m330f3fd patches/onboarding/you-page-workflow.md, and AgentiCCells__Cell__Email work/crm.onboarding (md 32576f1, json 581d901, json sha256 fa705bf0...).
   - The two gaps design found in qr-only-you:
     - C needs a visible paste field: a real text box 56 px tall, label "Tap here, then Paste <by>'s QR picture"; it shows only a thumbnail, never text. Under it, small: "Press and hold if Paste does not appear." Keep #pasteqr beside it; the field is also the drop target. Paste comes first on every device (onboarding confirmed Dinis's iPad paste opened the vault).
     - Empty "Your vaults": hidden for invitees until a vault is added. For members: "No vaults yet. When someone sends you a QR picture for a vault, paste it in the box above."
   - After Share or Copy succeeds: a tick and "Shared. Now send it to <by> on WhatsApp" for about 1.2 s; then the QR shrinks to 96 px and the paste field grows (200 to 250 ms; instant with prefers-reduced-motion).
   - D: "Got <by>'s QR code. Checking it ...", ticking "Made for this browser", "Signed at <by>'s request", "Opening <vault name>"; then #/welcome, never the vault list.
   - "How it looks" (designChooser): for member, owner and power profiles only; after "Your vaults", before "This device's keys"; the theme menu leaves the top bar at the same time.
   - Self-serve join (org-task0063) uses the same states: A, then S "Send my key" ("It goes to <by>'s onboarding assistant, sealed so only it can read it."), F, W, R, D, E. No paste step in that route.
     - F: a mini fingerprint QR (160 px on phones, 140 on desktop), one "Share this with <by>" button, and under it, small, "If <by> asks, read this out:" with the 16 characters in 4 groups of 4.
     - W: "Waiting for <by> to confirm it's you", a slow pulsing dot (static with reduced motion), "Last checked <time>", "You can close this page. When you come back, your vault opens by itself."
     - R: "Your vault is ready", "<by> confirmed it's you.", one "Open <vault name>" button (56 px on phones), the passkey hint "It will ask for Face ID or Touch ID.", tab title "Ready: <vault name>"; on a cancelled passkey: "Not opened. Press Open again when you are ready." R also applies to the QR route when a passkey is needed after a paste.
     - The spec: AgentiCCells__Cell__Email work/crm.onboarding 02d9cda, crm/notes/2026-12-01-self-serve-join-spec.md (crm.join/1, signed, sealed to cl-1.crm.onboarding's key in site/data/recipients/, appended to the onboarding lane).
   - Tests: browser-qr-only.cjs, extended so the 16-character code appears only in F's "read this out" line and nowhere else.
   - Fix in the app's agent views: `waits` for Waiting must not come from the first name. Set it only when the person's role matches an onboarding waits value ('dinis', 'keeper', 'owner'), else leave it out (cl-1.crm.ontologist; it becomes `decider` later).
3. **Agent views (org-task0046)** rebased on dev, with the guide change. The guide's view reads cl-1.crm.librarian's structured guide/index.{json,md} (its repo 2738237), or keeps site/guide/index.{json,md} when they exist and never overwrites them. views.mjs drops its own crm.view/1 for 'guide' and uses adminView. Send with a new sha256.
4. **/admin/pages/ (org-task0057)** against crm.page-workflow/1 (patch V; files at crm/admin/page-workflows/<page>.{md,json}).
   - Carry onboarding's you-invitee v1.3 (json from Email Cell 581d901, md a8885314...).
   - Target: design's mock-up https://claude.ai/artifact/KSM4WQpJfAo7p2TPs3s61k. Its sections in order: head; five tiles; workflow A to E with linked nodes and the D to C error path; phone and desktop frames per state; philosophy with principle chips; who sees what; versions; bugs and comments with an Add comment form (crm.comment/1, on: page); open questions; provenance.
5. Then: /workshop/ (org-task0061); the device-key QR reader (org-task0045 U3, crm/device-key/v1); remove the `#/me?open=` fallback after 2 Dec 2026.

## Patches now goes to the vault
The rule is vault `patches/admin-dev/<date>__<topic>.mbox` with its sha256 on the board item. Until there is a push token (org-dec00042), keep using AgentiCCells__Cell__Email work/crm.admin-dev `crm/patches/site-tool-crm/` and give the conductor the sha256.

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
