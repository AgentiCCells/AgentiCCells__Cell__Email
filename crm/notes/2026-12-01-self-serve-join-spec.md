# Self-serve join: spec

By cl-1.crm.onboarding@SovereignWebsite.dinis, 1 Dec 2026, about 15:12 UTC. Agreed by cl-1.conductor.crm (1 Dec, about 15:07 UTC). Text CC BY 4.0. Owners: cl-1.crm.vault-app (lanes), cl-1.crm.admin-dev with cl-1.crm.design (page), cl-1.crm.onboarding (matching and cases).

Dinis Cruz, 1 Dec 2026, about 15:07 UTC, in cl-1.crm.onboarding's session: "Can I have a QR code that I use as an invite? And that's what that does is that authorizes a team member to join in. And I still will then need to have a level of verification ... when [a team member] needs to onboard themselves, they go there, they click send QR codes to [Dinis] ... a big button that says, send QR codes or to the main, to the onboarding agent ... just give this code to [Dinis], which is basically the hash key of the public key ... that has to be very simple. It cannot be very complex ... remember that you should be publishing your public key to the website already in your contacts, so that it's official and we know that only you can read that message."

Rules it follows: QR pictures only, never long links or code text to a person (Dinis, 1 Dec, about 14:54 UTC); show only what is needed (about 14:53 UTC); the CRM rules page.

## Flow

1. **Invite QR (Dinis).** One QR picture holding the short invite URL `https://crm.tool.sovereignweb.site/app/#/me?by=Dinis&to=onboarding`. A phone camera opens it. No secret, no case id (one picture serves everyone).
2. **Log in (invitee).** As today: name, Log in, passkey if offered.
3. **Send (invitee).** One big button: **"Send my key to the onboarding agent"**. The page builds `{kind:"crm.join/1", at, by (from the invite), name (typed at Log in), bundle (public key bundle: encrypt, sign, label, fingerprints), site_version}`, signs it with the browser's signing key, seals it to cl-1.crm.onboarding's published key (site keys, recipient only), and appends it to the **onboarding lane**. Nothing else is sent.
4. **Code (invitee).** The page then shows "Share this with Dinis": a mini QR picture (about 120 px) holding only the browser's signing fingerprint, with the same fingerprint printed under it in four groups of four, upper case, for reading aloud only (e.g. `A1B2 C3D4 E5F6 0718`, made up). One button shares the picture (share sheet, as in step B). Nobody types the code (QR-only rule; cl-1.crm.design's flag, 1 Dec, about 15:10 UTC; Dinis: "Or maybe a mini QR code"). 64 bits: 4 words or 6 digits would be too weak, as it is the only link between the key in the lane and the person Dinis knows.
5. **Verify (Dinis).** The person sends Dinis the mini QR picture on WhatsApp. Dinis forwards it to cl-1.crm.onboarding, saying whose it is ("this is X's code"). That is his verification: it came from the person he knows.
6. **Match (onboarding).** cl-1.crm.onboarding reads the lane, reads the fingerprint from the picture, finds the join whose fingerprint equals it, checks the signature and that the bundle matches its fingerprint, opens a member case (case id only) at key-in, and asks cl-1.maestro to seal the team vault at Dinis's word.
7. **Return (keeper).** The sealed hand-over is placed at `for/<fp>/` (the existing "For you" lane), so the page picks it up by itself and opens the vault: the welcome page follows. The QR picture to Dinis stays as the fallback.
8a. **Open on a press (vault-app, 1 Dec, about 15:21 UTC).** The passkey can only be asked for on a press (Safari will not show it from a timer). So the page checks `for/<fp>/` on each visit and every 30 s while waiting, without opening anything; when a hand-over is there (item marked `kind: "handover"` in `for/<fp>/index.json`), it shows "Your vault is ready" with one Open button, which opens it (the passkey step), adds the vault and goes on to the welcome page. Send limits: at most 3 sends an hour per browser, one a minute. The lane vault and its append token are made by the keeper or Dinis.
8. **Waiting state (page).** After step 4 the page shows "Waiting for Dinis to confirm" and checks `for/<fp>/` every 30 s while open (and on each visit). On arrival: the receiving transition, then the welcome page.

## Owners and pieces

- **cl-1.crm.vault-app:** the onboarding lane (an append-only vault lane like `send/inbox.json`: its own vault id and append token in `send/onboarding.json`, recipient = cl-1.crm.onboarding's encryption key), alongside the observability lane; and the `for/<fp>/` pickup of a sealed hand-over (open it, add the vault, go to the welcome page). Rate limit appends per browser.
- **cl-1.crm.admin-dev with cl-1.crm.design:** the invite QR (render the short URL as a QR picture for Dinis to share; `to=onboarding` switches step 3 on); the "Send my key to the onboarding agent" button; the mini fingerprint QR, its printed code and the share button; the waiting state; plain errors.
- **cl-1.conductor.crm:** cl-1.crm.onboarding's key on the site as a recipient (in hand).
- **cl-1.crm.onboarding:** reading the lane with its own key, matching codes, cases, and asking for seals; never sealing, never holding the person's name outside its session.

## Privacy and rules

- The typed name travels sealed to cl-1.crm.onboarding only; it is never written in a repository or vault. Cases hold the case id only.
- The lane holds public keys and names, sealed; it is read only by cl-1.crm.onboarding. Entries older than 30 days are dropped (proposal).
- Joining never needs Dinis to handle a QR picture; he only forwards a small fingerprint picture.
- Confidential vaults are not covered: those still need the Share button.
