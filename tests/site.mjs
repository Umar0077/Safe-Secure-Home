/* global document, getComputedStyle, window */
import assert from 'node:assert/strict';
import { mkdir, access } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { items, plans } from '../src/catalog.mjs';
import { core, keys } from '../src/context.mjs';
import { articles } from '../src/articles.mjs';
import { guides } from '../src/guides.mjs';

const root = new URL('../', import.meta.url);
const origin = 'https://readyhomewarranty.test/';
const policies = ['dnc-policy', 'ccpa', 'opt-out', 'terms', 'privacy', 'partners'];
const route = slug => new URL(slug + '.html', origin).href;
const reading = new Map([...articles, ...guides].map(page => [page.slug, page]));
const slugs = [...Object.keys(core), ...reading.keys()];
assert.equal(new Set(slugs).size, Object.keys(core).length + articles.length + guides.length, 'Repeated route');
for (const slug of policies) assert.ok(Object.hasOwn(core, slug), 'Missing core page ' + slug);
assert.ok(slugs.length >= 50);
assert.ok(articles.length >= 20 && guides.length >= 15);
const captures = new Set([...Object.keys(core), 'air-conditioning', 'pool-spa', 'what-is-a-home-warranty', 'service-call-fees']);
const results = new URL('test-results/', root);
const axe = process.argv.includes('--axe');
const { AxeBuilder } = axe ? await import('@axe-core/playwright') : {};
await mkdir(results, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome' });
const errors = [];
const links = new Set();
const anchors = new Map();
const glassBySize = new Map();
const assets = new Set();
const titles = new Set();
const descriptions = new Set();

// Serve the build on one intercepted origin so Chrome can load the local fonts
// and axe can inspect the stylesheet. No server or external requests are used.
async function localFile(intercepted) {
  const url = intercepted.request().url();
  const path = new URL(url).pathname.slice(1);
  if (!url.startsWith(origin) || !/^(?:[a-z0-9-]+\.html|assets\/(?:[\w-]+\/)*[\w.-]+)$/.test(path)) {
    errors.push('Unexpected network request to ' + url);
    return intercepted.abort();
  }
  return intercepted.fulfill({ path: fileURLToPath(new URL(path, root)) });
}

async function inspect(page, slug, size) {
  await page.goto(route(slug));
  const label = slug + ' at ' + size;
  // Inspect the complete document, including content below the fold. Test the
  // selected responsive source now and check all alternate sources on disk.
  const details = await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all([...document.images].map(async img => {
      if (!img.hasAttribute('alt')) throw Error('Missing alt attribute on ' + img.src);
      img.loading = 'eager';
      await img.decode().catch(() => { throw Error('Broken image ' + img.src); });
    }));
    const all = selector => [...document.querySelectorAll(selector)];
    const content = selector => all(selector).map(node => node.content.trim());
    const hrefs = selector => all(selector).map(a => a.href);
    const { backdropFilter, backgroundColor, backgroundImage, borderRadius, borderColor, color } =
      getComputedStyle(document.querySelector('.header .nav-wrap'));
    return {
      glass: { backdropFilter, backgroundColor, backgroundImage, borderRadius, borderColor, color },
      overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      title: document.title,
      descriptions: content('meta[name="description"]'),
      socialTitle: content('meta[property="og:title"]'),
      socialDescription: content('meta[property="og:description"]'),
      socialImage: content('meta[property="og:image"]'),
      schema: all('script[type="application/ld+json"]').map(tag => JSON.parse(tag.textContent)['@type']),
      canonical: hrefs('link[rel="canonical"]'),
      robots: content('meta[name="robots"]'),
      ids: all('[id]').map(node => node.id),
      links: hrefs('a[href]'),
      oldBar: all('.policy-bar').length,
      policies: all('.footer .footer-policies a').map(a => ({
        href: a.href, target: a.target, current: a.getAttribute('aria-current'),
        visible: a.getClientRects().length > 0 && getComputedStyle(a).visibility !== 'hidden'
      })),
      fullQuote: hrefs('.footer a[data-full-quote]'),
      assets: [...document.images].flatMap(img => [
        img.src, ...img.srcset.split(',').filter(Boolean).map(src => src.trim().split(' ')[0])
      ]),
      breadcrumbs: hrefs('.crumbs a'),
      current: document.querySelector('.crumbs [aria-current="page"]')?.textContent,
      related: hrefs('.recommendations .read-card'),
      sections: all('.reading-body h2[id]').length,
      heading: document.querySelector('main h1')?.textContent
    };
  });
  const { overflow, glass } = details;
  assert.equal(details.oldBar, 0, 'Obsolete policy bar on ' + label);
  assert.ok(!details.links.some(href => /mediplanz\.com/i.test(href)), 'External policy link on ' + label);
  assert.deepEqual(details.policies.map(a => a.href).sort(), policies.map(route).sort(), 'Footer policies on ' + label);
  for (const { href, target, current, visible } of details.policies) {
    assert.ok(visible, `Hidden link to ${href} on ${label}`);
    assert.ok(!target || target === '_self', `Expected same-tab link to ${href} on ${label}`);
    assert.equal(current, href === route(slug) ? 'page' : null, `Current policy on ${label}`);
  }
  assert.deepEqual(details.fullQuote, [route('index') + '#quote-form'], 'Footer quote link on ' + label);
  if (policies.includes(slug)) {
    assert.equal(details.heading, core[slug][0], label);
    assert.ok(await page.locator('.policy-copy h2').count() >= 2, 'Missing policy details on ' + label);
    assert.equal(await page.locator('.policy-index a[aria-current="page"]').getAttribute('href'), slug + '.html', label);
  }
  assert.ok(overflow <= 1, `${label} overflows by ${overflow}px`);
  assert.equal(await page.locator('main h1:visible').count(), 1, label);
  assert.match(glass.backdropFilter, /blur\(/, `Missing glass effect on ${slug} at ${size}`);
  if (!glassBySize.has(size)) glassBySize.set(size, glass);
  assert.deepEqual(glass, glassBySize.get(size), `Different header styling on ${slug} at ${size}`);
  const entry = reading.get(slug);
  if (entry) {
    const parent = guides.includes(entry) ? 'guides' : 'resources';
    assert.equal(details.heading, entry.title, label);
    assert.equal(details.current, entry.title, label);
    assert.deepEqual(details.breadcrumbs, [route('index'), route(parent)], label);
    assert.deepEqual(details.related, entry.related.map(route), label);
    assert.equal(details.sections, entry.blocks.filter(block => block.type === 'heading').length, label);
  }
  if (size === 'desktop') {
    const nav = page.locator('.desktop-links');
    assert.ok(await nav.isVisible());
    if (core[slug]) {
      assert.equal(details.title, core[slug][1], label);
      assert.deepEqual(details.descriptions, [core[slug][2]], label);
      if (policies.includes(slug)) {
        assert.equal(await nav.locator('[aria-current="page"]').count(), 0, label);
      } else if (slug !== 'guides') {
        assert.equal(await nav.locator('[aria-current="page"]').getAttribute('href'), slug + '.html', label);
      }
    }
    assert.ok(details.title.trim() && !titles.has(details.title), 'Empty or duplicate title on ' + slug);
    assert.ok(details.title.includes('Ready Home Warranty'), 'Missing brand on ' + slug);
    assert.equal(await page.locator('meta[property="og:site_name"]').getAttribute('content'), 'Ready Home Warranty');
    titles.add(details.title);
    assert.equal(details.descriptions.length, 1, label);
    const [description] = details.descriptions;
    assert.ok(description && !descriptions.has(description), 'Empty or duplicate description on ' + slug);
    descriptions.add(description);
    for (const field of [details.socialTitle, details.socialDescription, details.socialImage]) {
      assert.equal(field.length, 1, label);
      assert.ok(field[0], 'Missing social metadata on ' + slug);
    }
    assert.ok(details.schema.includes(articles.includes(entry) ? 'Article' : 'WebPage'), 'Missing schema on ' + slug);
    if (details.canonical.length) {
      assert.equal(details.canonical.length, 1);
      assert.match(details.canonical[0], /^https:\/\//);
      if (entry) assert.ok(details.schema.includes('BreadcrumbList'), 'Missing breadcrumb schema on ' + slug);
    } else {
      assert.match(details.robots[0], /noindex/, label);
    }
    assert.equal(new Set(details.ids).size, details.ids.length, 'Duplicate element ID on ' + slug);
    anchors.set(route(slug), new Set(details.ids));
    for (const href of details.links) links.add(href);
    for (const path of details.assets) {
      const resolved = new URL(path, origin);
      assert.ok(resolved.href.startsWith(origin), 'Image outside the static bundle on ' + slug);
      assets.add(new URL(resolved.pathname.slice(1), root).href);
    }
  }
  if (axe) {
    const { violations } = await new AxeBuilder({ page }).setLegacyMode(true)
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
    for (const issue of violations) errors.push([size, slug, issue.id, issue.nodes.map(n => n.target)]);
  }
  if (captures.has(slug)) {
    const path = fileURLToPath(new URL(`${size}-${slug}.png`, results));
    await page.screenshot({ path, fullPage: true, animations: 'disabled' });
  }
}

async function quote(page) {
  await page.goto(route('index'));
  await page.keyboard.press('Tab');
  assert.equal(await page.locator('.skip:focus').count(), 1);
  await page.keyboard.press('Enter');
  await page.waitForURL(route('index') + '#main');
  assert.equal(await page.locator('.hero :is(.playback, [data-prev], [data-next], [data-rotate])').count(), 0);
  assert.equal(await page.locator('#quote-form').count(), 1);
  const hero = page.locator('#hero-quote.hero-form');
  const modal = page.locator('.quote-dialog');
  assert.match(await hero.innerText(), /demo|sample/i);
  assert.ok(await page.locator('.story.active').isVisible());
  await hero.locator('#hq-zip').fill('123');
  await hero.locator('[type="submit"]').click();
  await hero.locator('.rq-error').filter({ hasText: /\S/ }).waitFor();
  assert.ok(await modal.isHidden());
  await hero.locator('#hq-zip').fill('02108');
  await hero.locator('#hq-state').selectOption({ label: 'Massachusetts' });
  await hero.locator('#hq-zip').press('Enter');
  await hero.locator('#hq-type').waitFor();
  assert.ok(await modal.isHidden());
  assert.equal(await page.locator('#quote-form #rq-zip').inputValue(), '');
  await page.locator('.header [data-quote]').click();
  await modal.locator('#quote-zip').fill('02108');
  await modal.locator('.next').click();
  await modal.locator('#property').selectOption({ label: 'Condo' });
  await modal.locator('.option').nth(1).click();
  await modal.locator('#quote .next').click();
  await modal.locator('.summary').waitFor();
  assert.deepEqual(await modal.locator('.summary dd').allTextContents(), ['02108', 'Condo', plans[1].name]);
  assert.match(await modal.locator('#quote .intro').textContent(), /nothing was sent/i);
  await modal.locator('#quote .back').click();
  assert.equal(await modal.locator('#property').inputValue(), 'Condo');
  await page.keyboard.press('Escape');
  await modal.waitFor({ state: 'hidden' });
  assert.ok(await hero.locator('#hq-type').isVisible());
}

async function coverage(page, mobile) {
  if (mobile) {
    await page.locator('.menu-toggle').press('Enter');
    await page.locator('#mobile-menu nav').waitFor();
    await page.keyboard.press('Escape');
    await page.locator('#mobile-menu').waitFor({ state: 'hidden' });
    await page.locator('.menu-toggle').click();
    await page.locator('#mobile-menu nav a[href="coverage-plans.html"]').click();
  } else {
    await page.locator('.disclose').press('Enter');
    await page.keyboard.press('Tab');
    assert.equal(await page.locator('#plan-menu a:focus').count(), 1);
    await page.keyboard.press('Escape');
    assert.equal(await page.locator('.disclose:focus[aria-expanded="false"]').count(), 1);
    await page.locator('.disclose').press('Enter');
    await page.locator('#plan-menu a[href$="#compare"]').click();
  }
  await page.waitForURL(route('coverage-plans') + (mobile ? '' : '#compare'));
  const period = page.locator('[data-period][aria-pressed="true"]');
  assert.equal(await period.getAttribute('data-period'), 'monthly');
  for (const view of ['annual', 'monthly']) {
    await page.locator(`[data-period="${view}"]`).press('Enter');
    assert.equal(await period.getAttribute('data-period'), view);
    const amounts = page.locator('.amount [data-rate]:visible');
    assert.equal(await amounts.count(), plans.length);
    assert.equal(await page.locator(`.amount [data-rate="${view}"]:visible`).count(), plans.length);
    for (const amount of await amounts.allTextContents()) assert.match(amount, /unavailable/i);
  }
  const features = page.locator('.feature-list').last();
  await features.locator('summary').press('Enter');
  assert.equal(await features.locator('li:visible').count(), items.length);
  await features.locator('summary').press('Enter');
  assert.equal(await features.locator('li:visible').count(), 0);
  const rows = page.locator('table.comparison tbody tr');
  assert.equal(await rows.count(), items.length);
  for (const [index, item] of items.entries()) {
    assert.deepEqual(await rows.nth(index).locator('td .sr').allTextContents(),
      plans.map((_, i) => i >= item.level ? 'Included' : 'Excluded'), item.name);
  }
  const planButton = page.locator('.plan-highlight').last();
  await planButton.click();
  assert.equal(await page.locator('td.highlight').count(),items.length);
  await planButton.click();
  assert.equal(await page.locator('td.highlight').count(),0);
  await rows.first().locator('button').click();
  assert.equal(await page.locator('#item-name').textContent(), items[0].name);
  assert.equal(await page.locator('.item-dialog [data-guide]').getAttribute('href'), keys[0] + '.html');
  await page.locator('.item-image img').evaluate(img => img.decode());
  await page.locator('.item-dialog [data-close]').click();
  await page.locator('[data-group="1"]').click();
  await page.locator('.item-group:visible [data-item]').first().click();
  assert.equal(await page.locator('#item-name').textContent(), items.find(i => i.level === 1).name);
  assert.equal(await page.locator('.item-dialog [data-guide]').getAttribute('href'), keys[items.findIndex(i => i.level === 1)] + '.html');
  await page.keyboard.press('Escape');
  await page.locator('.plan-card [data-quote="Premier"]').click();
  const modal = page.locator('.quote-dialog');
  await modal.locator('#quote-zip').fill('00000');
  await modal.locator('.next').click();
  assert.match(await modal.locator('#quote-error').textContent(), /five-digit/);
  await modal.locator('#quote-zip').fill('10001');
  await modal.locator('.next').click();
  assert.equal(await modal.locator('.option input:checked').inputValue(), 'Premier');
  await modal.locator('.next').click();
  await modal.locator('.finish').click();
  await page.locator('[data-plan="premier"][aria-pressed="true"]').waitFor();
}

async function support(page) {
  await page.goto(route('faqs'));
  const answers = page.locator('.answer:visible');
  const total = await answers.count();
  await page.locator('main input[type="search"]').fill('insurance');
  await answers.filter({ hasNotText: /insurance/i }).first().waitFor({ state: 'hidden' });
  await answers.filter({ hasText: /insurance/i }).first().waitFor();
  assert.ok(await answers.count() < total);
  await answers.first().locator('summary').press('Enter');
  await answers.first().locator('p').waitFor();
  await page.locator('main input[type="search"]').fill('no-such-answer');
  assert.equal(await answers.count(), 0);
  await page.locator('.no-results button').press('Enter');
  assert.equal(await answers.count(), total);
  await page.locator('[data-topic-filter="Costs"]').press('Space');
  assert.ok(await answers.count() > 0);
  assert.equal(await page.locator('.answer:visible:not([data-topic="Costs"])').count(), 0);

  await page.goto(route('contact'));
  const submit = page.locator('#contact-form button:is([type="submit"], :not([type]))');
  await submit.click();
  assert.ok(await page.locator('#contact-form:invalid').count());
  assert.ok(await page.locator('#preview').isHidden());
  await page.locator('#name').fill('Demo Visitor');
  await page.locator('#email').fill('demo@example.com');
  await page.locator('#topic').selectOption({ index: 1 });
  await page.locator('#message').fill('Which sample plan includes a dishwasher?');
  await submit.click();
  await page.locator('#preview').waitFor();
  assert.equal(page.url(), route('contact'));
  assert.match(await page.locator('#preview').innerText(), /dishwasher/);
  await page.locator('[data-edit]').click();
  assert.equal(await page.locator('#email').inputValue(), 'demo@example.com');
  await submit.click();
  await page.locator('[data-reset]').click();
  assert.equal(await page.locator('#email').inputValue(), '');
}

async function library(page, slug, mobile) {
  const isGuide = slug === 'guides';
  const list = isGuide ? guides : articles;
  const entry = list.find(item => item.slug === (isGuide ? 'pool-spa' : 'service-call-fees'));
  if (mobile) {
    await page.locator('.menu-toggle').click();
    await page.locator(`#mobile-menu nav a[href="${slug}.html"]`).click();
  } else {
    if (isGuide) await page.locator('.disclose').press('Enter');
    await page.locator(`.desktop-links a[href="${slug}.html"]`).press('Enter');
  }
  await page.waitForURL(route(slug));
  const input = page.locator('.library-top input');
  const results = page.locator('#library .read-card:visible');
  const urls = () => results.evaluateAll(cards => cards.map(a => a.href).sort());
  assert.deepEqual(await urls(), list.map(item => route(item.slug)).sort());
  await page.locator(`[data-topic-choice="${entry.category}"]`).press('Enter');
  assert.deepEqual(await urls(), list.filter(item => item.category === entry.category).map(item => route(item.slug)).sort());
  await input.fill('no-such-resource');
  await page.locator('#library .no-results').waitFor();
  assert.equal(await results.count(), 0);
  await page.locator('#library .no-results button').click();
  assert.equal(await input.inputValue(), '');
  assert.equal(await results.count(), list.length);
  await input.fill(isGuide ? 'SPA pool' : 'fees SERVICE call');
  const match = page.locator(`#library a.read-card[href="${entry.slug}.html"]`);
  assert.ok(await match.isVisible());
  assert.ok(await results.count() < list.length);
  assert.equal(await page.locator('#library [role="status"]').textContent(),
    `${await results.count()} ${isGuide ? 'guide' : 'article'}${(await results.count()) === 1 ? '' : 's'}`);
  await match.press('Enter');
  await page.waitForURL(route(entry.slug));
  const body = page.locator('.reading-body');
  if (isGuide) {
    const question = body.locator('details').first();
    await question.locator('summary').press('Enter');
    await question.locator('p').waitFor();
  }
  const toc = page.locator('.read-layout nav a').first();
  const hash = await toc.getAttribute('href');
  await toc.press('Enter');
  await page.waitForURL(route(entry.slug) + hash);
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await page.waitForFunction(() => document.querySelector('.reading-progress').style.transform === 'scaleX(1)');
  if (!mobile) {
    // Exercise the print control without opening a native print dialog.
    await page.evaluate(() => { window.print = () => { document.body.dataset.printed = 'yes'; }; });
    await page.locator('[data-print]').press('Enter');
    assert.equal(await page.locator('body').getAttribute('data-printed'), 'yes');
    await page.emulateMedia({ media: 'print' });
    assert.ok(await body.isVisible());
    assert.equal(await page.locator('.header:visible,.footer:visible,[data-print]:visible').count(), 0);
    await page.emulateMedia({ media: 'screen' });
  }
  await page.locator('.recommendations .read-card').first().click();
  await page.waitForURL(route(entry.related[0]));
  await page.locator('.crumbs a').last().click();
  await page.waitForURL(route(slug));
}

try {
  for (const [size, width, height] of [['desktop', 1440, 900], ['tablet', 820, 1180], ['mobile', 390, 844]]) {
    const context = await browser.newContext({ viewport: { width, height }, reducedMotion: 'reduce', serviceWorkers: 'block' });
    await context.route(/^https?:/, localFile);
    const page = await context.newPage();
    page.setDefaultTimeout(8000);
    page.on('pageerror', e => errors.push([size, page.url(), e.message]));
    page.on('console', message => {
      if (message.type() === 'error') errors.push([size, page.url(), message.text()]);
    });
    for (const slug of slugs) await inspect(page, slug, size);
    if (size !== 'tablet') {
      await quote(page);
      await coverage(page, size === 'mobile');
      await support(page);
      await library(page, 'guides', size === 'mobile');
      await library(page, 'resources', size === 'mobile');
    }
    await context.close();
    console.log(`${size} inspected ${slugs.length} pages${axe ? ' with axe' : ''}`);
  }
  await Promise.all([...assets].map(href => access(new URL(href))));
  const linked = new Set();
  for (const href of links) {
    assert.ok(href.startsWith(origin), 'Unexpected external link ' + href);
    const [url, id] = href.split('#');
    assert.ok(anchors.has(url), 'Unknown route ' + href);
    if (id !== undefined) assert.ok(anchors.get(url).has(decodeURIComponent(id)), 'Missing anchor ' + href);
    linked.add(url);
  }
  for (const slug of slugs) assert.ok(linked.has(route(slug)), 'No link to ' + slug);
  assert.equal(errors.length, 0, JSON.stringify(errors.slice(0, 20), null, 2));
  console.log('All internal links, route checks and demo journeys passed.');
} finally {
  await browser.close();
}
