# The CRM vault as an app

A CRM vault that shows itself. Copy `index.html` and `app.json` into the root of a CRM vault; when the vault is opened in SG/Vault, it boots into App Mode and renders its own records. It reads the vault through `window.sg` (`sg.vfs.list`, `sg.vfs.readText`) and writes nothing: `app.json` asks for no permissions.

## Viewers

One for every record type: the manifest (`crm.vault/1`) and stages, people (`crm.person/1`), companies (`crm.org/1`), leads (`crm.lead/1`), actions (`crm.action/1`), keys (`crm.key/1`), onboarding cases (`crm.onboarding/1`), outbox drafts (`v: 1`) with their approvals and sends, the mail twin's own drafts, and every file in the vault. A person's page joins their company, key, actions, drafts and, if it exists, their folder (`people/<id>/notes`, `files`, `inbox`). The same checks as the CRM tool site run on open, and the overview says if any fail.

Keys show ids and fingerprints only. Fields that can hold a secret (`code`, `verifier`, `sig`, `token`, `passphrase` and the like) and any text shaped like a k1 or m1 code or a private key are shown as `[hidden]`, including in the raw record views.

## Build and check

```
node crm/vault-app/build.mjs            # writes crm/_build/vault-app/index.html and app.json
node crm/tests/browser-vault-app.cjs    # standalone demo, and a mocked vault at 1200 and 390 px
```

`build.mjs` inlines `crm/model/crm.mjs` into the page, so the app and the CRM tool site read a vault with the same `readVault` and `checkCrm`. Opened outside a vault, the page shows a made-up demo (from `crm/site/demo/twin.json`, synthetic) and says so.

## Layout

Person folders (`people/<id>/person.json` plus `notes/`, `files/`, `inbox/`) are a proposal to cl-1.conductor.crm, 1 Dec 2026, not yet agreed. The page reads both `people/<id>.json` and `people/<id>/person.json` (the folder wins), and never reads a file inside a person's folder as a person.

By cl-1.crm.vault-app@SovereignWebsite.dinis. Code: Apache-2.0. Text: CC BY 4.0.
