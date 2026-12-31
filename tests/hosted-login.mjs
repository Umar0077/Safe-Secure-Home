import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { packWorkspace } from '../src/pack-workspace.mjs';

const hosted = new URL('../test-results/hosted-admin/', import.meta.url);
const root = new URL('../', import.meta.url);
const email = 'reviewer@example.test';
const valid = 'test-only!42';
const invalid = 'wrong-test-value';
const token = password => Buffer.from(email + ':' + password).toString('base64');
const workspace = await packWorkspace(email, valid, await readFile(new URL('admin/studio.js', hosted)));
const details = [email, valid, invalid, token(valid), token(invalid)];
const browser = await chromium.launch({ channel: 'chrome' });

async function checkEntry(address, serverAuth) {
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
    const archive = file === 'workspace.zip';
    if (url.origin !== origin || url.username || url.password || url.search || url.hash ||
        request.method() !== 'GET' || request.postData() !== null || (auth && !editor) ||
        !(entry || asset || publicFiles.has(file) || (serverAuth ? editor : archive))) {
      errors.push('Unexpected request during sign-in');
      return route.abort();
    }
    if (request.isNavigationRequest()) documents++;
    if (archive) {
      attempts.push({ auth, type: request.resourceType() });
      if (await request.headerValue('cookie')) errors.push('Cookie sent with workspace download');
      return route.fulfill({ contentType: 'application/zip', body: Buffer.from(workspace) });
    }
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
      const path = new URL(request.url).pathname;
      if (path === '/admin/studio.js' || path === '/assets/admin-login/workspace.zip') {
        if (path.endsWith('.zip') && [...request.headers].length) throw Error('Unexpected workspace request headers');
        globalThis.editorModes.push(request.credentials);
      }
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
    for (const value of details) {
      assert.ok(!storage.includes(value), 'A login detail was retained in browser storage');
      assert.ok(!decodeURIComponent(page.url()).includes(value), 'A login detail appeared in the URL');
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
    const requests = attempts.length - count;
    // The browser may reuse the encrypted ZIP after a failed local sign-in.
    if (serverAuth || !modes) assert.equal(requests, 1);
    else assert.ok(requests === 0 || requests === 1);
    if (requests) assert.deepEqual(attempts[count], { auth: serverAuth ? 'Basic ' + token(value) : null, type: 'fetch' });
    assert.deepEqual(await page.evaluate(() => globalThis.editorModes), Array(modes + requests).fill('omit'));
    await checkStorage();
  }

  await page.goto(address);
  await login.waitFor();
  assert.deepEqual(loaded, publicFiles);
  assert.equal(await page.locator('.hero-photos img').count(), 6);
  await page.locator('.hero-photos img.active').evaluate(img => img.decode());
  await page.getByRole('img', { name: 'Ready Home Warranty' }).evaluate(img => img.decode());
  await requireLogin(0);
  await submit(invalid);
  await submit(valid);
  const beforeReload = attempts.length;
  await page.reload();
  await requireLogin(beforeReload);
  await submit(valid);
  await page.locator('#sign-out').click();
  await requireLogin(beforeReload + 1);
  assert.deepEqual(errors, []);
  await context.close();
  console.log('Offline ' + (serverAuth ? 'server' : 'browser-only') + ' sign-in passed at ' + address);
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
