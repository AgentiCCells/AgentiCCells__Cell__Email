// Browser check for the CRM vault app (crm/vault-app): opened standalone (made-up demo) and inside a mocked vault
// (window.sg with sg.vfs.list and readText) holding a folder-per-person layout. Fails if a key code reaches the page,
// if a person folder's files are read as people, on a page error, or on horizontal scroll at 390 px.
// Use: node crm/vault-app/build.mjs && node crm/tests/browser-vault-app.cjs [built index.html] [screenshot dir]
// By cl-1.crm.vault-app@SovereignWebsite.dinis, 2026-12-01. Apache-2.0.
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const file = process.argv[2] || path.join(__dirname, '..', '_build', 'vault-app', 'index.html');
const shots = process.argv[3] || null;
const html = fs.readFileSync(file, 'utf8');

function mockVault() {
  const k1 = (a, b) => 'k1.' + a.repeat(120) + '.' + b.repeat(64) + '.';
  const files = {
    'manifest.json': JSON.stringify({ schema: 'crm.vault/1', synthetic: false, name: 'CRM team (mock)', owner: 'Team', created_at: '2026-12-01T01:00:00Z', twin: null, confidential: false }),
    'crm/stages.json': JSON.stringify({ schema: 'crm.stages/1', stages: [{ id: 'new', name: 'New' }, { id: 'won', name: 'Won' }] }),
    'orgs/o1.json': JSON.stringify({ schema: 'crm.org/1', id: 'o1', name: 'Example Org', domain: 'example.org', kind: 'partner' }),
    'crm/leads/o1.json': JSON.stringify({ schema: 'crm.lead/1', org: 'o1', stage: 'new', owner: 'A' }),
    'people/p1/person.json': JSON.stringify({ schema: 'crm.person/1', id: 'p1', name: 'Pat Example', emails: ['pat@example.org'], org: 'o1' }),
    'people/p1/inbox/2026-12-01-x.json': JSON.stringify({ schema: 'crm.inbox/1', note: 'not a person' }),
    'people/p1/notes/2026-12-01-hello.md': '# Coffee notes\n\nMet at the **meetup**; wants `slides`.\n\n- one\n- two\n\n<img src=x onerror="window.__xss=1">\n\nTheir code ' + k1('Q', 'R') + ' should be hidden.\n',
    'people/p2.json': JSON.stringify({ schema: 'crm.person/1', id: 'p2', name: 'Sam Legacy', emails: ['sam@example.org'], org: 'o1' }),
    'crm/keys/p1.json': JSON.stringify({ schema: 'crm.key/1', person: 'p1', code: k1('Z', 'Y'), fp: 'sha256:1111111111111111', enc_fp: 'sha256:2222222222222222', how: 'qr', verifier: k1('X', 'W'), verifier_fp: 'sha256:3333333333333333' }),
    'index.html': '<html></html>', 'app.json': '{}', 'README.md': '# readme',
  };
  const list = async (prefix) => {
    prefix = String(prefix || '').replace(/^\/+/, '');
    const kids = new Map();
    for (const p of Object.keys(files)) {
      if (!p.startsWith(prefix)) continue;
      const rest = p.slice(prefix.length), i = rest.indexOf('/');
      if (i < 0) kids.set(rest, { path: '/' + p, name: rest, size: files[p].length, type: 'file' });
      else kids.set(rest.slice(0, i), { path: '/' + prefix + rest.slice(0, i), name: rest.slice(0, i), type: 'folder' });
    }
    return [...kids.values()];
  };
  window.sg = { vfs: { list, readText: async (p) => { p = p.replace(/^\/+/, ''); if (!(p in files)) throw new Error('ENOENT'); return files[p]; } }, app: { writable: false }, ui: { preview: async () => ({ ok: true }) } };
}

