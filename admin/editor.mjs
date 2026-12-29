import {esc} from '../src/context.mjs';
import {blockTypes,fixed,blank,validate} from '../src/model.mjs';
import {sectionTexts} from '../src/render.mjs';
import {icon} from '../src/ui.mjs';
import {state,save,notice,bufferKey} from './workspace.mjs';
import {recordId} from './record-id.mjs';

export const options=(rows,selected)=>rows.map(row=>{
  const [id,label]=Array.isArray(row)?row:[row,row];
  return `<option value="${esc(id)}" ${selected===id?'selected':''}>${esc(label)}</option>`;
}).join('');
export function field(obj,k,label,kind='text',full=false,attr=''){
  const value=obj[k]??'';
  const attrs=`data-field="${k}" ${attr}`;
  const control=Array.isArray(kind)?`<select ${attrs}>${options(kind,value)}</select>`:
    kind==='area'?`<textarea rows="3" ${attrs}>${esc(value)}</textarea>`:
    kind==='check'?`<input type="checkbox" ${attrs} ${value?'checked':''}>`:
    `<input type="${kind}" value="${esc(value)}" ${attrs}>`;
  return `<label class="${full?'full ':''}${kind==='check'?'checked':''}">${kind==='check'?control+' '+label:label+control}</label>`;
}
const mediaList=()=>state.media.map(m=>[m.id,m.id.startsWith('upload-')?m.alt:m.id]);
export function tools(i,n,group,remove=true,lock=false,previous=false,next=false){
  const action=(dir,symbol,label,disabled)=>`<button type="button" class="icon-btn" aria-label="${label}" title="${label}" data-move="${dir}" data-group="${group}" data-index="${i}" ${disabled?'disabled':''}>${icon(symbol,16)}</button>`;
  return `<span class="tools">${action(-1,'move-up','Move up',!i||lock||previous)}${action(1,'move-down','Move down',i===n-1||lock||next)}${remove?action(0,'trash-2','Remove',false):''}</span>`;
}
export function move(arr,i,dir){
  const [row]=arr.splice(i,1);
  if(dir)arr.splice(i+dir,0,row);
}
export const slugify=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,92);
export function fresh(type,source){
  const id='entry-'+recordId();
  const p=source?structuredClone(source):blank({type,status:'draft',schema:type==='article'?'Article':'WebPage',category:type==='guide'?'Systems':type==='article'?'Basics':'',inFooter:type==='page'});
  if(source){
    if(p.type==='core'){
      p.blocks=p.sections.flatMap(s=>[...sectionTexts(state,p,s.key)].map((text,i)=>({type:i?'paragraph':'heading',text:s.edits.find(e=>e.from===text)?.to||text})));
      p.type='page';p.sections=[];p.inFooter=true;
    }
    p.title+=' copy';p.slug=source.slug+'-copy-'+id.slice(6,10);p.canonical='';p.label='';p.seoTitle='';p.ogTitle='';
  }
  return {...p,id,status:'draft'};
}
function blockView(b,i,blocks){
  const type=b.type;
  const label=({table:'Rows on separate lines. Separate columns with | and put headings first.',list:'One item per line',button:'Button label',image:'Caption',faq:'Answer',link:'Link text'})[type]||'Text';
  return `<div class="block" data-block="${i}">
    <div class="row"><strong>${i+1} · ${type==='faq'?'FAQ':type[0].toUpperCase()+type.slice(1)}</strong>
    ${tools(i,blocks.length,'blocks')}</div>
    <div class="fields">
    ${['faq','callout','table'].includes(type)?field(b,'title',type==='faq'?'Question':'Short heading','text',true):''}
    ${type==='image'?field(b,'photo','Image',mediaList(),true):''}
    ${field(b,'text',label,['link','button','heading','image'].includes(type)?'text':'area',true)}
    ${['link','button'].includes(type)?field(b,'href','Destination · https:// or page.html','text',true):''}
    ${field(b,'hidden','Hide this block','check')}
    </div></div>`;
}
function sectionView(page,s,i){
  const lock=j=>page.sections[j]&&fixed(page.id,page.sections[j].key);
  const texts=sectionTexts(state,page,s.key);
  return `<div class="block" data-section="${i}">
    <div class="row"><b>${esc(s.label)}</b>${tools(i,page.sections.length,'sections',false,lock(i),lock(i-1),lock(i+1))}</div>
    ${lock(i)?'<small>Required for navigation or interaction</small>':field(s,'visible','Show section','check')}
    <details><summary>Edit section text</summary>
      <div class="fields">${texts.map((text,j)=>field({copy:s.edits.find(x=>x.from===text)?.to??text},'copy','Text '+(j+1),text.length>68?'area':'text',true,'data-original="'+esc(text)+'"')).join('')||'<p>Manage these records in the library.</p>'}</div>
    </details>
  </div>`;
}
export function editor(root,initial,api,seo=false){
  const p=structuredClone(initial);
  const existing=state.pages.some(a=>a.id===p.id);
  const core=p.type==='core';
  let dirty=false,autoSlug=!existing&&!p.slug;
  const candidate=()=>({...state,pages:existing?state.pages.map(a=>a.id===p.id?p:a):[...state.pages,p]});
  function buffer(){
    dirty=true;
    try{
      localStorage.setItem(bufferKey,JSON.stringify(p));
      root.querySelector('.save-state').textContent='Draft autosaved in this browser';
    }catch{root.querySelector('.save-state').textContent='Autosave unavailable. Check local storage.';}
  }
  function snippet(){
    const title=p.seoTitle||p.title;
    const desc=p.seoDescription||p.description;
    root.querySelector('.snippet').innerHTML=`<small>${esc(state.base||'Public domain pending')} / ${esc(p.slug)}.html</small><strong>${esc(title)||'Add a title'}</strong><p>${esc(desc)||'Add a description'}</p>
    <small>${title.length} title characters · ${desc.length} description characters. Aim for a concise title and a short, specific summary. Display lengths vary.</small>`;
  }
  function paint(){
    const related=state.pages.filter(a=>a.id!==p.id&&a.type===p.type);
    root.innerHTML=`<div class="edit-top"><div><h2>${esc(p.title||'New '+p.type)}</h2><small class="save-state">${dirty?'Draft autosaved in this browser':'Changes apply to the local build when saved.'}</small></div>
      <div class="actions"><button class="btn" data-preview-edit>${icon('eye',17)} Preview</button><button class="btn primary" data-commit>${icon('save',17)} Save changes</button></div></div>
      <div class="edit-grid"><div>
      <section class="panel"><h2>${core?'Page settings':'Content details'}</h2>
        <div class="fields">
        ${field(p,'title',core?'Page name':'Title','text',true)}
        ${field(p,'slug','URL slug','text',false,p.id==='index'?'readonly':'')}
        ${core?field(p,'label','Navigation label'):field(p,'status','Build status',[['draft','Draft'],['published','Published']])}
        ${field(p,'description','Page description','area',true)}
        ${core?'<p class="full muted">Edit visible headings and supporting text under Page sections. The navigation label is separate.</p>':
          field(p,'intro','Introduction','area',true)+field(p,'photo','Featured image',mediaList())+field(p,'category','Category')+field(p,'tags','Tags separated by commas','text',true)}
        ${p.type==='page'?field(p,'inFooter','Include in footer','check',true):''}
        ${!core&&related.length?`<label class="full">Related reading · select several with Ctrl or Command<select size="4" multiple data-related>${related.map(a=>`<option value="${a.id}" ${p.related.includes(a.id)?'selected':''}>${esc(a.title)}</option>`).join('')}</select></label>`:''}
        </div></section>
      ${core?`<section class="panel"><h2>Page sections</h2><p class="muted">Reorder optional sections and adjust the text. Shared features and pricing come from Plan Management.</p>
      <div id="sections">${p.sections.map((s,i)=>sectionView(p,s,i)).join('')}</div></section>`:''}
      <section class="panel"><h2>${core?'Additional content':'Content blocks'}</h2><p class="muted">Choose a block to add it below. Use the arrow buttons to change the reading order.</p>
        <div id="blocks">${p.blocks.map((b,i)=>blockView(b,i,p.blocks)).join('')}</div>
        <div class="block-picker">${blockTypes.map(t=>`<button class="btn" data-add="${t}">+ ${t==='faq'?'FAQ':t}</button>`).join('')}</div>
      </section></div>
      <aside><section class="panel" id="seo-fields"><h2>Search & sharing</h2>
        <div class="snippet"></div><div class="fields">
        ${field(p,'keyword','Focus keyword','text',true)}
        ${field(p,'seoTitle','SEO title','text',true)}
        ${field(p,'seoDescription','Meta description','area',true)}
        ${field(p,'canonical','Canonical URL · blank uses site URL','text',true)}
        ${field(p,'indexable','Allow indexing on a public domain','check',true)}
        ${field(p,'schema','Structured data',['WebPage','Article','None'],true)}
        ${field(p,'ogTitle','Open Graph title','text',true)}
        ${field(p,'ogDescription','Open Graph description','area',true)}
        ${field(p,'social','Social image',[['','Use page image'],...mediaList()],true)}
        </div></section>
        <section class="panel"><h2>Local editing</h2><p>Preview changes before saving. Draft pages stay out of the public ZIP. Saving updates this browser only.</p>
        <button class="btn" data-cancel>Discard edits</button></section></aside>
      </div>`;
    snippet();
  }
  paint();
  if(seo)root.querySelector('[data-field=seoTitle]').focus();
  root.oninput=e=>{
    const el=e.target,k=el.dataset.field;
    if(el.matches('[data-related]'))p.related=[...el.selectedOptions].map(x=>x.value);
    else if(!k)return;
    else{
      const val=el.type==='checkbox'?el.checked:el.value;
      const section=el.closest('[data-section]');
      const block=el.closest('[data-block]');
      if(section){
        const s=p.sections[Number(section.dataset.section)];
        if(k==='visible')s.visible=val;
        else{
          const from=el.dataset.original;
          s.edits=s.edits.filter(x=>x.from!==from);
          if(from!==val)s.edits.push({from,to:val});
        }
      }else if(block)p.blocks[Number(block.dataset.block)][k]=val;
      else{
        if(k==='description' && p.seoDescription===p.description){p.seoDescription=val;root.querySelector('[data-field=seoDescription]').value=val;}
        if(k==='title' && p.label===p.title && !core)p.label=val;
        p[k]=val;
        if(k==='slug')autoSlug=false;
        if(k==='title'&&autoSlug){p.slug=slugify(val);root.querySelector('[data-field=slug]').value=p.slug;}
      }
    }
    buffer();snippet();
  };
  root.onclick=e=>{
    const btn=e.target.closest('button');
    if(!btn)return;
    const d=btn.dataset;
    try{
      if('previewEdit'in d)return api.showPreview(candidate(),p.id);
      if('commit'in d){
        const data=validate(candidate());
        save((existing?'Edited ':'Created ')+p.title,data);
        localStorage.removeItem(bufferKey);
        api.go(({article:'blog',guide:'coverage'})[p.type]||'pages');
        notice('Saved to this browser.');
        return;
      }
      if('cancel'in d){localStorage.removeItem(bufferKey);api.go('pages');return;}
      if(d.add)p.blocks.push({type:d.add,text:'',...(d.add==='image'?{photo:'home'}:{})});
      else if(d.move)move(p[d.group],Number(d.index),Number(d.move));
      else return;
      paint();buffer();
      if(d.add)root.querySelector('#blocks .block:last-child [data-field]').focus();
      else root.querySelector('#'+d.group+' .block:nth-child('+Math.max(1,1+Number(d.index)+Number(d.move))+')')?.scrollIntoView({block:'center'});
    }catch(error){notice(error.message);}
  };
}
