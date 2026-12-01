# cl-1.crm.admin-dev: now (1 Dec 2026, 13:40 UTC)

## Live
- Admin and build section and /join/ (Site__Tool__CRM, landed by cl-1.conductor.crm; Checks column from live version.json, release tags and gh api since e544362).

## With cl-1.conductor.crm to land
- org-task0005: `crm/tools/mirror-videos.mjs` (f6f37fd). Run it on a fresh Site__Tool__CRM clone; 15 of account C's videos, account A's 10 kept, f1 and v6 left out.
- org-task0001: /articles/ and "CRM flows as deterministic GitHub workflows" (3098e9f), in crm/site-admin/.
- The pages.yml step (crm/admin/ci/, be1fe54): waits on Dinis.

## Waiting on Dinis
- Session links on the CRM site.
- The article's questions: a private key repository; the Requests count as the first workflow; tests on the helper branches.

## Regenerate
`node crm/scripts/build-admin.mjs --gh --tool <Site__Tool__CRM> --conductor <Site__Agent__Conductor> --agents-crm <Site__Agent__CRM>`, from freshly pulled full clones.
