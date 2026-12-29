/* global document, matchMedia */
import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const home = new URL('../index.html', import.meta.url).href;
const browser = await chromium.launch({ channel: 'chrome' });
const count = 6;
const delay = 3000;
const tolerance = 200;

async function check(viewport, reducedMotion) {
  const page = await browser.newPage({ viewport, reducedMotion });
  page.setDefaultTimeout(5000);
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  const tick = ms => page.clock.runFor(ms);
  const zip = page.locator('#hq-zip');
  const images = page.locator('.hero-photos img');
  const stories = page.locator('.hero .story');
  const label = `${viewport.width}px, ${reducedMotion}`;

  // Freeze time before startup so checks straddle each deadline without real-time sleeps.
  const start = Date.now();
  await page.clock.install({ time: start });
  await page.clock.pauseAt(start + 60000);
  await page.goto(home);
  await page.evaluate(async () => { await document.fonts.ready; });
  assert.equal(await images.count(), count, label);
  assert.equal(await stories.count(), count, label);
  assert.equal(Number(await page.locator('.hero').getAttribute('data-delay')), delay);
  assert.equal(await page.locator('.hero :is(.playback, [data-prev], [data-next], [data-rotate])').count(), 0, label);
  assert.equal(await page.locator('.hero button:not(.hero-form button)').count(), 0, label);
  assert.doesNotMatch(await page.locator('.hero').textContent(), /\b0?[1-6]\s*\/\s*0?6\b/, label);
  const hero = await page.locator('.hero').boundingBox();
  const nav = await page.locator('.header').boundingBox();
  assert.ok(nav.y + nav.height > hero.y, 'The header should overlap the hero');

  // Layout coordinates exclude the initial CSS entrance transform and page scroll.
  const position = () => zip.evaluate(input => {
    let x = 0, y = 0;
    for (let node = input; node; node = node.offsetParent) {
      x += node.offsetLeft;
      y += node.offsetTop;
    }
    return [x, y, input.offsetWidth, input.offsetHeight];
  });
  const initial = await position();
  const photos = new Set();
  async function changeMotion(preference) {
    // Wait for the native media event before advancing the simulated timers.
    const watcher = await page.evaluateHandle(() => ({
      changed: new Promise(resolve => matchMedia('(prefers-reduced-motion: reduce)')
        .addEventListener('change', event => resolve(event.matches), { once: true }))
    }));
    await page.emulateMedia({ reducedMotion: preference });
    assert.equal(await watcher.evaluate(state => state.changed), preference === 'reduce');
    await watcher.dispose();
  }
  async function current(index) {
    const active = nodes => nodes.flatMap((node, i) => node.classList.contains('active') ? [i] : []);
    assert.deepEqual(await images.evaluateAll(active), [index], 'Active photo at ' + label);
    assert.deepEqual(await stories.evaluateAll(active), [index], 'Active story at ' + label);
    assert.equal(await page.locator('.story.active').getAttribute('aria-hidden'), 'false');
    assert.equal(await page.locator('.story[aria-hidden="true"]').count(), count - 1, label);
    assert.deepEqual(await position(), initial, `ZIP field shifted on slide ${index + 1} at ${label}`);
    const image = page.locator('.hero-photos img.active');
    photos.add(await image.evaluate(async img => {
      await img.decode();
      return img.currentSrc;
    }));
  }
  await current(0);
  if (reducedMotion === 'reduce') {
    await tick(2 * delay + tolerance);
    await current(0);
    await changeMotion('no-preference');
    await tick(delay + tolerance);
    await current(1);
  } else {
    for (let i = 0; i < count; i++) {
      await tick(delay - (i === 0 ? tolerance : 2 * tolerance));
      await current(i);
      await tick(2 * tolerance);
      await current((i + 1) % count);
    }
    assert.equal(photos.size, count, 'Each slide should have a distinct photograph');
    await zip.fill('02108');
    await tick(2 * delay + tolerance);
    await current(0);
    assert.equal(await zip.inputValue(), '02108');
    await page.locator('.header .brand').focus();
    await tick(delay - tolerance);
    await current(0);
    await tick(2 * tolerance);
    await current(1);
    assert.equal(await zip.inputValue(), '02108');
  }
  await changeMotion('reduce');
  await tick(2 * delay + tolerance);
  await current(1);
  assert.equal(await zip.inputValue(), reducedMotion === 'reduce' ? '' : '02108');
  assert.deepEqual(errors, []);
  await page.close();
  console.log('Carousel passed at ' + label);
}

try {
  await check({ width: 1440, height: 900 }, 'no-preference');
  await check({ width: 1440, height: 900 }, 'reduce');
  await check({ width: 390, height: 844 }, 'no-preference');
  await check({ width: 390, height: 844 }, 'reduce');
} finally {
  await browser.close();
}
