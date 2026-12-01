#!/usr/bin/env node
// Read the onboarding lane: open each crm.join/1 entry sealed to cl-1.crm.onboarding's key, check its signature and
// fingerprints, and (with --code) say which entry matches the code Dinis forwarded. Run by cl-1.crm.onboarding only.
//   node crm/tools/read-join.mjs --entries <file: one base64 lane payload per line> --key <private_key.pem (encrypted PKCS8)>
//        --pass-file <file holding the key's passphrase> [--code "A1B2 C3D4 E5F6 0718"]
// Prints per entry: ok or the problem, the signing fingerprint, by, at. Never prints the name unless --show-name (the
// name stays in the agent's session, never in a file). Never prints a private key. Format from cl-1.crm.vault-app
// (1 Dec 2026, about 15:31 UTC): payload = base64 of a pki.sgit.ai v2 envelope {v, w, i, c} (RSA-OAEP-256 wraps an
// AES-256-GCM key) whose plaintext is {signed: {key, alg: 'ECDSA-P256-SHA256-P1363', sig}, entry_json}; sig is over the
// UTF-8 bytes of entry_json and checks against entry.bundle.sign. By cl-1.crm.onboarding@SovereignWebsite.dinis,
// 2026-12-01. Apache-2.0.
import { readFileSync } from 'node:fs';
import { createPrivateKey, webcrypto } from 'node:crypto';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const K = await import(pathToFileURL(join(ROOT, 'src/app/vendor/pki/v0.2.28/keys.js')));
const { subtle } = webcrypto;
const args = process.argv.slice(2), opt = (k) => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : undefined; };
const need = (k) => opt(k) || (console.error(`read-join: --${k} is needed`), process.exit(2));
const pass = readFileSync(need('pass-file'), 'utf8').trim();
const pkcs8 = createPrivateKey({ key: readFileSync(need('key')), passphrase: pass }).export({ type: 'pkcs8', format: 'der' });
const rsa = await subtle.importKey('pkcs8', pkcs8, { name: 'RSA-OAEP', hash: 'SHA-256' }, false, ['decrypt']);
const norm = (s) => String(s || '').toLowerCase().replace(/^sha256:/, '').replace(/[^0-9a-f]/g, '');
const want = opt('code') ? norm(opt('code')) : null;

export async function openEntry(line) {
  // The lane stores base64 of the page's sealed text, which is itself base64 of the envelope JSON: undo one or two layers.
  let text = Buffer.from(line.trim(), 'base64').toString('utf8');
  if (!text.trim().startsWith('{')) text = Buffer.from(text.trim(), 'base64').toString('utf8');
  const env = JSON.parse(text);
  if (env.v !== 2) throw new Error('not a v2 envelope');
  const raw = await subtle.decrypt({ name: 'RSA-OAEP' }, rsa, K.unb64(env.w));
  const aes = await subtle.importKey('raw', raw, 'AES-GCM', false, ['decrypt']);
  const plain = JSON.parse(K.fromUtf8(await subtle.decrypt({ name: 'AES-GCM', iv: K.unb64(env.i), tagLength: 128 }, aes, K.unb64(env.c))));
  const entry = JSON.parse(plain.entry_json);
  const b = entry.bundle || {};
  const problems = [];
  if (entry.kind !== 'crm.join/1' && entry.schema !== 'crm.join/1') problems.push('not a crm.join/1');
  if (plain.signed?.alg !== 'ECDSA-P256-SHA256-P1363') problems.push('unexpected signature algorithm');
  if (await K.fingerprint(b.encrypt) !== b.fingerprint) problems.push('encrypt key does not hash to its fingerprint');
  if (await K.fingerprint(b.sign) !== b.signing_fingerprint) problems.push('sign key does not hash to its fingerprint');
  if (plain.signed?.key !== b.signing_fingerprint) problems.push('signed.key is not the bundle signing fingerprint');
  const pub = await subtle.importKey('spki', K.unpem(b.sign).der, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['verify']);
  if (!(await subtle.verify({ name: 'ECDSA', hash: 'SHA-256' }, pub, K.unb64(plain.signed?.sig || ''), K.utf8(plain.entry_json)))) problems.push('signature does not check');
  return { entry, problems };
}

const lines = readFileSync(need('entries'), 'utf8').split('\n').filter((l) => l.trim());
let matched = 0;
for (const [n, line] of lines.entries()) {
  try {
    const { entry, problems } = await openEntry(line);
    const fp = entry.bundle?.signing_fingerprint;
    const hit = want && norm(fp).startsWith(want) && want.length >= 16;
    if (hit) matched++;
    console.log(`${n + 1}: ${problems.length ? 'PROBLEM ' + problems.join('; ') : 'ok'} | ${fp} | by ${entry.by || '-'} | at ${entry.at || '-'}${hit ? ' | MATCHES the code' : ''}${args.includes('--show-name') ? ' | name ' + entry.name : ''}`);
  } catch (e) { console.log(`${n + 1}: cannot open (${e.message})`); }
}
if (want) console.log(matched === 1 ? 'one entry matches the code' : matched ? `${matched} entries match: ask Dinis which` : 'no entry matches the code');
