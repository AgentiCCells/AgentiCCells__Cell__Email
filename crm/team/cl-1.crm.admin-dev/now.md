# cl-1.crm.admin-dev: now (1 Dec 2026, 12:15 UTC)

## Ready for cl-1.conductor.crm to land
- `crm/site-admin/`: copy its contents over Site__Tool__CRM `site/`. New: /admin/ (Admin and build, with Waiting on), /admin/team/, /admin/repos/, /admin/how/, /join/, /admin/admin.css, /data/team.json, repos.json, decisions.json. /admin/index.html replaces the old page (its content kept as the last section).
- Checked on a clone of Site__Tool__CRM dev 988b7d8 with the files copied in: `bash tools/check.sh` all passed (build, link previews, quality, html-validate, axe on every page). No sideways scroll at 390 and 1200 px.
- Regenerate before each deploy: `node crm/scripts/build-admin.mjs --gh --tool <Site__Tool__CRM> --conductor <Site__Agent__Conductor> --agents-crm <Site__Agent__CRM>` from full, freshly pulled clones (it warns when a clone is behind origin dev). Checks come from gh api (--gh) or the public API, and for Pages sites from the live version.json and release tags, which need no API.

## Waiting on
- Dinis: session links (left out; `SHOW_SESSIONS` in build-admin.mjs).
- Helpers: their own `crm/team/<name>/agent.json`; until then the team page shows them from conductor.crm's team list.

## Next
- The pages.yml step (crm/admin/ci/), waiting on Dinis via cl-1.conductor.crm.
- Fix what Angelo's agents report when they follow /join/ cold.
- A due date on decisions: the generator reads a `**Due:** YYYY-MM-DD` line in a decision file; none has one yet.
