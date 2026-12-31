/* global window */
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { chromium } from 'playwright';
import { defaults, eventLabels, tracking, validate } from '../src/integrations.mjs';

const source = await readFile(new URL('../src/scripts/tracking.js', import.meta.url), 'utf8');
const css = await readFile(new URL('../src/styles/tracking.css', import.meta.url), 'utf8');
// Construct a test-only value in memory. Route all requests to local fixtures.
const measurement = 'G-' + Date.now().toString().slice(-10).replaceAll('0', 'A');
const enabled = { ...defaults, measurement, enabled: true };
assert.equal(tracking(), '');
assert.equal(tracking({ measurement }), '');
assert.throws(() => validate({ enabled: true }));
assert.throws(() => validate({ enabled: 'false' }));
assert.throws(() => validate({ apiKey: 'unexpected' }));
assert.throws(() => validate({ contactProvider: 'private value' }));
assert.throws(() => validate({ verification: '"><script>' }));
assert.throws(() => validate({ verification: 'sk-proj-test-only' }));
assert.throws(() => validate({ measurement: 'G-invalid</script>' }));
assert.throws(() => validate({ ...enabled, ...Object.fromEntries(Object.keys(eventLabels).map(key => [key, false])) }));
const token = 'verification-test-value';
assert.equal(tracking({ verification: token }), '<meta name="google-site-verification" content="' + token + '">');

function fixture(settings) {
  return `<!doctype html><html lang="en"><head>
    <link rel="canonical" href="https://readyhomewarranty.test/article.html">
    <title>private@example.test</title><style>${css}</style>${tracking(settings)}</head>
    <body class="article-page" data-type="article">
      <button data-quote="">Quote</button>
      <form id="quote"><input id="zip"><button>Preview</button><div class="summary" hidden>Summary</div></form>
      <button data-guide="private@example.test">Explore coverage</button>
      <button class="plan-highlight" aria-pressed="true">Plan</button>
      <form id="contact-form"><input type="email" required><textarea></textarea><button>Preview</button></form>
      <div id="preview" hidden>Preview</div>
      <button data-analytics-preferences hidden>Analytics preferences</button>
      <div class="fine-print"><div></div></div>
      <div class="reading-body" style="height:3000px"></div>
      <script>
        document.addEventListener('submit', event => {
          event.preventDefault();
          const selector = event.target.id === 'quote' ? '.summary' : '#preview';
          document.querySelector(selector).hidden = false;
        });
      </script>
      <script>${source}</script>
    </body></html>`;
}

const browser = await chromium.launch({ channel: 'chrome' });
try {
  const page = await browser.newPage();
  page.setDefaultTimeout(5000);
  let settings = defaults;
  const requests = [];
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.route('**/*', async route => {
    const url = new URL(route.request().url());
    if (url.origin === 'https://readyhomewarranty.test') {
      return route.fulfill({ contentType: 'text/html', body: fixture(settings) });
    }
    requests.push(url.href);
    return route.fulfill({ contentType: 'application/javascript', body: 'window.mockLoaded = true;' });
  });
  const data = () => page.evaluate(() => (window.dataLayer || []).map(command => Array.from(command)));
  const eventNames = async () => (await data()).filter(([cmd]) => cmd === 'event').map(([,name]) => name);
  const choose = decision => page.locator('[data-consent="' + decision + '"]').click();
  const preferences = page.locator('.fine-print').getByRole('button', { name: 'Analytics preferences' });
  const optOut = page.locator('[data-analytics-preferences]');
  const click = selector => page.locator(selector).click();
  await page.goto('https://readyhomewarranty.test/article.html?email=private@example.test#secret');
  assert.equal(await page.locator('#hw-consent').count(), 0);
  assert.deepEqual(await data(), []);
  settings = enabled;
  await page.reload();
  await click('[data-quote]');
  await choose('no');
  await page.reload();
  assert.ok(await page.locator('#hw-consent').isHidden());
  assert.deepEqual(requests, []);
  assert.deepEqual(await data(), []);
  await preferences.click();
  await choose('yes');
  await page.waitForFunction(() => window.mockLoaded);
  assert.deepEqual(requests, ['https://www.googletagmanager.com/gtag/js?id=' + measurement]);
  const setup = await data();
  assert.equal(setup[0][2].analytics_storage, 'denied');
  assert.equal(setup[1][2].analytics_storage, 'granted');
  assert.equal(setup[1][2].ad_storage, 'denied');
  assert.equal(setup.find(([cmd]) => cmd === 'config')[2].send_page_view, false);
  assert.deepEqual(await eventNames(), ['page_view']);
  await click('[data-quote]');
  await page.locator('#zip').fill('02108');
  await click('#quote button');
  await click('#quote button');
  await click('[data-guide]');
  await click('.plan-highlight');
  await page.locator('#contact-form input').fill('private@example.test');
  await page.locator('textarea').fill('Private text');
  await click('#contact-form button');
  await page.evaluate(() => window.scrollTo(0, 2300));
  await page.waitForFunction(() => window.dataLayer.some(command => command[1] === 'article_engagement'));
  assert.deepEqual((await eventNames()).sort(), Object.keys(eventLabels).sort());
  assert.doesNotMatch(JSON.stringify(await data()), /private|02108|secret|@example/i);
  await optOut.click();
  await choose('no');
  assert.ok(await optOut.evaluate(button => button === button.ownerDocument.activeElement));
  const before = await eventNames();
  await click('[data-quote]');
  assert.deepEqual(await eventNames(), before);
  assert.ok(await page.evaluate(id => window['ga-disable-' + id], measurement));
  await preferences.click();
  await choose('yes');
  assert.deepEqual(await eventNames(), before);
  assert.equal(requests.length, 1);
  await page.reload();
  assert.deepEqual(await eventNames(), ['page_view']);
  settings = { ...enabled, quote_click: false, page_view: false };
  await page.reload();
  await choose('yes');
  await click('[data-quote]');
  await click('[data-guide]');
  assert.deepEqual(await eventNames(), ['coverage_interaction']);
  assert.deepEqual(errors, []);
  console.log('Public configuration, opt-in, event selection, privacy, one page view and withdrawal passed using a mock tag.');
} finally {
  await browser.close();
}
