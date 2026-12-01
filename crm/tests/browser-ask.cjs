// Browser check of the Ask panel, in demo mode, at desktop and phone width (no network): with no built-in model it says so
// plainly and cannot send; with a stand-in for Chrome's built-in model it sends only the company page's records, labels the
// answer as a model's with its cost, and reads it aloud only with a voice on the device, saying a model wrote it. Also: no
// request leaves the page, no horizontal scroll.
//   node crm/tests/browser-ask.cjs <out-folder>   (built site at http://localhost:8765)   By cl-1.crm.llm@SovereignWebsite.dinis, 2026-12-01. Apache-2.0.
const { chromium } = require('playwright'); const S = process.argv[2];
const STAND_IN = () => {
  window.__prompts = [];
  window.LanguageModel = {
    availability: async () => 'available',
    create: async (o) => ({ async *promptStreaming(q) { window.__prompts.push({ init: o.initialPrompts, q }); yield 'Made-up answer '; yield 'about this company.'; }, destroy() {} }),
  };
};
const VOICES = () => {
  window.__spoken = [];
  const voices = [{ name: 'Remote UK', lang: 'en-GB', localService: false, voiceURI: 'remote' }, { name: 'Local UK', lang: 'en-GB', localService: true, voiceURI: 'local' }];
  Object.defineProperty(window, 'speechSynthesis', { value: { getVoices: () => voices, speak: (u) => window.__spoken.push({ text: u.text, voice: u.voice.voiceURI }), cancel() {}, addEventListener() {} } });
  window.SpeechSynthesisUtterance = function (t) { this.text = t; };
};
(async () => {
  const b = await chromium.launch(); const errs = []; let bad = 0;
  const check = (tag, what, ok) => { console.log(tag, what, ok ? 'ok' : 'FAIL'); if (!ok) bad++; };
  // No model in the browser.
  {
    const p = await b.newPage({ viewport: { width: 1200, height: 900 }, deviceScaleFactor: 1 });
    p.on('pageerror', (e) => errs.push(e.message));
    await p.goto('http://localhost:8765/#/today'); await p.waitForSelector('h1');
    await p.click('#ask-toggle'); await p.waitForSelector('#ask:not([hidden])');
    await p.waitForFunction(() => /No model is available here/.test(document.querySelector('#ask-status').textContent));
    check('none', 'says plainly that no model is available, and Ask is off', await p.$eval('#ask-go', (x) => x.disabled));
    check('none', 'names who sees what is sent', /Who sees what you send: Nobody else/.test(await p.textContent('.ask-who')));
    await p.close();
  }
  for (const [w, tag] of [[1200, 'wide'], [390, 'phone']]) {
    const p = await b.newPage({ viewport: { width: w, height: 900 }, deviceScaleFactor: 1 });
    const outside = [];
    p.on('request', (r) => { if (!r.url().startsWith('http://localhost:8765/')) outside.push(r.url()); });
    p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
    await p.addInitScript(STAND_IN); await p.addInitScript(VOICES);
    await p.goto('http://localhost:8765/#/board'); await p.waitForSelector('tbody tr');
    const href = await p.$eval('tbody a[href^="#/company/"]', (a) => a.getAttribute('href'));
    await p.goto('http://localhost:8765/' + href); await p.waitForSelector('h1');
    const name = await p.textContent('main h1');
    await p.click('#ask-toggle'); await p.waitForSelector('#ask:not([hidden])');
    await p.waitForFunction(() => /Ready/.test(document.querySelector('#ask-status').textContent));
    check(tag, 'says what is sent and from where', /records? \(.*company.*\).*the demo \(made-up records\)/.test(await p.textContent('#ask-sent')));
    const ctx = await p.textContent('#ask-context');
    check(tag, 'the context is this company only', ctx.includes(`Page: ${name}`) && /\[company\]/.test(ctx));
    await p.fill('#ask-q', 'Summarise this company'); await p.click('#ask-go');
    await p.waitForFunction(() => /Written by a model/.test(document.querySelector('.ask-label')?.textContent || ''));
    const label = await p.textContent('.ask-label');
    check(tag, 'answer shown as text', (await p.textContent('.ask-text')) === 'Made-up answer about this company.');
    check(tag, 'labelled as a model\'s, with $0 and its source', /^Written by a model: chrome-built-in via this device .*, \$0 \(cost source: on device\)$/.test(label));
    const sent = await p.evaluate(() => window.__prompts[0]);
    check(tag, 'the model got the records as material and the question', /<records>/.test(sent.init[1].content) && sent.init[1].content.includes(name) && sent.q === 'Summarise this company');
    check(tag, 'session cost shown', /This panel: 1 question, \$0/.test(await p.textContent('#ask-total')));
    check(tag, 'only the voice on the device is offered', (await p.$$eval('#ask-voice option', (o) => o.map((x) => x.value))).join() === 'local');
    await p.click('.ask-answers button');
    const spoken = await p.evaluate(() => window.__spoken[0]);
    check(tag, 'read aloud with the local voice, saying a model wrote it', spoken.voice === 'local' && /^This answer was written by a model\. Made-up answer/.test(spoken.text));
    check(tag, 'hidden buttons stay hidden', await p.$eval('#ask-stop', (x) => getComputedStyle(x).display === 'none') && await p.$eval('#ask-download', (x) => getComputedStyle(x).display === 'none'));
    check(tag, 'no request left the page', outside.length === 0);
    check(tag, 'no horizontal scroll', await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    if (S) await p.screenshot({ path: `${S}/ask-${tag}.png` });
    await p.click('a[href="#/contacts"], nav a[href="#/contacts"]').catch(() => p.goto('http://localhost:8765/#/contacts'));
    await p.waitForFunction(() => /Page: Contacts/.test(document.querySelector('#ask-context').textContent));
    check(tag, 'a new page starts a new conversation', (await p.$$('.ask-answers li')).length === 0);
    await p.close();
  }
  console.log('errors:', errs); await b.close(); process.exit(bad || errs.length ? 1 : 0);
})().catch((e) => { console.log('FAILED', e.message); process.exit(1); });
