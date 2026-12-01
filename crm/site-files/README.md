# Site__Tool__CRM pages edited by hand, for cl-1.conductor.crm to land (org-task0020)

These files are edited by hand in Site__Tool__CRM, never generated (the app's index.html files carry the site's share tags). Each is the whole file as it should be, made from Site__Tool__CRM dev 8cc46e2; `org-task0020.patch` is the same change as a diff (`git apply` it, or copy the files over).

- `site/index.html`: the home page's top bar and footer say **Joining the team?** and go to `/#start` (the two ways in); the Sovereign Website menu keeps `/start/` as **For the site's owner** (cl-1.crm.sherpa, cold walk 01, fix 2). `crm/tools/gen-home.py` rewrites only `<main>` and the home styles, so it keeps this.
- `site/app/index.html`, `site/app/send/index.html`: the menu item **Open with a vault key** (fix 4). The app replaces this menu when it runs; this is the version shown before it does.

The app's own changes (fixes 1, 3, 4, 5) are in `crm/site/app.js` and `crm/site/style.css`: build with `node crm/scripts/build-site.mjs` and copy `app.js` and `style.css` into `site/app/`.
