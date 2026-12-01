// Browser check of the fixes from cl-1.crm.sherpa's cold walk 01 (org-task0020), in demo mode, at 390, 375 and 320 px:
// no sideways scroll on Today, You and Open with a vault key; the invite button's label and wrapping; no copy failure
// straight after Log in; the menu item and the line for invitees on Open with a vault key; the paste box's two messages.
//   node crm/tests/browser-coldwalk.cjs <out-folder>   (built site at http://localhost:8765)
// By cl-1.crm.admin-dev@SovereignWebsite.dinis, 1 Dec 2026. Apache-2.0.
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const BASE = 'http://localhost:8765/';
const OUT = process.argv[2] || null;
const errors = [];
const check = (ok, what) => { if (!ok) errors.push(what); };

(async () => {
  const b = await chromium.launch();
  for (const width of [390, 375, 320]) {
    const ctx = await b.newContext({ viewport: { width, height: 800 } });
    const p = await ctx.newPage();
    p.on('pageerror', (e) => errors.push(`${width}: page error ${e.message}`));
    const wide = async (where) => { const sw = await p.evaluate(() => document.documentElement.scrollWidth); check(sw <= width, `${width} ${where}: page is ${sw} px wide`); };

    await p.goto(BASE + '#/today'); await p.waitForSelector('.welcome-ways a.button', { timeout: 15000 });
    const label = (await p.textContent('.welcome-ways a.button')).trim();
    check(label === 'Invited to a team? Connect here', `${width} Today: invite button says "${label}"`);
    check(await p.evaluate(() => getComputedStyle(document.querySelector('.welcome-ways a.button')).whiteSpace) === 'normal', `${width} Today: invite button does not wrap`);
    await wide('Today');
    if (OUT && width === 320) { fs.mkdirSync(OUT, { recursive: true }); await p.screenshot({ path: path.join(OUT, 'today-320.png') }); }

    const menu = await p.$$eval('header.bar nav a', (as) => as.map((a) => a.textContent.trim()));
    check(menu.includes('Open with a vault key') && !menu.includes('Open your vault'), `${width} menu: ${menu.join(', ')}`);
    check(menu.indexOf('Open with a vault key') === menu.indexOf('You') + 1, `${width} menu: Open with a vault key is not just below You`);

    await p.goto(BASE + '#/open'); await p.waitForSelector('h1');
    check((await p.textContent('h1')).trim() === 'Open with a vault key', `${width} open page title`);
    check(/Invited by someone\?/.test(await p.textContent('main')), `${width} open page: no line for invitees`);
    await wide('Open with a vault key');

    await p.goto(BASE + '#/me'); await p.waitForSelector('#li-name');
    await p.fill('#li-name', 'Sam Sample'); await p.click('#login button[type=submit], #login [type=submit]');
    await p.waitForSelector('img.qr', { timeout: 30000 }); await p.waitForTimeout(800);
    const status = ((await p.textContent('#copy-status').catch(() => '')) || '').trim();
    check(status === '', `${width} You: after Log in the copy status says "${status}"`);
    check(/^Dinis sends back a link made for this browser\. Open it on this same phone\.$/.test(((await p.textContent('.next-step').catch(() => '')) || '').trim()), `${width} You: no line on what happens next`);
    await wide('You, logged in');
    if (OUT && width === 320) await p.screenshot({ path: path.join(OUT, 'you-320.png'), fullPage: true });

    await p.fill('#rc-text', ''); await p.click('#receive [type=submit]');
    check(/^Paste the code that came back first/.test(((await p.textContent('#rc-status')) || '').trim()), `${width} paste box: empty input message`);
    await p.fill('#rc-text', 'hello, here is the thing'); await p.click('#receive [type=submit]');
    check(/^That is not a vault code\./.test(((await p.textContent('#rc-status')) || '').trim()), `${width} paste box: not-a-code message`);
    await ctx.close();
  }
  await b.close();
  console.log('errors:', JSON.stringify(errors));
  process.exit(errors.length ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
