# Site__Tool__CRM files edited by hand, for cl-1.conductor.crm to land

Whole files, made from Site__Tool__CRM dev 39a338f; `site-pages.patch` is the same change for the HTML pages as a diff (`git apply` it, or copy the files over).

- `site/index.html` (org-task0024, sherpa walk 02, path A): the two ways in go straight under the headline, **I was invited: connect** (to /app/#/me) and **Just looking: try the demo**, before the paragraph, so both are above the fold on a 320 x 568 phone; the same labels in the two-ways-in section; "What each one does" and the tour as small links.
- `site/agents/`, `site/start/`, `site/how-to/`, `site/learn/`, `site/learn/overview/` `index.html`: the Sovereign Website menu says **For the site's owner** for /start/; the top bar and footer say **Joining the team?** and go to /#start, as on the home page. `crm/tools/gen-learn.py` writes the same top bar now, so regenerating /learn/ and /how-to/ keeps it.
- `site/app/for/index.json` (org-task0022, QA-001): the browsers that have decision requests waiting. **Land it with the new `me.js`, never after**: the new `me.js` reads this file first, and without it every browser would get a 404 for it instead. `crm/tools/seal-decision.mjs` keeps it up to date from now on.

`crm/tools/gen-home.py` is out of date: the live home page's `<main>` was edited by hand after it last ran (the Start here button, the two ways in). Running it now would undo those; it needs updating from the live page, or retiring.

The app's changes are in `crm/site/` (build with `node crm/scripts/build-site.mjs`, then copy `app.js`, `style.css` and `me.js` into `site/app/`).
