/* global document */
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { AxeBuilder } from '@axe-core/playwright';
import { origin, serveBuild } from './admin-fixture.mjs';

const browser = await chromium.launch({ channel: 'chrome' });
const errors = [];
try {
  for (const width of [1440, 390, 320]) {
    const page = await browser.newPage({ viewport: { width, height: width > 400 ? 900 : 740 }, reducedMotion: 'reduce' });
    page.setDefaultTimeout(10000);
    await serveBuild(page, errors);
    page.on('pageerror', e => errors.push(e.message));
    let editorLoads = 0;
    page.on('request', req => { if (req.url().endsWith('/admin/studio.js')) editorLoads++; });
    await page.goto(origin + (width === 1440 ? 'studio/#pages' : 'admin/#pages'));
    const login = page.locator('#admin-login');
    await login.waitFor();
    assert.equal(page.url(), origin + 'admin/#pages');
    assert.equal(await page.locator('#work').count(), 0);
    assert.equal(await page.locator('.hero-photos img').count(), 6);
    assert.equal(await page.locator('.hero .story').count(), 6);
    assert.deepEqual(await login.locator('dd').allTextContents(), ['admin@readyhomewarranty.test', 'HomeDemo!26']);
    await page.evaluate(async () => { await document.fonts.ready; });
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth));
    const { violations } = await new AxeBuilder({ page }).setLegacyMode(true)
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
    for (const problem of violations) errors.push([width, problem.id, problem.nodes.map(n => [n.target, n.failureSummary])]);

    const email = login.locator('#admin-email');
    const password = login.locator('#admin-password');
    const submit = login.locator('[type=submit]');
    await submit.click();
    assert.equal(await email.getAttribute('aria-invalid'), 'true');
    await email.fill('admin@readyhomewarranty.test');
    await password.fill('incorrect');
    await submit.click();
    assert.equal(await password.getAttribute('aria-invalid'), 'true');
    assert.equal(await password.inputValue(), '');
    assert.equal(editorLoads, 0);
    await login.locator('#fill-demo').click();
    assert.equal(await login.locator('[role=alert]').textContent(), '');
    assert.equal(await email.inputValue(), 'admin@readyhomewarranty.test');
    assert.equal(await password.inputValue(), 'HomeDemo!26');
    await login.getByRole('button', { name: 'Show password' }).click();
    assert.equal(await password.getAttribute('type'), 'text');
    await login.getByRole('button', { name: 'Hide password' }).click();
    assert.equal(await password.getAttribute('type'), 'password');
    await submit.click();
    const heading = page.locator('#work h1');
    await heading.waitFor();
    assert.equal(await heading.textContent(), 'Website Pages');
    assert.equal(editorLoads, 1);
    assert.doesNotMatch(await page.evaluate(() => JSON.stringify([sessionStorage, localStorage])), /HomeDemo!26/);
    await page.reload();
    await heading.waitFor();
    if (width < 500) await page.locator('#fold').click();
    await page.locator('#sign-out').click();
    await login.waitFor();
    assert.equal(page.url(), origin + 'admin/');
    await page.reload();
    await login.waitFor();
    assert.equal(await page.locator('#work').count(), 0);
    assert.equal(await password.inputValue(), '');
    await page.close();
    console.log('Admin login, validation, refresh and sign-out passed at ' + width + 'px.');
  }

  const page = await browser.newPage({ reducedMotion: 'no-preference' });
  await serveBuild(page, errors);
  const start = Date.now();
  await page.clock.install({ time: start });
  await page.clock.pauseAt(start + 60000);
  await page.goto(origin + 'admin/');
  await page.clock.runFor(2999);
  assert.equal(await page.locator('.hero-home.active').count(), 1);
  await page.clock.runFor(2);
  assert.equal(await page.locator('.hero-kitchen.active').count(), 1);
  assert.match(await page.locator('.story.active').textContent(), /Appliance coverage/);
  await page.locator('#admin-email').focus();
  await page.clock.runFor(6000);
  assert.equal(await page.locator('.hero-kitchen.active').count(), 1);
  await page.locator('.login-back').focus();
  await page.clock.runFor(3001);
  assert.equal(await page.locator('.hero-living.active').count(), 1);
  assert.deepEqual(errors, []);
  console.log('Admin login accessibility scans, three-second rotation and pause during input passed.');
} finally {
  await browser.close();
}
