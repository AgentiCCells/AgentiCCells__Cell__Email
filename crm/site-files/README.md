# Site__Tool__CRM files edited by hand, for cl-1.conductor.crm to land

Whole files, made from Site__Tool__CRM dev 66c1626. Files from earlier batches that are live now have been taken out of this folder.

- `site/app/index.html`, `site/app/send/index.html` (org-task0038): **Open with a vault key** is no longer in the menu; it is a quiet link on the You page (an invitee never needs it). The app draws its own menu when it runs; this is the menu shown before it does.

The home page (`site/index.html`) is edited as a page now: `crm/tools/gen-home.py` was retired on 1 Dec 2026 (it had fallen behind the hand edits).

The app's changes are in `crm/site/` (build with `node crm/scripts/build-site.mjs`, then copy `app.js` and `style.css` into `site/app/`).
