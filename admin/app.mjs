import {allowedOrigin,hosted,hasDemoSession,signOut} from './session.mjs';
import {rebrandPage} from '../src/model.mjs';
import {icon} from '../src/ui.mjs';
import {esc} from '../src/context.mjs';
import {state,notice,save,snapshot,used,preview,publish,backup,restore,bufferKey} from './workspace.mjs';
import {visuals} from './visuals.mjs';
import {reportView} from './reports.mjs';
import {listing,navigation,overview,plans,release} from './panels.mjs';
import {editor,fresh} from './editor.mjs';

const nav=[
 ['overview','Overview','layout-dashboard','Workspace'],['pages','Website Pages','panels-top-left'],['editor','Content Editor','file-pen-line'],
 ['blog','Blog Management','newspaper'],['coverage','Coverage Management','house-plug'],['plans','Plan Management','layers'],
 ['media','Media Library','images'],['navigation','Navigation & Footer','panel-top'],
 ['seo','SEO Manager','search','Discovery'],['analytics','Analytics','chart-no-axes-combined'],['console','Search Console','scan-search'],['forms','Forms','inbox'],
 ['design','Design Settings','palette','Configuration'],['integrations','Integrations','cable'],['publishing','Publishing','send'],['health','Site Health','heart-pulse'],['settings','Settings','settings']
];
const $=s=>document.querySelector(s);
const page=id=>state.pages.find(p=>p.id===id);
const name=id=>nav.find(n=>n[0]===id)?.[1];
const current=()=>name(location.hash.slice(1))?location.hash.slice(1):'overview';
const mobile=matchMedia('(max-width: 940px)');
const api={save,notice,preview,used,go,showPreview};
let tab,root;
const iconButton=(label,symbol,attr)=>`<button class="icon-btn" title="${label}" aria-label="${label}" ${attr}>${icon(symbol,19)}</button>`;

