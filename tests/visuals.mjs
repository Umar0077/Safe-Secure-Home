/* global document */
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { unzipSync, strFromU8 } from 'fflate';
import { chromium } from 'playwright';

const root = new URL('../', import.meta.url);
const origin = 'http://localhost:3000';
const browser = await chromium.launch({channel:'chrome'});
const errors = [];
try {
  const page = await browser.newPage({viewport:{width:1440,height:960}, acceptDownloads:true});
  page.setDefaultTimeout(10000);
  page.on('pageerror', err => errors.push(err.message));
  await page.route('**/*', async route => {
    const url = new URL(route.request().url());
    const file = url.pathname.slice(1);
    if (url.origin !== origin || !/^(?:studio|assets)(?:\/[\w-]+)*\/[\w.-]+$/.test(file)) {
      errors.push('Unexpected request to ' + url);
      return route.abort();
    }
    return route.fulfill({path:fileURLToPath(new URL(file, root))});
  });
  await page.goto(origin + '/studio/index.html#media');
  const button = name => page.getByRole('button',{name, exact:true});
  const stored = () => page.evaluate(() => JSON.parse(localStorage.getItem('safe-secure-home.studio.v1')));
  const dialog = page.locator('.v-editor[open]');
  const file = dialog.locator('input[type=file]');
  const alt = dialog.getByLabel('Alt text');
  async function saveImage() {
    await button('Save image').click();
    await dialog.waitFor({state:'hidden'});
  }
  const card = filename => page.locator('.v-asset').filter({has:page.getByText(filename,{exact:true})});

  // Exercise actual raster decoding and size reduction without external files.
  const png = await page.evaluate(() => {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 1600;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#007d73';
    ctx.fillRect(0,0,1600,1600);
    ctx.clearRect(400,400,800,800);
    return canvas.toDataURL().split(',')[1];
  });
  await button('Upload image').click();
  await file.setInputFiles({name:'wrong.png',mimeType:'image/png',buffer:Buffer.from('invalid')});
  await dialog.getByRole('alert').filter({hasText:/could not be decoded/}).waitFor();
  await file.setInputFiles({name:'mark.png',mimeType:'image/png',buffer:Buffer.from(png,'base64')});
  await dialog.getByText(/1440 × 1440/).waitFor();
  await alt.fill('   ');
  await button('Save image').click();
  assert.equal(await alt.evaluate(el => el.validity.valid), false);
  assert.equal(await stored(), null);
  await alt.fill('Teal test mark');
  await dialog.getByLabel('Category').fill('Brand');
  await saveImage();
  const first = await stored();
  const uploaded = first.media.find(m => m.alt === 'Teal test mark');
  assert.match(uploaded.id, /^upload-[a-f0-9-]{36}$/);
  assert.match(uploaded.data, /^data:image\/webp;base64,/);
  assert.equal(uploaded.bytes, Buffer.from(uploaded.data.split(',')[1],'base64').length);
  assert.deepEqual([uploaded.width,uploaded.height],[1440,1440]);
  const filename = uploaded.id + '.webp';
  await page.locator('.v-filters [data-category]').selectOption('Brand');
  await page.locator('.v-filters [data-filter]').selectOption('unused');
  assert.equal(await page.locator('.v-asset').count(),1);
  await card(filename).getByRole('button').click();
  await alt.fill('Square teal mark with transparent center');
  await saveImage();
  const edited = (await stored()).media.find(m => m.id === uploaded.id);
  assert.equal(edited.alt, 'Square teal mark with transparent center');
  assert.ok(edited.data === uploaded.data, 'Editing alt text changed image bytes');

  // A replacement keeps its route and variant metadata, but old variants
  // must no longer take precedence in the preview or public export.
  const original = first.media.find(m => m.id === 'home');
  await card('home.webp').getByRole('button').click();
  await file.setInputFiles(fileURLToPath(new URL('assets/images/fridge.webp',root)));
  await dialog.getByText(/Original .*WebP 900 × 600/).waitFor();
  await alt.fill('Stainless steel refrigerator in an oak kitchen');
  await saveImage();
  const saved = await stored();
  const replacement = saved.media.find(m => m.id === 'home');
  for (const key of ['src','hero','heroSmall','heroSize','small','smallWidth'])
    assert.deepEqual(replacement[key],original[key],key);
  assert.equal(replacement.width,900);
  assert.match(replacement.data,/^data:image\/webp;base64,/);
  await page.reload();
  assert.equal(await card('home.webp').locator('img').getAttribute('alt'), replacement.alt);

  await page.locator('#rail [data-go=design]').click();
  const frame = page.frameLocator('.v-preview iframe');
  await frame.locator('.benefits').waitFor();
  assert.ok((await frame.locator('.hero-home').getAttribute('src')) === replacement.data);
  assert.equal(await frame.locator('.hero-home').getAttribute('srcset'),null);
  await button('Mobile').click();
  assert.equal(await frame.locator('html').evaluate(el => el.clientWidth),390);
  await button('Desktop').click();
  assert.equal(await frame.locator('html').evaluate(el => el.clientWidth),1280);
  const setting = name => page.locator('.v-layout [name="'+name+'"]');
  await setting('seconds').fill('1');
  await button('Save design').click();
  assert.equal((await stored()).design.seconds,saved.design.seconds);
  await button('Discard edits').click();
  assert.equal(await setting('seconds').inputValue(),String(saved.design.seconds));

  const colors = {ink:'#162634',mint:'#cefaef',teal:'#006a62'};
  for (const [key,value] of Object.entries({...colors,seconds:'7',radius:'12',buttonRadius:'19'}))
    await setting(key).fill(value);
  for (const [key,value] of Object.entries({font:'Georgia',motion:'quiet',logo:uploaded.id,favicon:uploaded.id}))
    await setting(key).selectOption(value);
  assert.ok(await setting('section-0').isDisabled());
  await setting('section-1').uncheck();
  const footer = 'Local design preview & export check';
  await setting('footer').fill(footer);
  await frame.getByText(footer,{exact:true}).waitFor({state:'attached'});
  assert.equal(await frame.locator('.benefits').count(),0);
  assert.equal(await frame.locator('.hero').getAttribute('data-delay'),'7000');
  assert.equal(await frame.locator('body').getAttribute('data-motion'),'quiet');
  assert.ok((await frame.locator('header img.mark').getAttribute('src')) === uploaded.data);
  assert.equal(await frame.locator('script').count(),0);
  assert.deepEqual((await stored()).design,saved.design,'Preview leaked into saved settings');
  await button('Save design').click();
  await page.reload();
  await frame.getByText(footer,{exact:true}).waitFor({state:'attached'});
  const updated = await stored();
  assert.deepEqual(updated.design,{...saved.design,...colors,seconds:7,radius:12,buttonRadius:19,
    font:'Georgia',motion:'quiet',logo:uploaded.id,favicon:uploaded.id});
  assert.equal(updated.pages.find(p => p.id === 'index').sections.find(s => s.key === 1).visible,false);
  assert.equal(await setting('footer').inputValue(),footer);
  await page.locator('#rail [data-go=media]').click();
  await page.locator('.v-filters [data-filter]').selectOption('used');
  assert.equal(await card(filename).count(),1);

  await page.locator('header [data-go=publishing]').click();
  const download = page.waitForEvent('download',{timeout:30000});
  await button('Export static ZIP').click();
  const zip = await download;
  assert.equal(zip.suggestedFilename(),'Safe-Secure-Home-public.zip');
  const files = unzipSync(await readFile(await zip.path()));
  const html = strFromU8(files['index.html']);
  for (const m of [uploaded,replacement]) {
    assert.ok(html.includes(m.src), 'Missing public reference ' + m.src);
    assert.ok(files[m.src] && Buffer.from(files[m.src]).equals(Buffer.from(m.data.split(',')[1],'base64')),
      'Missing or stale bytes for ' + m.src);
  }
  assert.ok(html.includes('rel="icon" href="' + uploaded.src + '"'));
  assert.match(html,/Local design preview &amp; export check/);
  assert.match(html,/--ink:#162634/);
  assert.match(html,/data-delay="7000"/);
  assert.doesNotMatch(html,/class="benefits"|data:image\/webp;base64|home-hero(-small)?\.webp/);
  assert.ok(!Object.keys(files).some(path => path.startsWith('studio/') || path === original.hero));
  assert.deepEqual(errors,[]);
  console.log('Studio media, design previews, persistence and public ZIP image checks passed.');
} finally {
  await browser.close();
}
