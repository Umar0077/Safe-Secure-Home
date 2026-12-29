/* global document */
import { chromium } from 'playwright';
import { AxeBuilder } from '@axe-core/playwright';
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';

await mkdir('test-results', { recursive: true });
const origin = 'http://localhost:3000/';
const browser = await chromium.launch({ channel: 'chrome' });
const errors = [];

// Only fulfill local page and asset reads. Record any attempt to transmit form data.
async function serve(requestRoute) {
  const req = requestRoute.request();
  const url = new URL(req.url());
  const path = url.pathname.slice(1);
  if (!req.url().startsWith(origin) || req.method() !== 'GET' || req.postData() || url.search ||
      !/^(?:[a-z0-9-]+\.html|assets\/(?:[\w-]+\/)*[\w.-]+)$/.test(path) ||
      (['fetch', 'xhr', 'ping', 'eventsource'].includes(req.resourceType()) && path !== 'assets/site.css')) {
    errors.push('Unexpected request ' + req.method() + ' ' + req.url());
    return requestRoute.abort();
  }
  return requestRoute.fulfill({ path });
}

async function formState(form) {
  return form.evaluate(node => ({
    active: [...node.querySelectorAll('.rq-step')].map(step => !step.hidden),
    fields: [...node.querySelectorAll('input, select')].map(field => [field.value, field.checked]),
    feedback: node.querySelector('.rq-error').textContent,
    summary: node.querySelector('.rq-review').textContent
  }));
}

async function exercise(page, width, form, other, prefix) {
  const hero = prefix === 'hq';
  const name = hero ? 'hero' : 'lower';
  const $ = selector => form.locator(selector);
  const field = id => $('#' + prefix + '-' + id);
  const next = () => $('[type=submit]').click();
  const sibling = await formState(other);
  const start = page.url();
  const untouched = async () => {
    assert.deepEqual(await formState(other), sibling, name + ' changed the other form');
    assert.ok(await page.locator('.quote-dialog').isHidden());
    assert.equal(page.url(), start);
  };
  const shot = async stage => {
    if (width === 320 && stage !== 'review') return;
    await page.screenshot({
      path: 'test-results/quote-' + (hero ? 'hero-' : '') + stage + '-' + width + '.png',
      animations: 'disabled'
    });
  };
  const step = async number => {
    const active = await $('.rq-track li').evaluateAll(nodes =>
      nodes.flatMap((li, i) => li.getAttribute('aria-current') === 'step' ? [i + 1] : []));
    assert.deepEqual(active, [number], name + ' step ' + number);
    assert.equal(await $('.rq-step:visible').count(), 1);
    assert.ok(await $('.rq-step').nth(number - 1).isVisible());
    assert.ok(await page.evaluate(() => document.documentElement.clientWidth >= document.documentElement.scrollWidth - 1),
      name + ' overflows at step ' + number);
    await untouched();
    if ([1, 3, 5].includes(number)) await shot('step-' + number);
  };
  const invalid = async input => {
    await next();
    assert.equal(await input.getAttribute('aria-invalid'), 'true');
    assert.ok(await input.evaluate(node => node === document.activeElement));
    const error = $('.rq-error');
    assert.ok(await error.isVisible());
    assert.match(await error.textContent(), /\S/);
    assert.ok((await input.getAttribute('aria-describedby')).split(/\s+/).includes(await error.getAttribute('id')));
    await untouched();
  };
  const check = async () => {
    if (width !== 390) return;
    const { violations } = await new AxeBuilder({ page }).setLegacyMode(true)
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
    for (const v of violations) errors.push([name, v.id, v.nodes.slice(0, 3).map(n => n.target)]);
  };

  assert.equal(await $('.rq-step').count(), 5);
  assert.equal(await $('.rq-track li').count(), 5);
  await form.evaluate(node => node.scrollIntoView({ block: 'start' }));
  await step(1);
  await field('zip').fill('00000');
  await invalid(field('zip'));
  await field('zip').fill('02108');
  await invalid(field('state'));
  await field('state').selectOption({ label: 'Massachusetts' });
  await next();
  await step(2);
  await field('type').selectOption('Condo');
  await field('role').selectOption({ index: 1 });
  await next();
  await step(3);
  await invalid($('.rq-picks input').first());
  await $('.rq-picks input').first().check();
  await check();
  await next();
  await step(4);
  await invalid($('.rq-plans input').first());
  await $('.rq-plans input').nth(1).check();
  await next();
  await step(5);
  await $('[data-return]').click();
  assert.ok(await $('.rq-plans input').nth(1).isChecked());
  await next();
  await $('[data-sample]').click();
  assert.equal(await field('zip').inputValue(), '02108');
  assert.equal(await field('email').inputValue(), 'alex@example.com');
  await untouched();
  await field('phone').fill('123');
  await invalid(field('phone'));
  await field('phone').fill('(202) 555-0143');
  await field('email').fill('bad');
  await invalid(field('email'));
  const email = name + '@example.com';
  await field('email').fill(email);
  await next();
  const review = $('.rq-review');
  await review.waitFor();
  await shot('review');
  assert.equal(await $('.rq-step:visible').count(), 0);
  const text = await review.innerText();
  assert.match(text, /nothing was sent|no information is submitted/i);
  for (const expected of ['02108', 'Massachusetts', 'Complete', email]) assert.ok(text.includes(expected), expected);
  assert.equal(await review.locator('a').evaluate(a => a.href), origin + 'coverage-plans.html#compare-complete');
  await untouched();
  await check();
  await $('[data-correct]').click();
  assert.equal(await field('zip').inputValue(), '02108');
  assert.equal(await field('email').inputValue(), email);
  await field('zip').fill('02109');
  for (let i = 0; i < 5; i++) await next();
  await review.waitFor();
  assert.match(await review.innerText(), /02109/);
  await $('[data-clear]').click();
  for (const id of ['zip', 'state', 'email', 'phone']) assert.equal(await field(id).inputValue(), '');
  assert.equal(await $('input:checked').count(), 0);
  assert.ok((await $('.rq-review dd').allTextContents()).every(text => text === ''));
  assert.ok(await $('.rq-step').first().isVisible());
  await untouched();
}