function closeMenu(){
  document.body.classList.remove('open');
  $('#rail').inert=mobile.matches;
  $('.workspace').inert=false;
  $('#fold').setAttribute('aria-expanded',String(!mobile.matches&&!document.body.classList.contains('folded')));
}
function shell(){
  $('#shell').innerHTML=`<button class="shade" tabindex="-1" aria-label="Close menu" data-hide></button>
    <aside id="rail"><div class="rail-brand"><img src="../assets/ready-home-warranty.png" alt="Ready Home Warranty" width="600" height="203">${iconButton('Close sidebar','x','data-hide')}</div>
    <nav aria-label="Studio">${nav.map(([id,label,symbol,group])=>`${group?`<h2>${group}</h2>`:''}<button data-go="${id}" title="${label}">${icon(symbol,18)}<span>${label}</span></button>`).join('')}</nav>
    <button type="button" id="sign-out" class="local" title="Sign out">${icon('log-out',19)}<span>Sign out<small>${hosted?'Admin Studio':'Local demo'}</small></span></button></aside>
    <div class="workspace"><header>
      ${iconButton('Toggle sidebar','panel-left','id="fold" aria-controls="rail"')}
      <strong id="tab-name"></strong>
      <button id="find" aria-keyshortcuts="Control+k Meta+k">${icon('search',17)}<span>Search content</span> <kbd>Ctrl K</kbd></button>
      <a class="btn" aria-label="View site" href="../index.html" target="_blank" rel="noopener">${icon('external-link',16)}<span>View site</span></a>
      <button class="btn primary" data-go="publishing">${icon('send',16)} Publish</button>
    </header><main id="work" tabindex="-1"></main></div>`;
  $('#fold').onclick=()=>{
    if(mobile.matches){
      document.body.classList.add('open');$('#rail').inert=false;
      $('.workspace').inert=true;
      $('#fold').setAttribute('aria-expanded','true');
      $('#rail [aria-current]').focus();
    }else{document.body.classList.toggle('folded');closeMenu();}
  };
  mobile.addEventListener('change',closeMenu);
  $('#find').onclick=search;
  $('#sign-out').onclick=signOut;
  closeMenu();
}
function go(id,selected,seo=false){
  if(!name(id))return;
  if(tab&&location.hash!=='#'+id)history.pushState(null,'','#'+id);
  closeMenu();
  tab=id;
  document.title=name(id)+' | Ready Home Warranty Studio';
  $('#tab-name').textContent=name(id);
  document.querySelectorAll('#rail [data-go]').forEach(b=>{
    if(b.dataset.go===id)b.setAttribute('aria-current','page');
    else b.removeAttribute('aria-current');
  });
  const resume=localStorage.getItem(bufferKey);
  $('#work').innerHTML=`<div class="heading"><div class="kicker">Admin Studio ${icon('chevron-right',13)} ${id==='overview'?'Workspace':name(id)}</div><h1>${id==='overview'?'Overview':name(id)}</h1></div>
    ${resume&&!selected?'<div class="resume"><span>One editing draft is waiting in this browser.</span><button class="inline" data-resume>Resume draft</button></div>':''}
    <div id="panel-root"></div>`;
  root=$('#panel-root');
  window.scrollTo(0,0);
  $('#work').focus({preventScroll:true});
  if(selected)return editor(root,rebrandPage(selected),api,seo);
  if(id==='overview')root.innerHTML=overview();
  else if(['pages','editor','blog','coverage'].includes(id))listing(id,root);
  else if(id==='plans')plans(root);
  else if(id==='navigation')navigation(root);
  else if(['publishing','settings'].includes(id))root.innerHTML=release(id);
  else if(['media','design'].includes(id))visuals(id,root,state,api);
  else{
    root.innerHTML=(id==='seo'?`<section class="panel"><h2>Edit page metadata</h2><p>Adjust search titles, descriptions, indexing, sharing images, URL slugs and structured data. Inspect the search snippet in the editor.</p>
      <div class="actions"><select id="seo-page" aria-label="SEO page">${state.pages.map(p=>`<option value="${p.id}">${esc(p.title)}</option>`).join('')}</select>
      <button class="btn primary" data-open-seo>Edit SEO</button><button class="btn" data-go="settings">Site URL</button></div></section>`:'')+reportView(id,snapshot().report,state);
  }
}
function showPreview(data,id){
  const modal=$('#preview');
  modal.innerHTML=`<div class="row"><b>Static preview</b><div class="actions">
  ${iconButton('Desktop preview','monitor','data-width="100%"')}${iconButton('Phone preview','smartphone','data-width="390px"')}${iconButton('Close preview','x','data-close-preview')}</div></div><iframe title="Website preview"></iframe>`;
  preview(modal.querySelector('iframe'),data,id);
  modal.showModal();
}
function search(){
  const modal=$('#finder');
  modal.innerHTML=`<div class="row"><input type="search" aria-label="Find pages and tools" placeholder="Find pages, articles or tools" autofocus>${iconButton('Close search','x','data-close-search')}</div><div class="results"></div>`;
  const input=modal.querySelector('input');
  function update(){
    const value=input.value.toLowerCase().trim();
    const match=(...parts)=>parts.join(' ').toLowerCase().includes(value);
    const results=[...nav.filter(([,n])=>match(n)).map(([id,label,symbol])=>`<button data-go="${id}">${icon(symbol,16)}${label}</button>`),
      ...state.pages.filter(p=>match(p.title,p.slug,p.tags,p.description)).map(p=>`<button data-edit="${p.id}">${icon('file-text',16)}${esc(p.title)}<small>${p.type}</small></button>`)];
    modal.querySelector('.results').innerHTML=results.join('')||'<p>No matches. Try a different phrase.</p>';
  }
  input.oninput=update;input.onkeydown=e=>{if(e.key==='Enter')modal.querySelector('.results button')?.click();};
  update();modal.showModal();input.focus();
}
function openEditor(p,seo=false){
  const pending=localStorage.getItem(bufferKey);
  if(pending&&JSON.parse(pending).id!==p.id&&!confirm('Starting another edit will replace the pending autosave as soon as you type. Continue?'))return;
  go('editor',pending&&JSON.parse(pending).id===p.id?JSON.parse(pending):p,seo);
}
async function handle(e){
  const b=e.target.closest('button');if(!b)return;
  const d=b.dataset;
  try{
    if(b.closest('#finder'))$('#finder').close();
    if('hide'in d){closeMenu();$('#fold').focus();}
    if(d.go)go(d.go);
    if('openSeo'in d)openEditor(page($('#seo-page').value),true);
    if('resume'in d)go('editor',JSON.parse(localStorage.getItem(bufferKey)));
    if(d.edit)openEditor(page(d.edit));
    if(d.new)openEditor(fresh(d.new));
    if(d.copy)openEditor(fresh('page',page(d.copy)));
    if(d.preview)showPreview(state,d.preview);
    if('closePreview'in d)$('#preview').close();
    if(d.width)$('#preview iframe').style.width=d.width;
    if(d.remove){
      const item=page(d.remove);
      if(!item||item.type==='core'||!confirm('Delete “'+item.title+'” from this local workspace? This change will affect the next export.'))return;
      const pages=state.pages.filter(p=>p!==item).map(p=>({...p,related:p.related.filter(v=>v!==item.id)}));
      save('Deleted '+item.title,{...state,pages,nav:state.nav.filter(id=>id!==item.id)});
      if(JSON.parse(localStorage.getItem(bufferKey)||'null')?.id===item.id)localStorage.removeItem(bufferKey);
      go(tab);
    }
    if(d.group==='guides'){
      const pages=[...state.pages];
      const rows=pages.filter(p=>p.type==='guide'),i=Number(d.index);
      const a=pages.indexOf(rows[i]),z=pages.indexOf(rows[i+Number(d.move)]);
      [pages[a],pages[z]]=[pages[z],pages[a]];
      save('Reordered coverage guides',{...state,pages});
      const y=window.scrollY;go(tab);window.scrollTo(0,y);
    }
    if('saveConfig'in d){
      const integrations={...state.integrations};
      root.querySelectorAll('[data-config]').forEach(el=>{integrations[el.dataset.config]=el.type==='checkbox'?el.checked:el.value.trim();});
      save('Updated '+name(tab),{...state,integrations});
      go(tab);notice('Configuration saved locally.');
    }
    if('saveBase'in d){
      save('Updated public URL',{...state,base:root.querySelector('[data-field=base]').value.trim()});
      go(tab);notice('Site address saved.');
    }
    if('backup'in d)backup();
    if('import'in d)$('#restore').click();
    if('publish'in d){
      b.disabled=true;b.textContent='Preparing files…';
      try{await publish();notice('Public ZIP created. Extract it before deploying.');}
      finally{b.disabled=false;b.textContent='Export static ZIP';}
    }
  }catch(err){notice(err.message);}
}
function start(){
  if(!allowedOrigin){
    $('#shell').textContent='Admin Studio is a local tool. Use the project’s localhost preview on your private computer.';return;
  }
  if(!hosted&&!hasDemoSession())return;
  shell();
  window.addEventListener('pageshow',event=>{
    if(event.persisted&&(hosted||!hasDemoSession()))location.reload();
  });
  window.addEventListener('popstate',()=>go(current()));
  document.addEventListener('click',handle);
  document.addEventListener('change',async e=>{
    if(e.target.id!=='restore')return;
    try{if(await restore(e.target.files[0])){go('overview');notice('Local backup restored.');}}
    catch(error){notice(error.message);}
    e.target.value='';
  });
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&document.body.classList.contains('open')){closeMenu();$('#fold').focus();}
    if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'&&!$('dialog[open]')){e.preventDefault();search();}
  });
  go(current());
}
start();