(async () => {
  const b = await chromium.launch();
  const fails = [];
  for (const [mode, width] of [['demo', 1200], ['sg', 1200], ['sg', 390]]) {
    const p = await b.newPage({ viewport: { width, height: 900 } });
    const errs = [];
    p.on('pageerror', (e) => errs.push(e.message));
    p.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
    if (mode === 'sg') await p.addInitScript(mockVault);
    await p.route('http://vault-app.test/', (r) => r.fulfill({ contentType: 'text/html', body: html }));
    await p.goto('http://vault-app.test/');
    await p.waitForFunction(() => !/Loading|Reading|Listing/.test(document.getElementById('sub').textContent), null, { timeout: 10000 });
    const text = () => p.evaluate(() => document.body.innerText);
    const prose = () => p.evaluate(() => { const c = document.body.cloneNode(true); c.querySelectorAll('pre, script, style').forEach((e) => e.remove()); return c.textContent; });
    let words = '';
    const nav = (v) => p.click(`nav button:has-text("${v}")`);
    let all = await text(); words += await prose();
    for (const v of ['People', 'Companies', 'Leads', 'Actions', 'Keys', 'Onboarding', 'Drafts', 'All files', 'Overview']) { await nav(v); all += await text(); words += await prose(); }
    await nav('People'); await p.click('main table .link'); all += await text(); words += await prose();
    await nav('Keys'); for (const d of await p.$$('main details')) await d.evaluate((e) => { e.open = true; }); all += await text(); words += await prose();
    await nav('All files');
    const n = (await p.$$('main table .link')).length;
    for (let i = 0; i < n; i++) { await p.locator('main table .link').nth(i).click(); all += await text(); words += await prose(); await nav('All files'); }
    if (/\bnull\b|\bundefined\b|\[object Object\]/.test(words)) fails.push(`${mode}@${width}: stray null, undefined or [object Object] on the page`);
    if (/k1\.[A-Za-z0-9_-]{40,}/.test(all)) fails.push(`${mode}@${width}: a key code reached the page`);
    const sw = await p.evaluate(() => document.documentElement.scrollWidth);
    if (sw > width + 1) fails.push(`${mode}@${width}: horizontal scroll (${sw} px)`);
    if (mode === 'sg') {
      await nav('People');
      const ppl = await p.$$eval('main tbody tr', (r) => r.length);
      if (ppl !== 2) fails.push(`sg@${width}: expected 2 people, got ${ppl}`);
      await p.click('main table .link:has-text("Pat Example")');
      const t = await text();
      if (!t.includes('2026-12-01-hello.md')) fails.push(`sg@${width}: the person's notes are not shown`);
      await p.click('main details.note-doc summary');
      await p.waitForSelector('main details.note-doc .md h4');
      const note = await p.$eval('main details.note-doc', (e) => ({ h: e.querySelector('.md h4')?.textContent, strong: e.querySelector('.md strong')?.textContent, li: e.querySelectorAll('.md li').length, img: e.querySelectorAll('img').length, text: e.innerText }));
      if (note.h !== 'Coffee notes' || note.strong !== 'meetup' || note.li !== 2) fails.push(`sg@${width}: the note's Markdown is not rendered (${JSON.stringify(note).slice(0, 120)})`);
      if (note.img || await p.evaluate(() => window.__xss)) fails.push(`sg@${width}: HTML in a note became markup`);
      if (/k1\.[A-Za-z0-9_-]{40,}/.test(note.text) || !note.text.includes('[hidden]')) fails.push(`sg@${width}: a key code in a note was not hidden`);
      if (!t.includes('sha256:1111111111111111')) fails.push(`sg@${width}: the key fingerprint is not shown`);
    }
    await nav('Overview');
    if (shots) await p.screenshot({ path: path.join(shots, `vault-app-${mode}-${width}.png`) });
    if (errs.length) fails.push(`${mode}@${width}: ${errs.join(' | ')}`);
    console.log(`${mode}@${width}: ${await p.title()} | ${await p.$eval('#sub', (e) => e.textContent)}`);
    await p.close();
  }
  await b.close();
  console.log(fails.length ? 'FAIL\n' + fails.join('\n') : 'OK');
  process.exit(fails.length ? 1 : 0);
})();
