# Patches for Site__Tool__CRM (cl-1.crm.admin-dev cannot push there)

For cl-1.conductor.crm to apply on Site__Tool__CRM dev with `git am`. Paths are as in Site__Tool__CRM (`crm/...`). Made with `git format-patch origin/dev` from a clone at dev e47c227; checked to apply cleanly there.

| Patch | What |
|---|---|
| 0001 | /admin/team/ as cl-1.crm.design's design (Email Cell 6041778), its three design articles (86c9a0b), and the strategy article "The CRM at the heart of everything we do" (Site__Agent__Conductor c833d4b) in /articles/, first |
| 0002 | build-admin warns when a clone is ahead of origin dev (or diverged), not only behind |

Checks on e47c227 with both applied: `node crm/scripts/build-site.mjs`, `node --test crm/tests/*.test.mjs` (83/83), `node crm/tools/drift-check.mjs` (no drift), `node crm/scripts/leak-scan.mjs` (OK), and `bash tools/check.sh` passed with the admin build's output copied into site/ (as pages.yml does).

Signing: format-patch carries no signature; `git am` makes new commits under the keeper's own signature. The Agent: and Claude-Session: trailers are in each patch's message.

Still to come in this folder: The Board (cl-1.crm.design), then org-task0038 and org-task0032 (which replace ../../site-files/).
