import {context as ctx,configure,esc,json,policyIds} from './context.mjs';
import {validate} from './model.mjs';
import {tracking} from './integrations.mjs';
import {header,footer,quoteDialog} from './ui.mjs';
import {homepage} from './sections/home.mjs';
import {plansPage} from './sections/coverage.mjs';
import {about,contact,faqs,howItWorks} from './sections/pages.mjs';
import {directory,reading,crumbs,renderBlocks} from './sections/library.mjs';
import {policyPage} from './sections/policies.mjs';

const templates={index:homepage,'coverage-plans':plansPage,'how-it-works':howItWorks,about,faqs,contact,resources:()=>directory(),guides:()=>directory(true)};
const sections=id=>policyIds.includes(id)?[policyPage(id)]:templates[id]().trim().split(/(?=<section\b)/);
// Keep inline links and control labels intact. Policy text also continues after these tags.
const textPattern=id=>policyIds.includes(id)
  ? /(<(?:p|h[1-3]|em)(?:\s[^>]*)?>|<\/(?:a|strong)>)([^<>]+)(?=<)/g
  : /(<(?:p|h[1-3]|em|summary|b)(?:\s[^>]*)?>)([^<>]+)(?=<)/g;
export function sectionTexts(state,p,key) {
  configure(state);
  return [...new Set([...(sections(p.id)[key]||'').matchAll(textPattern(p.id))].map(r=>r[2].trim()).filter(s=>s.length>1))];
}
function body(p){
  if(p.type!=='core')return reading(p);
  const parts=sections(p.id);
  const extra=p.blocks.length?`<section class="wrap custom-blocks reading-body">${renderBlocks(p.blocks)}</section>`:'';
  return p.sections.map(s=>{
    const part=parts[s.key]||'';
    if(!s.visible)return '';
    return part.replace(textPattern(p.id),(match,tag,text)=>{
      const edit=s.edits.find(e=>e.from===text.trim());
      return edit?tag+text.replace(text.trim(),()=>esc(edit.to)):match;
    });
  }).join('')+extra;
}
function theme(d){
  return `:root{--ink:${d.ink};--teal:${d.teal};--mint:${d.mint};--rounded:${d.radius}px;--headline:"${d.font}",Arial,sans-serif}
    .button{border-radius:${d.buttonRadius}px}
    .button:not(.light,.outline,.nav-actions .button){background:linear-gradient(110deg,var(--teal),color-mix(in srgb,var(--teal),black 9%))}
    .header .nav-actions .button{background:linear-gradient(115deg,color-mix(in srgb,var(--mint),white 35%),var(--mint))}`;
}
export const baseURL=state=>state.base?new URL(state.base.replace(/\/?$/,'/')).href:'';
function url(p,base){return p.canonical||(base?new URL(p.id==='index'?'':p.slug+'.html',base).href:'');}
function documentHTML(p,base){
  const {state}=ctx;
  const canonical=url(p,base);
  const title=p.seoTitle||p.title,description=p.seoDescription||p.description;
  const image=ctx.media(p.social||p.photo).src;
  const ogImage=base?new URL(image,base).href:image;
  const schema={'@context':'https://schema.org','@type':p.schema,name:p.title,description};
  if(canonical)schema.url=canonical;
  if(p.schema==='Article'){schema.headline=p.title;if(base)schema.image=ogImage;}
  const trail={'@context':'https://schema.org','@type':'BreadcrumbList',
    itemListElement:crumbs(p).map((a,i)=>({'@type':'ListItem',position:i+1,name:a.title,item:url(a,base)}))};
  const schemaTag=data=>`<script type="application/ld+json">${json(data)}</script>`;
  const html=`<!doctype html>
<html lang="en-US">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <meta name="robots" content="${base&&p.indexable?'index,follow':'noindex'}">
  <meta name="theme-color" content="${state.design.ink}">
  <meta property="og:site_name" content="Ready Home Warranty">
  <meta property="og:type" content="${p.type==='article'?'article':'website'}">
  <meta property="og:title" content="${esc(p.ogTitle||title)}">
  <meta property="og:description" content="${esc(p.ogDescription||description)}">
  <meta property="og:image" content="${esc(ogImage)}">
  ${canonical?`<link rel="canonical" href="${esc(canonical)}"><meta property="og:url" content="${esc(canonical)}">`:''}
  ${p.schema==='None'?'':schemaTag(schema)+(base&&['article','guide','page'].includes(p.type)?schemaTag(trail):'')}
  <link rel="icon" href="${ctx.media(state.design.favicon)?.src||'assets/favicon.svg'}">
  ${p.id==='index'&&!ctx.media('home').data?'<link rel="preload" as="image" fetchpriority="high" imagesrcset="assets/images/home-hero-compact.webp 840w, assets/images/home-hero-small.webp 1080w, assets/images/home-hero.webp 1774w" imagesizes="100vw">':''}
  <link rel="stylesheet" href="assets/site.css">
  <style>${theme(state.design)}</style>
  ${tracking(state.integrations)}
  <script defer src="assets/site.js"></script>
</head>
<body data-motion="${state.design.motion}">
  ${header(p.id)}
  <main id="main">${body(p)}</main>
  ${footer(p.id)}
  ${quoteDialog()}
</body>
</html>`;
  return html.replace(/^[ \t]+$/gm,'').replace(/href="([a-z0-9-]+)\.html(#[\w-]+)?"/g,(match,id,hash='')=>{
    const dest=ctx.find(id);
    if(!dest){
      if(['pool-spa','what-is-a-home-warranty','warranty-vs-insurance','request-warranty-service','compare-home-warranties'].includes(id)){
        const fallback=ctx.find(id==='pool-spa'?'guides':'resources');
        return 'href="'+fallback.slug+'.html"';
      }
      return match;
    }
    return `href="${dest.slug}.html${hash}"`;
  });
}
export function generate(state,onlyId=''){
  validate(state);
  const base=baseURL(state);
  const files={},urls=[];
  configure({...state,pages:state.pages.map(p=>p.id===onlyId?{...p,status:'published'}:p)});
  for(const p of ctx.list){
    if(onlyId&&onlyId!==p.id)continue;
    files[p.slug+'.html']=documentHTML(p,base);
    if(base&&p.indexable)urls.push(url(p,base));
  }
  // Disabled optional sections must never leave stale fragment links in shared navigation.
  if(!onlyId)for(const [file,html] of Object.entries(files)){
    files[file]=html.replace(/href="([a-z0-9-]+\.html)?#(terms|coverage|process)"/g,(full,target='',anchor)=>
      files[target||file]?.includes('id="'+anchor+'"')?full:'href="'+(target||file)+'"');
  }
  files['robots.txt']=base?`User-agent: *\nAllow: /\nSitemap: ${base}sitemap.xml\n`:'User-agent: *\nDisallow: /\n';
  if(base)files['sitemap.xml']=`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${[...new Set(urls)].map(href=>`<url><loc>${esc(href)}</loc></url>`).join('\n  ')}
</urlset>`;
  return files;
}
