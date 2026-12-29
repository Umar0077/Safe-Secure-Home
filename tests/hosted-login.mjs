import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const hosted = new URL('../test-results/hosted-admin/', import.meta.url);
const root = new URL('../', import.meta.url);
const email = 'reviewer@example.test';
const valid = 'test-only!42';
const invalid = 'wrong-test-value';
const token = password => Buffer.from(email + ':' + password).toString('base64');
const browser = await chromium.launch({ channel: 'chrome' });

async function checkEntry(address, allowLogin) {
  const { origin } = new URL(address);
  const context = await browser.newContext({ serviceWorkers: 'block', offline: true, reducedMotion: 'reduce' });
  const errors = [];
  const attempts = [];
  const publicFiles = new Set(['login.js', 'studio.css', 'login.css', 'reports.css', 'visuals.css']);
  const loaded = new Set();
  let documents = 0;
  await context.route('**/*', async route => {
    const request = route.request();
    const url = new URL(request.url());
    const entry = /^\/admin\/?$/.test(url.pathname);
    const file = /^\/assets\/admin-login\/([\w.-]+)$/.exec(url.pathname)?.[1];
    const asset = /^\/assets\/(?:images\/|fonts\/)?[\w.-]+$/.test(url.pathname);
    const auth = await request.headerValue('authorization');
    const editor = url.pathname === '/admin/studio.js';
    if (url.origin !== origin || url.search || request.method() !== 'GET' || (auth && !editor) ||
        !(entry || asset || publicFiles.has(file) || (editor && allowLogin))) {
      errors.push('Unexpected request to ' + url.origin + url.pathname);
      return route.abort();
    }
    if (request.isNavigationRequest()) documents++;
    if (editor) {
      attempts.push({ auth, type: request.resourceType() });
      if (auth !== 'Basic ' + token(valid)) {
        return route.fulfill({ status: 401, headers: { 'WWW-Authenticate': 'Basic realm="Admin"' }, body: 'Unauthorized' });
      }
    }
    if (file) loaded.add(file);
    const path = entry ? 'admin/index.html' : file ? 'admin/' + file : url.pathname.slice(1);
    await route.fulfill({ path: fileURLToPath(new URL(path, asset ? root : hosted)) });
  });

  // Playwright exposes request headers, but the fetch credentials mode is a browser-side setting.
  await context.addInitScript(() => {
    const fetch = globalThis.fetch;
    globalThis.editorModes = [];
    globalThis.fetch = (input, init) => {
      const request = new Request(input, init);
      if (new URL(request.url).pathname === '/admin/studio.js') globalThis.editorModes.push(request.credentials);
      return fetch(input, init);
    };
  });
  const page = await context.newPage();
  page.setDefaultTimeout(10000);
  page.on('pageerror', error => errors.push(error.message));
  const login = page.locator('#admin-login');
  const password = login.locator('#admin-password');
  const heading = page.locator('#work h1');

  async function checkStorage() {
    const storage = JSON.stringify([await context.storageState({ indexedDB: true }), await page.evaluate(() => sessionStorage)]);
    for (const value of [email, valid, invalid, token(valid), token(invalid)]) {
      assert.ok(!storage.includes(value), 'A login detail was retained in browser storage');
    }
  }
  async function requireLogin(expectedAttempts) {
    await login.waitFor();
    assert.equal(await page.locator('#fill-demo, #work').count(), 0);
    assert.equal(await password.inputValue(), '');
    assert.equal(attempts.length, expectedAttempts);
    await checkStorage();
  }
  async function submit(value) {
    const before = documents;
    const count = attempts.length;
    const modes = await page.evaluate(() => globalThis.editorModes.length);
    await login.locator('#admin-email').fill(email);
    await password.fill(value);
    await login.locator('button[type=submit]').click();
    if (value === valid) {
      await heading.waitFor();
      assert.equal(await heading.innerText(), 'Overview');
      assert.equal(await login.count(), 0);
    } else {
      await login.locator('[role=alert]').waitFor();
      assert.ok((await login.locator('[role=alert]').innerText()).trim());
      assert.equal(await page.locator('#work').count(), 0);
    }
    assert.equal(documents, before, 'Signing in reloaded the page');
    assert.equal(attempts.length, count + 1);
    assert.deepEqual(attempts[count], { auth: 'Basic ' + token(value), type: 'fetch' });
    assert.deepEqual(await page.evaluate(() => globalThis.editorModes), Array(modes + 1).fill('omit'));
    await checkStorage();
  }

  await page.goto(address);
  await login.waitFor();
  assert.deepEqual(loaded, publicFiles);
  assert.equal(await page.locator('.hero-photos img').count(), 6);
  await page.locator('.hero-photos img.active').evaluate(img => img.decode());
  await page.getByRole('img', { name: 'Safe Secure Home' }).evaluate(img => img.decode());
  if (allowLogin) {
    await requireLogin(0);
    await submit(invalid);
    await submit(valid);
    await page.reload();
    await requireLogin(2);
    await submit(valid);
    await page.locator('#sign-out').click();
    await requireLogin(3);
  } else {
    assert.equal(await page.locator('#admin-password, input[type=password], #fill-demo, #work').count(), 0);
    assert.equal(attempts.length, 0);
    assert.deepEqual(await page.evaluate(() => globalThis.editorModes), []);
    await checkStorage();
  }
  assert.deepEqual(errors, []);
  await context.close();
  console.log('Offline hosted ' + (allowLogin ? 'sign-in' : 'public preview') + ' passed at ' + address);
}

try {
  for (const path of ['/admin/', '/admin']) {
    await checkEntry('https://example.test' + path, true);
    await checkEntry('http://example.test:8085' + path, false);
  }
  await checkEntry('http://127.0.0.1:8085/admin/', true);
} finally {
  await browser.close();
}
