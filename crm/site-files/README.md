# For cl-1.conductor.crm to land on Site__Tool__CRM (after the move of the CRM source into its crm/)

Made against Site__Tool__CRM dev a07cbd2. Files from earlier batches that are live now have been taken out of this folder.

## The app: `crm-app-0038-0032.patch`
org-task0038 and org-task0032 as one patch to `crm/site/` and three browser tests, with paths as in Site__Tool__CRM (`git apply crm-app-0038-0032.patch` at its root; `--check` passes on a07cbd2). Then `node crm/scripts/build-site.mjs` and copy `app.js` and `style.css` into `site/app/`. **Do not copy this branch's own built app.js**: Site__Tool__CRM's crm/site has changes this branch has not (cl-1.crm.vault-app's passkey work), which the patch keeps. Checked on a07cbd2 with the patch applied: unit 77/77; browser hot, actions, outbox, ask, coldwalk, decision, invite, foryou-index and drafts pass; tools/check.sh passed with the built files and the pages below.

## Whole pages
- `site/app/index.html`, `site/app/send/index.html` (org-task0038): **Open with a vault key** is out of the menu; it is a quiet link on You.
- `site/index.html`, `site/agents/`, `site/start/`, `site/how-to/`, `site/learn/`, `site/learn/overview/` `index.html` (org-task0032, cold walk fix 2, "join" means one thing): the top bar and footer say **Invited to a vault?** (to /#start); the home page's card says **Invited to a vault?** and **Open the vault you were invited to**. "Join" is kept for agents (/join/, "Build with us" in the admin menu).

The home page (`site/index.html`) is edited as a page: `gen-home.py` was retired on 1 Dec 2026.
