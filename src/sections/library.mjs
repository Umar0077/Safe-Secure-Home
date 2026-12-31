import {context as ctx,esc} from '../context.mjs';
import {answers,callout,eyebrow,icon,link,photo} from '../ui.mjs';

const minutes = p=>Math.max(1,Math.ceil(p.blocks.map(b=>b.text).join(' ').split(/\s+/).length/205));
const typeName = p=>p.type==='guide'?'Coverage guide':p.type==='article'?minutes(p)+' min read':'Ready Home Warranty';
export const crumbs = p=>[ctx.find('index'),ctx.find(p.type==='article'?'resources':p.type==='guide'?'guides':''),p].filter(Boolean);
export function breadcrumbs(p) {
  return `<nav aria-label="Breadcrumb" class="crumbs">${crumbs(p).map((a,i,l)=>i===l.length-1?`<span aria-current="page">${esc(a.title)}</span>`:`<a href="${a.id}.html">${esc(a.label||a.title)}</a>${icon('chevron-right',14)}`).join('')}</nav>`;
}
function card(p) {
  return `<a class="read-card" href="${p.id}.html" data-category="${esc(p.category)}" data-tags="${esc(p.tags)}" ${p.type==='guide'?'data-guide':''}>
    <div class="card-image">${photo(p.photo,{sizes:'(max-width:760px) 100vw, 33vw'})}</div>
    <div class="card-copy"><span>${esc(p.category)} <i></i> ${typeName(p)}</span>
    <h3>${esc(p.title)}</h3><p>${esc(p.description)}</p><b>Read ${p.type==='guide'?'guide':'article'} ${icon('arrow-right',18)}</b></div>
  </a>`;
}
export function suggestions(ids, label='Keep exploring', title='Related reading',guide=false) {
  const cards=ids.map(ctx.find).filter(Boolean);
  if (!cards.length) return '<section hidden></section>';
  return `<section class="section recommendations"><div class="wrap"><div class="section-head">
    <div>${eyebrow(label)}<h2>${title}</h2></div>
    ${guide?link('guides.html','All coverage guides'):link('resources.html','All articles')}</div>
    <div class="card-grid" data-reveal>${cards.map(card).join('')}</div></div></section>`;
}
export function directory(guide=false) {
  const group=ctx.list.filter(p=>p.type===(guide?'guide':'article'));
  const categories=['All',...new Set(group.map(p=>p.category))];
  return `<section class="page-intro library-top"><div class="wrap">
    ${eyebrow(guide?'Equipment library':'Homeowner resources')}
    <h1>${guide?'Coverage <em>guides.</em>':'The learning <em>center.</em>'}</h1>
    <p class="lead">${guide?'Look up an appliance or system to see what can go wrong and which details to check in a contract. These guides are educational.':'Practical answers for buying a home, comparing contracts and handling repairs.'}</p>
    <label class="search">${icon('search',22)}<span class="sr">Search ${guide?'guides':'articles'}</span>
    <input type="search" placeholder="${guide?'Try “water heater”':'Try “service fees”'}" aria-controls="library"></label>
  </div></section>
  <section class="section library" id="library"><div class="wrap">
    <div class="shelf"><div class="filters" role="group" aria-label="Topics">${categories.map((c,i)=>`<button data-topic-choice="${esc(c)}" aria-pressed="${!i}">${esc(c)}</button>`).join('')}</div>
    <h2 role="status">${group.length} ${guide?'guides':'articles'}</h2></div>
    <div class="card-grid">${group.map(card).join('')}</div>
    <div class="no-results" ${group.length?'hidden':''}><h2>No results</h2><p>Try another term or choose a different topic.</p><button class="text-link">Clear search ${icon('x',15)}</button></div>
  </div></section>
  ${callout()}`;
}
export function renderBlocks(blocks) {
  return blocks.map((b,i)=>{
    if (b.hidden) return '';
    const t=esc(b.text), title=esc(b.title);
    const lines=t.split('\n').filter(Boolean);
    switch (b.type) {
      case 'heading':return `<h2 id="part-${i}">${t}</h2>`;
      case 'list':return `<ul>${lines.map(l=>`<li>${l}</li>`).join('')}</ul>`;
      case 'table':return `<div class="scroll-table" tabindex="0" role="region" aria-label="${title||'Data table'}"><table><caption>${title}</caption>${lines.map((l,n)=>`<tr>${l.split('|').map(cell=>n?`<td>${cell}</td>`:`<th scope="col">${cell}</th>`).join('')}</tr>`).join('')}</table></div>`;
      case 'callout':return `<aside class="sample-note">${title?`<h3>${title}</h3>`:''}<p>${t}</p></aside>`;
      case 'faq':return answers([['Guide',title,t]]);
      case 'image':return `<figure>${photo(b.photo)}<figcaption>${t}</figcaption></figure>`;
      case 'button': case 'link':return link(esc(b.href),t,b.type==='link'?'text-link':'button');
      default:return `<p>${t.replaceAll('\n','<br>')}</p>`;
    }
  }).join('');
}
export function reading(p){
  const guide=p.type==='guide';
  const headings=p.blocks.map((b,i)=>b.type==='heading'&&!b.hidden?`<a href="#part-${i}">${esc(b.text)}</a>`:'').join('');
  return `<article class="article-page" data-type="${p.type}">
    <div class="reading-progress" aria-hidden="true"></div>
    <div class="read-hero"><div class="wrap">
      ${breadcrumbs(p)}
      <div class="read-intro"><div>${eyebrow(esc(p.category||'Homeowner resources')+' · '+typeName(p))}<h1>${esc(p.title)}</h1>
      <p class="lead">${esc(p.intro)}</p>
      <button class="text-link" data-print>${icon('printer',18)} Print this page</button></div>
      ${photo(p.photo,{priority:true})}</div>
    </div></div>
    <div class="wrap read-layout">
      <aside>${headings?`<nav aria-label="On this page"><h2>On this page</h2>${headings}</nav>`:''}
        <p>General education only. Your service contract determines eligible parts, exclusions, fees and limits. The examples here do not promise Ready Home Warranty coverage.</p>
      </aside>
      <div class="reading-body">${renderBlocks(p.blocks)}
      <div class="reading-end">${link('coverage-plans.html#terms','Review the contract checklist')}</div></div>
    </div></article>
    ${suggestions(p.related,'Explore more',guide?'Related equipment':'Related articles',guide)}
    ${callout()}`;
}