try {
  for (const width of [1440, 390, 320]) {
    const context = await browser.newContext({
      viewport: { width, height: width === 1440 ? 970 : 844 },
      reducedMotion: 'reduce', hasTouch: width <= 390, serviceWorkers: 'block'
    });
    await context.route('**/*', serve);
    const page = await context.newPage();
    page.setDefaultTimeout(9000);
    page.on('pageerror', e => errors.push(e.message));
    page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()); });
    await page.goto(origin + 'about.html');
    await page.locator('.footer .footer-policies a[href="privacy.html"]').click();
    await page.waitForURL(origin + 'privacy.html');
    assert.equal(await page.locator('.footer-policies a[aria-current="page"]').getAttribute('href'), 'privacy.html');
    await page.locator('.footer [data-full-quote]').click();
    await page.waitForURL(origin + 'index.html#quote-form');
    await page.evaluate(async () => { await document.fonts.ready; });

    const hero = page.locator('#hero-quote');
    const lower = page.locator('#quote-form');
    const modal = page.locator('.quote-dialog');
    // Leave distinct partial entries in the other form through editing and resetting.
    await hero.locator('#hq-zip').fill('30301');
    await exercise(page, width, lower, hero, 'rq');
    await lower.locator('#rq-zip').fill('60601');
    await exercise(page, width, hero, lower, 'hq');

    await hero.locator('#hq-zip').fill('30301');
    await page.locator('.header [data-quote]').click();
    await modal.locator('#quote-zip').fill('10001');
    await modal.locator('.next').click();
    await modal.locator('#property').selectOption('Condo');
    await modal.locator('.option').last().click();
    await modal.locator('.full-link').click();
    await modal.waitFor({ state: 'hidden' });
    assert.equal(await lower.locator('#rq-zip').inputValue(), '10001');
    assert.equal(await lower.locator('#rq-type').inputValue(), 'Condo');
    assert.equal(await lower.locator('.rq-plans input:checked').inputValue(), 'premier');
    assert.equal(await hero.locator('#hq-zip').inputValue(), '30301');
    assert.deepEqual(await page.evaluate(() => [localStorage.length, sessionStorage.length, document.cookie]), [0, 0, '']);
    assert.equal(context.pages().length, 1);
    await context.close();
    console.log('Both inline quote demos and the quick modal passed at ' + width);
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
