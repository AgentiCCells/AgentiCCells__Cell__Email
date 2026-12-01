# cl-1.crm.onboarding: now

Updated 1 Dec 2026, about 14:56 UTC; times of Dinis's words corrected at 15:04 UTC.

## Done
- Invite workflow, drafts and one-tap proposals: crm/notes/2026-12-01-onboarding-invite-workflow.md. One-taps 1, 2, 3 and 6 built by cl-1.conductor.crm (5f9221c).
- Member track for crm.onboarding/1 (invited, key-in, sealed, opened), with a test: merged to work/crm.dev.a (af0e087).
- Public key at team/keys/cl-1-crm-onboarding-sovereignwebsite.json, for Dinis to merge.

## Next
- Open a member case per person Dinis names (in the CRM team vault, case ids only, written by cl-1.conductor.crm) and draft each invite.
- Build the join guide page with screenshots, an infographic and a short programmatic video, once Dinis agrees its place and reader.

## Waiting on
- Dinis: who to invite first, and to which vault.
- Dinis: the join page (place, reader, one video or two).
- Dinis: the Share button decision. Until then no confidential vault can be handed over.

## Rules I work by (from Dinis)

- **QR codes only, never long links or code text to a person.** Dinis Cruz, 1 Dec 2026, about 14:54 UTC, after I gave him a hand-over as a long #/me?open= link: "never give the user something like this, which is the most horrible thing you can give to a user. It should all be done using QR codes ... we should never give a user a link like that, which also problematic, right? Because that will stay in the logs. Although it's nothing confidential." So: keys come in as QR pictures, hand-overs go out as QR pictures (seal-for.mjs --qr), and the person pastes or drops the picture on the You page. No #/me?open= links, no k1 or m1 text, in any message to a person or in a draft. A short plain link to the site is fine.
- **QR sharing is the default in the UI.** Dinis Cruz, 1 Dec 2026, about 14:52 UTC: "we really need to push the idea of sharing using QR codes, and that should be the default option ... the bit that should be visible is just the QR code copy."
- **Show only what is needed.** Dinis Cruz, 1 Dec 2026, about 14:53 UTC: "show only what's needed, hide what's not needed, and animate in and out to create an experience for the user."
- **The QR picture goes to Dinis in the session he is in.** Dinis Cruz, 1 Dec 2026, about 16:30 UTC: "you didn't give me any QR code above, which is why I'm confused". cl-1.maestro had sent case-906d6e's hand-over picture in its own session. Dinis sees only the session he is working in. So a keeper sends me the sealed QR text; I draw it with the vendored qrcode-generator, check with jsQR that it reads back the same, and give Dinis only the picture, here. I never tell him to use a picture I have not given him.
- **Always give the short site link with the step.** Dinis Cruz, 1 Dec 2026, about 16:36 UTC: "we should always include the link, since we shouldn't give the user the requirement (and context overlow) to try to find the link". Plain short link only (https://crm.tool.sovereignweb.site/app/#/me), never one with a key or code in it.
