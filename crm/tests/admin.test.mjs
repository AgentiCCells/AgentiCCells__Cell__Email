// Tests for the admin section generator (crm/scripts/build-admin.mjs, crm/admin/pages.mjs). cl-1.crm.admin-dev, 1 Dec 2026.
import test from 'node:test';
import assert from 'node:assert/strict';
import { scrub, account, agentCard, SHOW_SESSIONS } from '../scripts/build-admin.mjs';
import { esc, renderPages } from '../admin/pages.mjs';

test('scrub drops session links and email addresses, keeps agent names', () => {
  const s = scrub('ask https://claude.ai/code/session_018yvwtQfoigL4kHFQ2yfQJv or someone@example.com; cl-1.conductor.crm@SovereignWebsite.dinis');
  assert.ok(!s.includes('session_0'));
  assert.ok(!s.includes('someone@example.com'));
  assert.ok(s.includes('cl-1.conductor.crm@SovereignWebsite.dinis'));
});

test('account labels are one per account', () => {
  for (const a of ['cl-1', 'cl-1 (account A)', 'account-a']) assert.equal(account(a), 'A (cl-1)');
  assert.equal(account('account-c'), 'C');
  assert.equal(account('cl-2'), 'B (cl-2)');
});

test('agent cards carry no session while session links are off', () => {
  assert.equal(SHOW_SESSIONS, false);
  const c = agentCard({ agent: 'x.y@P.dinis', session: 'https://claude.ai/code/session_abcdefghijkl', waiting_on: ['Dinis: a go'] }, 'test');
  assert.equal(c.session, undefined);
  assert.deepEqual(c.waiting_on, [{ what: 'Dinis: a go' }]);
});

test('pages escape data and every page has its share tags and a next line', () => {
  assert.equal(esc('<a href="x">'), '&lt;a href=&quot;x&quot;&gt;');
  const evil = '<script>alert(1)</script>';
  const pages = renderPages({
    team: { read: '2026-12-01T12:00Z', sessions_shown: false, agents: [agentCard({ agent: 'a.b@P.dinis', role: evil, account: 'cl-1' }, 'test')] },
    repos: { read: '2026-12-01T12:00Z', active_days: 7, repos: [], vaults: [] },
    decisions: { decisions: [{ title: evil, decides: 'Dinis Cruz', blocked: 'x', state: 'open' }] },
  });
  for (const [p, html] of Object.entries(pages)) {
    if (!p.endsWith('.html')) continue;
    assert.ok(!html.includes(evil), p);
    for (const tag of ['og:title', 'og:description', 'og:image', 'og:url', 'twitter:card', 'twitter:image']) assert.ok(html.includes(tag), `${p} ${tag}`);
    assert.match(html, /<p class="next"><strong>Next:<\/strong>/, p);
    assert.ok(!html.includes(String.fromCharCode(0x2014)), `${p} has an em dash`);
  }
});
