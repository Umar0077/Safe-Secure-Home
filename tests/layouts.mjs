/* global document */
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {AxeBuilder} from '@axe-core/playwright';
import {mkdir} from 'node:fs/promises';
await mkdir('test-results',{recursive:true});
const browser=await chromium.launch({channel:'chrome'});
const errors=[];
const origin='http://localhost:3000/';
const page=await browser.newPage({reducedMotion:'reduce'});
await page.route('**/*',route=>{
  const url=route.request().url();
  if(!url.startsWith(origin))return route.abort();
  return route.fulfill({path:new URL(url).pathname.slice(1)});
});
page.on('pageerror',e=>errors.push(e.message));
const shot=name=>page.screenshot({path:'test-results/'+name+'.png',animations:'disabled'});
try{
  for(const width of [320,1041,1201,1366,1920,3840]){
    await page.setViewportSize({width,height:width===3840?2160:width<500?740:900});
    for(const slug of ['index','coverage-plans','resources','service-call-fees']){
      await page.goto(origin+slug+'.html');
      await page.evaluate(async()=>{await document.fonts.ready;});
      const result=await page.evaluate(()=>{
        const q=s=>document.querySelector(s).getBoundingClientRect();
        return {overflow:document.documentElement.scrollWidth-document.documentElement.clientWidth,
          brand:q('.nav-wrap .brand').right,actions:q('.nav-actions').left,
          padding:q('.nav-wrap').right-q('.nav-actions').right,visible:!!q('.desktop-links').width};
      });
      if(result.overflow>1||result.brand>result.actions||result.padding<0)errors.push({slug,width,result});
      if(slug==='index'&&[320,1041,3840].includes(width))await shot('home-'+width);
    }
    console.log('Layout',width);
  }
  await page.setViewportSize({width:1400,height:960});
  await page.goto(origin+'studio/index.html');
  for(const id of ['overview','pages','plans','navigation','media','design','health','settings','seo','analytics','console','integrations','forms','publishing','editor']){
    await page.locator('#rail [data-go='+id+']').click();
    if(id==='editor')await page.locator('[data-edit="about"]').first().click();
    const {violations}=await new AxeBuilder({page}).setLegacyMode(true).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze();
    for(const problem of violations)errors.push([id,problem.id,problem.nodes.slice(0,3).map(n=>n.target)]);
  }
  assert.deepEqual(errors,[]);
  console.log('Extended layout checks and representative Studio axe scans passed.');
}finally{await browser.close();}
