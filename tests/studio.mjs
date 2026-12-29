/* global document */
import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {readFile,mkdir} from 'node:fs/promises';
import {unzipSync,strFromU8} from 'fflate';
import {blank,readWorkspace,seed,validate} from '../src/model.mjs';
import {generate} from '../src/render.mjs';

const initial=seed();
const local=generate(initial);
const policies=['dnc-policy','ccpa','opt-out','terms','privacy','partners'];
const total=initial.pages.length;
assert.equal(total,50);
assert.equal(Object.keys(local).length,total+1);
for(const slug of policies){
  assert(initial.pages.some(p=>p.id===slug&&p.type==='core'&&p.status==='published'),slug);
  assert(local[slug+'.html']?.includes('class="footer-policies"'),slug);
}
assert(local['index.html'].includes('id="hero-quote"')&&local['index.html'].includes('id="quote-form"'));
assert(!Object.values(local).some(file=>/mediplanz\.com/i.test(file)));
assert(!local['sitemap.xml']);
initial.plans[0].monthly='7348';
assert(!generate(initial)['coverage-plans.html'].includes('7348'));
initial.plans[0].approved=true;
assert(generate(initial)['coverage-plans.html'].includes('$7348'));
initial.base='https://site.example/docs/';
initial.pages.find(p=>p.id==='air-conditioning').indexable=false;
const indexed=generate(initial);
assert.equal(indexed['sitemap.xml'].match(/<loc>/g).length,initial.pages.filter(p=>p.indexable).length);
assert(indexed['service-call-fees.html'].includes('BreadcrumbList'));
assert(!indexed['sitemap.xml'].includes('air-conditioning.html'));
for(const modify of [p=>p.slug='../a',p=>p.blocks.push({type:'link',href:'javascript:alert(1)',text:'bad'}),p=>p.canonical='ftp://x',p=>p.photo='bad',p=>p.status='live']){
  const s=seed();modify(s.pages.find(p=>p.id==='water-heaters'));assert.throws(()=>validate(s));
}
// A saved workspace from before the policy pages may already own a reserved URL.
const old=seed();
old.pages=old.pages.filter(p=>!policies.includes(p.id));
old.pages.find(p=>p.id==='index').sections[0].label='Hero & ZIP form';
old.pages.find(p=>p.id==='about').keyword='existing local keyword';
const collision=structuredClone(old);
collision.pages.push(blank({id:'old-page',title:'Existing page',slug:'privacy',blocks:[
  {type:'link',text:'Original link',href:'privacy.html#part-1'}
]}));
const migrated=readWorkspace(collision);
const custom=migrated.pages.find(p=>p.id==='old-page');
assert.notEqual(custom.slug,'privacy');
assert.equal(custom.blocks[0].href,custom.slug+'.html#part-1');
assert.equal(migrated.pages.length,total+1);
assert.deepEqual(readWorkspace(migrated),migrated);
assert.throws(()=>readWorkspace({...initial,pages:initial.pages.filter(p=>p.id!=='privacy')}));
const browser=await chromium.launch({channel:'chrome'});
await mkdir('test-results',{recursive:true});
const errors=[];
const key='safe-secure-home.studio.v1';
const origin='http://localhost:3000/';
const page=await browser.newPage({viewport:{width:1440,height:1000},reducedMotion:'reduce'});
page.setDefaultTimeout(5500);
await page.route('**/*',async route=>{
  const url=route.request().url();
  if(!url.startsWith(origin)){errors.push('Unknown request '+url);return route.abort();}
  try{await route.fulfill({path:decodeURIComponent(new URL(url).pathname.slice(1))});}
  catch{errors.push(url);await route.abort();}
});
page.on('pageerror',e=>errors.push(e.message));
page.on('console',msg=>{if(msg.type()==='error')errors.push(msg.text());});
page.on('dialog',d=>d.accept());
const get=s=>page.locator(s);
const click=s=>get(s).first().click();
const go=async id=>{await click('#rail [data-go="'+id+'"]');await get('#work h1').waitFor();};
const field=k=>get('[data-field="'+k+'"]').first();
const data=()=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);
const download=async s=>{
  const [file]=await Promise.all([page.waitForEvent('download',{timeout:22000}),click(s)]);
  return readFile(await file.path());
};
const check=async(tab,width)=>{
  const overflow=await page.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth);
  assert(overflow<2,tab+' overflow '+width+' '+overflow);
};
async function capture(name){
  await page.evaluate(async()=>{await document.fonts.ready;});
  await page.screenshot({path:'test-results/studio-'+name+'.png',animations:'disabled'});
}
try{
  await page.goto(origin+'studio/index.html');
  if(errors.length)console.log(errors);
  await get('.metric-grid').waitFor();
  assert.equal(await get('.metric-grid strong').first().innerText(),String(total));
  await capture('desktop');
  const modules=await get('#rail [data-go]').evaluateAll(ns=>ns.map(n=>n.dataset.go));
  assert.equal(modules.length,17);
  for(const tab of modules){
    await go(tab);
    await check(tab,1440);
    assert(await get('#panel-root').innerText(),tab);
    if(['health','design','blog'].includes(tab))await capture(tab);
  }
  console.log('17 Studio modules rendered at desktop.');
  await go('overview');
  await page.evaluate(([k,workspace])=>localStorage.setItem(k,JSON.stringify(workspace)),[key,old]);
  await page.reload();
  await get('.metric-grid').waitFor();
  assert.equal(await get('.metric-grid strong').first().innerText(),String(total));
  assert.deepEqual(await data(),old,'Opening the old backup must leave stored data untouched');
  await go('pages');
  for(const id of policies)assert(await get('.records [data-edit="'+id+'"]').count(),id);
  await click('[data-edit="privacy"]');
  await get('[data-section="0"] summary').click();
  await get('[data-section="0"] textarea[data-original]').first().fill('Policy copy from the local editor.');
  await click('[data-commit]');
  const updated=await data();
  assert.equal(updated.pages.length,total);
  assert.equal(updated.pages.find(p=>p.id==='about').keyword,'existing local keyword');
  assert.equal(updated.pages.find(p=>p.id==='index').sections[0].label,initial.pages.find(p=>p.id==='index').sections[0].label);
  await go('blog');await click('[data-new="article"]');
  await field('title').fill('Local draft journey');
  await field('description').fill('An example for a local browser test.');
  await click('[data-add="heading"]');
  await field('text').fill('First section');
  await page.reload();
  await click('[data-resume]');
  assert.equal(await field('title').inputValue(),'Local draft journey');
  await click('[data-add="paragraph"]');
  await get('[data-block="1"] textarea').fill('Example <b>plain text</b>');
  for(const type of ['list','image','link','table','callout','faq','button']){
    await click('[data-add="'+type+'"]');
    const block=get('#blocks .block').last();
    await block.locator('[data-field=text]').fill(type==='table'?'Name|Value\nColumn|Example':'Sample '+type);
    if(await block.locator('[data-field=href]').count())await block.locator('[data-field=href]').fill('about.html');
    if(await block.locator('[data-field=title]').count())await block.locator('[data-field=title]').fill('Block heading');
  }
  await click('[data-preview-edit]');
  await page.frameLocator('#preview iframe').locator('h1').filter({hasText:'Local draft journey'}).waitFor();
  await page.keyboard.press('Escape');
  await click('[data-commit]');
  const draft=(await data()).pages.at(-1);
  assert.equal(draft.status,'draft');
  assert.equal(draft.blocks.length,9);
  const json=await (async()=>{await go('settings');return download('[data-backup]');})();
  assert.equal(JSON.parse(json).pages.at(-1).title,draft.title);
  await get('#restore').setInputFiles({name:'bad.json',mimeType:'application/json',buffer:Buffer.from('{"version":2}')});
  await get('#notice').filter({hasText:/backup/i}).waitFor();
  assert.deepEqual((await data()).pages.at(-1),draft);
  await go('publishing');
  const demoZip=unzipSync(await download('[data-publish]'));
  assert.equal(Object.keys(demoZip).filter(k=>k.endsWith('.html')).length,total);
  for(const slug of policies)assert(demoZip[slug+'.html'],slug);
  assert(strFromU8(demoZip['privacy.html']).includes('Policy copy from the local editor.'));
  assert(!demoZip['local-draft-journey.html']);
  assert(!Object.keys(demoZip).some(k=>k.startsWith('studio')||k.endsWith('.json')));
  assert(!strFromU8(demoZip['resources.html']).includes('Local draft journey'));
  console.log('Draft autosave, preview, restore rejection and private ZIP boundaries passed.');
  await field('base').fill('https://safe-secure-home.example/');
  await click('[data-save-base]');
  await go('blog');await click('[data-edit="'+draft.id+'"]');
  await field('status').selectOption('published');
  await field('seoTitle').fill('Test SEO title');
  await field('seoDescription').fill('Test SEO description');
  await field('ogTitle').fill('Sharing test');
  await click('[data-commit]');
  await go('pages');await click('[data-edit="index"]');
  await get('[data-section="0"] summary').click();
  await get('[data-section="0"] [data-original="Home protection,"]').fill('Local test,');
  await capture('editor');
  await click('[data-commit]');
  await go('plans');await get('[data-row="0"] [data-field=name]').fill('Core');
  await get('[data-row="0"] [data-field=monthly]').fill('8421');
  await click('[data-save-plans]');
  await go('console');await get('[data-config="verification"]').fill('test-only-local-token');
  await click('[data-save-config]');
  await go('publishing');
  const zip=unzipSync(await download('[data-publish]'));
  const doc=strFromU8(zip[draft.slug+'.html']);
  assert(doc.includes('<title>Test SEO title</title>')&&doc.includes('Sharing test'));
  assert(doc.includes('https://safe-secure-home.example/local-draft-journey.html')&&doc.includes('Test SEO description'));
  assert(doc.includes('test-only-local-token'));
  assert(doc.includes('Example &lt;b&gt;plain text&lt;/b&gt;'));
  assert(strFromU8(zip['resources.html']).includes(draft.title));
  assert(strFromU8(zip['index.html']).includes('Local test,'));
  assert.equal(Object.keys(zip).filter(k=>k.endsWith('.html')).length,total+1);
  for(const slug of policies){
    const file=slug+'.html';
    assert(zip[file]&&doc.includes('href="'+file+'"'),'Missing policy or footer link in published ZIP for '+slug);
    assert(!/mediplanz\.com/i.test(strFromU8(zip[file])));
  }
  assert(strFromU8(zip['coverage-plans.html']).includes('Try Core'));
  assert(!strFromU8(zip['coverage-plans.html']).includes('8421'));
  const content=await data();
  assert.equal(strFromU8(zip['sitemap.xml']).match(/<loc>/g).length,content.pages.filter(p=>p.status==='published'&&p.indexable).length);
  assert(strFromU8(zip['robots.txt']).includes('https://safe-secure-home.example/sitemap.xml'));
  assert(zip['assets/site.js']&&zip['assets/images/home-hero-small.webp']);
  await go('settings');
  await get('#restore').setInputFiles({name:'backup.json',mimeType:'application/json',buffer:json});
  await get('.metric-grid').waitFor();
  assert.equal((await data()).pages.at(-1).status,'draft');
  await go('blog');await click('[data-remove="'+draft.id+'"]');
  assert.equal((await data()).pages.length,total);
  console.log('Saved page edits, plan safeguards, publishing, metadata, sitemap and restore passed.');
  await go('overview');
  await page.setViewportSize({width:390,height:844});
  await capture('mobile');
  for(const tab of modules){
    await click('#fold');
    await go(tab);
    await check(tab,390);
    if(['pages','media'].includes(tab))await capture('mobile-'+tab);
  }
  await page.keyboard.press('Control+k');
  await get('#finder input').fill('plumbing');
  await page.keyboard.press('Enter');
  await field('title').waitFor();
  assert.match(await field('title').inputValue(),/plumbing/i);
  await check('editor',390);
  assert.deepEqual(errors,[]);
  console.log('17 Studio modules at phone width, search and console checks passed.');
} catch(e){
  console.error(errors.slice(0,6),await page.locator('#notice').textContent());
  await capture('error');
  throw e;
}finally{await browser.close();}
