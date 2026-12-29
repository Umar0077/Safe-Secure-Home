import {esc,keys} from '../src/context.mjs';
import {items} from '../src/catalog.mjs';
import {icon} from '../src/ui.mjs';
import {field,tools,options,move} from './editor.mjs';
import {state,notice,save,snapshot,bufferKey} from './workspace.mjs';
import {hosted} from './session.mjs';

const button=(id,label,symbol,classes='btn')=>`<button class="${classes}" data-go="${id}">${icon(symbol,17)}${label}</button>`;
export function log(){
  return state.history.length?`<ol class="log">${state.history.slice(0,10).map(h=>`<li>${icon('clock-3',17)}<span>${esc(h.action)}</span><small>${esc(new Date(h.at).toLocaleString('en-US',{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'}))}</small></li>`).join('')}</ol>`:
    `<div class="empty">${icon('clock-3',24)}<h3>No local changes yet</h3><p>Your saved edits and imports will appear here.</p></div>`;
}
export function overview(){
  const {report:r}=snapshot();
  const count=type=>state.pages.filter(p=>p.type===type).length;
  const metrics=[['Published pages',r.published,'files','pages'],['Draft pages',state.pages.length-r.published,'file-pen-line','pages'],['Articles',count('article'),'newspaper','blog'],['Coverage guides',count('guide'),'house-plug','coverage']];
  return `<section class="dash-hero"><div class="kicker"><span></span> Safe Secure Home</div><h2>Your website at a glance</h2><p>Manage homeowner guides, review your pages and prepare a static release.</p>
    <div class="actions">${button('pages','Manage pages','panels-top-left','btn mint')}<button class="btn ghost" data-preview="index">${icon('eye',17)} Preview home</button></div></section>
    <div class="metric-grid">${metrics.map(([label,value,symbol,id])=>`<button data-go="${id}"><span class="metric-icon">${icon(symbol,22)}</span><span>${label}<strong>${value}</strong></span>${icon('arrow-up-right',16)}</button>`).join('')}</div>
    <div class="dash-grid"><section class="panel"><div class="row"><h2>Site health</h2><button class="inline" data-go="health">View audit ${icon('arrow-right',15)}</button></div>
    <div class="status-list">${[['SEO findings',r.issues],['Missing metadata',r.missing],['Broken internal links',r.broken],['Image size warnings',r.oversized]].map(([k,v])=>`<div>${k}<span class="badge ${v?'amber':''}">${v}</span></div>`).join('')}</div>
    <p class="muted">${state.base?'Based on your current export.':'The '+r.canonical+' canonical URL checks need a public address. Set it before publishing.'}</p></section>
    <section class="panel"><div class="row"><h2>Recent changes</h2>${icon('activity',20)}</div>${log()}</section></div>
    <section class="panel"><h2>Connections</h2><div class="connections">${[['analytics','Google Analytics 4',state.integrations.enabled?'Configured · consent required':'Tracking disabled'],['console','Search Console',state.integrations.verification?'Verification pending':'Connection required'],['forms','Form delivery','Demo only']].map(([id,k,v])=>`<button data-go="${id}"><b>${k}</b><span>${v}</span>${icon('chevron-right',17)}</button>`).join('')}</div></section>`;
}

export function listing(tab,root){
  const type=({blog:'article',coverage:'guide',pages:'page'})[tab];
  const pages=state.pages.filter(p=>!type||p.type===type||(type==='page'&&p.type==='core'));
  const categories=[...new Set(pages.map(p=>p.category).filter(Boolean))];
  const edit=tab==='editor';
  root.innerHTML=`<section class="panel"><div class="row"><h2>${edit?'Choose content to edit':type==='guide'?'Equipment guides':type==='article'?'Homeowner articles':'Site pages'}</h2>
    ${edit?'':`<button class="btn primary" data-new="${type}">${icon('plus',17)} New ${type}</button>`}</div>
    <p class="muted">${type==='guide'?'These guides explain equipment. Plan terms and commercial approvals are managed separately.':type==='page'?'Core templates keep navigation, policies and forms available. Their copies become editable text pages.':'Published items are included in the next export. Drafts stay in this browser.'}</p>
    <div class="filters"><input type="search" aria-label="Search records" placeholder="Search title, tag or URL">
      <select aria-label="Filter status">${options([['','All statuses'],['draft','Draft'],['published','Published']])}</select>
      ${categories.length?`<select aria-label="Filter category">${options([['','All categories'],...categories])}</select>`:''}
    </div><div class="records"></div></section>`;
  const [search,status,category]=root.querySelectorAll('.filters input,.filters select');
  function draw(){
    const result=pages.filter(p=>(!status.value||p.status===status.value)&&(!category?.value||category.value===p.category)&&[p.title,p.tags,p.slug,p.label].join(' ').toLowerCase().includes(search.value.toLowerCase()));
    root.querySelector('.records').innerHTML=result.length?`<div class="table-wrap"><table><thead><tr><th>Name</th><th>Type</th><th>Status</th><th>Actions</th></tr></thead>
    <tbody>${result.map(p=>{
      const img=state.media.find(m=>m.id===p.photo);
      const action=(key,label,symbol)=>`<button class="icon-btn" title="${label}" aria-label="${label} ${esc(p.title)}" data-${key}="${p.id}">${icon(symbol,17)}</button>`;
      return `<tr><td><button class="record" data-edit="${p.id}"><img alt="" src="${img.data||'../'+img.src}"><span>${esc(p.title)}<small>/${p.slug}.html</small></span></button></td>
        <td>${esc(p.category||p.type)}</td><td><span class="badge ${p.status==='draft'?'amber':''}">${p.status}</span></td>
        <td><div class="tools">${action('edit','Edit','pencil')}${action('preview','Preview','eye')}${action('copy','Duplicate','copy')}${p.type==='core'?'':action('remove','Delete','trash-2')}${type==='guide'?tools(pages.indexOf(p),pages.length,'guides',false):''}</div></td></tr>`;
    }).join('')}</tbody></table></div>`:'<p class="empty">No matches. Clear a filter or try another title.</p>';
  }
  root.oninput=draw;
  draw();
}
export function plans(root){
  const rows=structuredClone(state.plans);
  function draw(){
    root.innerHTML=`<section class="panel"><h2>Plan comparison</h2><p>Each plan stays illustrative. Prices and fees are omitted from public files until explicitly approved. Editing a price resets approval.</p></section>
    <div class="plan-edit">${rows.map((p,i)=>`<section class="panel" data-row="${i}"><div class="row"><h2>${esc(p.name)}</h2>${tools(i,rows.length,'plans',false)}</div><div class="fields">
    ${field(p,'name','Plan name','text',true,'maxlength="26"')+field(p,'focus','Coverage focus','text',true)+field(p,'description','Description','area',true)}
    <fieldset class="full"><legend>Comparison items</legend>${items.map((c,j)=>`<label class="checked"><input type="checkbox" data-feature="${keys[j]}" ${p.includes.includes(keys[j])?'checked':''}>${c.name}</label>`).join('')}</fieldset>
    ${field(p,'optional','Optional coverage','area',true)+field(p,'disclaimer','Plan disclaimer','area',true)}
    ${field(p,'monthly','Monthly ($)')+field(p,'annual','Annual ($)')+field(p,'fee','Service fee ($)','text',true)}
    ${field(p,'approved','I have written approval to display these figures','check',true)}</div></section>`).join('')}</div>
    <div class="actions"><button class="btn primary" data-save-plans>Save plans</button><button class="btn" data-preview="coverage-plans">Preview saved comparison</button></div>`;
  }
  root.oninput=e=>{
    const el=e.target;
    const row=el.closest('[data-row]');
    if(!row)return;
    const p=rows[row.dataset.row];
    if(el.dataset.feature)p.includes=[...row.querySelectorAll('[data-feature]:checked')].map(f=>f.dataset.feature);
    else p[el.dataset.field]=el.type==='checkbox'?el.checked:el.value;
    if(el.dataset.field!=='approved'){p.approved=false;row.querySelector('[data-field=approved]').checked=false;}
  };
  root.onclick=e=>{
    const b=e.target.closest('button');
    if(!b)return;
    if(b.dataset.move){move(rows,+b.dataset.index,+b.dataset.move);draw();}
    if(b.hasAttribute('data-save-plans')){
      if(rows.some(p=>p.approved)&&!confirm('Confirm that you have approval for every selected price and service fee. Include these figures in the next build?'))return;
      try{save('Updated sample plans',{...state,plans:structuredClone(rows)});notice('Plan settings saved.');draw();}catch(err){notice(err.message);}
    }
  };
  draw();
}
export function navigation(root){
  const nav=[...state.nav];
  let footer=state.footer;
  function draw(){
    const available=state.pages.filter(p=>p.status==='published'&&!nav.includes(p.id));
    root.innerHTML=`<section class="panel"><h2>Main navigation</h2><p>Use short labels on each page to keep the glass navigation readable. The mobile drawer also includes the equipment directory.</p>
      <div class="sort-list">${nav.map((id,i)=>`<div class="row"><b>${esc(state.pages.find(p=>p.id===id).label||state.pages.find(p=>p.id===id).title)}</b>${tools(i,nav.length,'nav')}</div>`).join('')}</div>
      <div class="actions"><select aria-label="Page to add">${options(available.map(p=>[p.id,p.title]))}</select><button class="btn" data-add-nav ${nav.length>=7?'disabled':''}>Add link</button></div></section>
      <section class="panel"><h2>Footer</h2><p>Pages marked “Include in footer” also appear under Learn. Keep the contract disclosure visible.</p>
      ${field({footer},'footer','Brand description','area',true)}<button class="btn primary" data-save-nav>Save navigation & footer</button></section>`;
  }
  root.oninput=e=>{if(e.target.dataset.field==='footer')footer=e.target.value;};
  root.onclick=e=>{
    const btn=e.target.closest('button');if(!btn)return;
    if(btn.dataset.move){move(nav,+btn.dataset.index,+btn.dataset.move);draw();}
    if(btn.hasAttribute('data-add-nav')){nav.push(root.querySelector('select').value);draw();}
    if(btn.hasAttribute('data-save-nav')){
      if(!nav.length)return notice('Keep at least one navigation link.');
      try{save('Updated menus and footer',{...state,nav:[...nav],footer});notice('Navigation and footer saved.');}catch(err){notice(err.message);}
    }
  };
  draw();
}
export function release(tab){
  const size=(new TextEncoder().encode(JSON.stringify(state)).length/1024).toFixed(0);
  return `${tab==='publishing'?`<section class="panel"><h2>Build a public website</h2>
    <p>Exports ${snapshot().report.published} HTML pages, public images, local fonts, styles, scripts and crawler rules. Drafts, Studio and local change history are excluded.</p>
    ${localStorage.getItem(bufferKey)?'<p class="warning">An editor draft is still pending. Save it to include the changes in this build.</p>':''}
    <p>${state.base?'The sitemap will use '+esc(state.base):'No public URL is configured. Indexing stays off and the build omits the sitemap.'}</p>
    <div class="actions"><button class="btn primary" data-publish>${icon('download',17)} Export static ZIP</button>${button('health','Review site health','heart-pulse')}</div>
    <ol><li>Preview and save your changes. Check every commercial term and disclosure.</li><li>Download the ZIP and extract it to a clean folder. Open index.html to review.</li><li>Upload only the extracted public files to your static host. Replace old pages and check the deployed links.</li></ol>
    <p class="muted">Export does not change the live website or the source files.</p></section>`:''}
    <section class="panel"><h2>Public address</h2><p>Enter the final HTTPS site URL when ready to enable indexing and generate canonical tags and sitemap.xml. Leave this empty for private review.</p>
      ${field(state,'base','Public site URL','url',true,'placeholder="https://…"')}<button class="btn" data-save-base>Save site URL</button></section>
    <section class="panel"><h2>Backups & restore</h2><p>This single-browser workspace contains approximately ${size} KB of JSON. Clearing site data removes your work. Keep a private backup elsewhere.</p>
      <div class="actions"><button class="btn primary" data-backup>${icon('download',17)} Export JSON backup</button>
      <button class="btn" data-import>${icon('upload',17)} Restore JSON</button><input type="file" accept=".json" hidden id="restore"></div>
      <p class="muted">Only import a trusted Safe Secure Home backup. It includes saved drafts and media. Restoring requires fresh price approval and analytics activation.</p></section>
    <section class="panel"><h2>Workspace privacy</h2><p>${hosted?'The server checks your sign-in. Edits stay in this browser even after you sign out. Export a backup before changing devices or moving to a new domain.':'Local sign-in is a demo. Keep this project on a private computer and never publish the project folder.'} Never paste passwords, API secrets or customer records into the editor.</p></section>`;
}
