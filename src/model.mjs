import {articles} from './articles.mjs';
import {guides} from './guides.mjs';
import {core,policyIds,planSeed,keys} from './context.mjs';
import {defaults,validate as validateConfig} from './integrations.mjs';
import {library} from './generated.mjs';

const design={ink:'#102a43',teal:'#007d73',mint:'#a6f5df',font:'Manrope',radius:22,buttonRadius:50,seconds:3,motion:'full',logo:'',favicon:''};
export const blockTypes=['heading','paragraph','list','image','link','table','callout','faq','button'];
export const pageDefaults={id:'',slug:'',type:'page',title:'',label:'',description:'',intro:'',photo:'home',category:'',tags:'',status:'draft',related:[],blocks:[],sections:[],inFooter:false,keyword:'',seoTitle:'',seoDescription:'',canonical:'',ogTitle:'',ogDescription:'',social:'',indexable:true,schema:'WebPage'};
const sectionNames={
 index:['Hero & quote form','Benefits','Warranty basics','Coverage explorer','Service steps','Sample plans','Warranty vs. insurance','Homeowner resources','FAQs','Five-step quote form'],
 'coverage-plans':['Plan cards','Comparison table','Coverage explorer','Contract checklist','Pricing FAQs','Quote invitation'],
 'how-it-works':['Introduction','Service timeline','Furnace example','Request example','Next steps'],
 about:['Introduction','Our approach','Kitchen example','Reading list','Next steps'],
 faqs:['FAQ search','Questions','Reading list','Contact invitation'],
 contact:['Contact & message demo','Service help'],
 guides:['Guide search','Equipment directory','Next steps'],
 resources:['Article search','Article directory','Next steps'],
 ...Object.fromEntries(policyIds.map(id=>[id,['Policy content']]))
};
export const fixed=(id,key)=>key===0||key===1&&['faqs','guides','resources'].includes(id)||id==='coverage-plans'&&[1,2].includes(key);
export function blank(data={}) {
  return structuredClone({...pageDefaults,...data});
}
function corePage(id){
  const [label,seoTitle,description]=core[id];
  return blank({
    id,slug:id,label,title:label,seoTitle,description,seoDescription:description,type:'core',status:'published',
    photo:({about:'homeowners',contact:'support','how-it-works':'arrival',guides:'hvac',resources:'living'})[id]||'home',
    sections:sectionNames[id].map((label,key)=>({label,key,visible:true,edits:[]}))
  });
}
export function seed(){
  const docs=(rows,type)=>rows.map(p=>blank({...p,id:p.slug,type,status:'published',schema:type==='article'?'Article':'WebPage',label:p.title,
    seoTitle:p.title+(type==='guide'?' coverage guide':'')+' | Ready Home Warranty',seoDescription:p.description}));
  const pages=Object.keys(core).map(corePage);
  return structuredClone({version:1,base:'',pages:[...pages,...docs(guides,'guide'),...docs(articles,'article')],plans:planSeed,media:library,
    nav:['index','coverage-plans','how-it-works','resources','about','faqs','contact'],footer:'Explore home warranties in plain English.',design,integrations:defaults,history:[]});
}
export const idPattern=/^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const check=(ok,message)=>{if(!ok) throw new Error(message);};
const isText=s=>typeof s==='string'&&s.length<=30000;
const list=a=>Array.isArray(a)&&a.length<=2000;

// Only migrate display copy. Keep URLs, IDs, media data and integration settings intact.
function rebrandFields(record,fields){
  const copy={...record};
  for(const key of fields){
    if(typeof copy[key]==='string')copy[key]=copy[key].replace(/\bSafe\s+Secure\s+Home\b/gi,'Ready Home Warranty');
  }
  return copy;
}

export function rebrandPage(page){
  const next=rebrandFields(page,['title','label','description','intro','category','tags','keyword','seoTitle','seoDescription','ogTitle','ogDescription']);
  next.blocks=page.blocks.map(b=>rebrandFields(b,['title','text']));
  next.sections=page.sections.map(s=>({
    ...rebrandFields(s,['label']),
    // The editor uses the original text as the lookup key for each saved change.
    edits:s.edits.map(e=>rebrandFields(e,['from','to']))
  }));
  return next;
}

// Only upgrade v1 data at the two import boundaries. Saves and renders still
// require every core page, including a policy edited in this Studio version.
export function readWorkspace(data){
  if(data?.version!==1||!list(data.pages))return validate(data);
  const pages=data.pages.map(p=>{
    if(p?.id!=='index'||!Array.isArray(p.sections))return p;
    return {...p,sections:p.sections.map(s=>s?.key===0&&s.label==='Hero & ZIP form'
      ? {...s,label:sectionNames.index[0]}:s)};
  });
  if(!pages.some(p=>p?.type==='core'&&policyIds.includes(p.id))){
    // Older custom pages could use these slugs. Keep their IDs, edits and
    // local block links together while freeing the reserved policy routes.
    const taken=new Set(pages.flatMap(p=>[p?.id,p?.slug]));
    const moves=new Map();
    for(const id of policyIds){
      if(!pages.some(p=>p?.slug===id))continue;
      let slug=id+'-custom', i=2;
      while(taken.has(slug))slug=id+'-custom-'+i++;
      moves.set(id,slug);
      taken.add(slug);
    }
    if(moves.size)for(const [i,page] of pages.entries()){
      if(!list(page?.blocks))continue;
      const blocks=page.blocks.map(b=>isText(b?.href)
        ? {...b,href:b.href.replace(/^([a-z0-9-]+)\.html(?=#|$)/,(_,id)=>(moves.get(id)||id)+'.html')}:b);
      pages[i]={...page,slug:moves.get(page.slug)||page.slug,blocks};
    }
    pages.push(...policyIds.map(corePage));
  }
  const state=validate({...data,pages});
  return validate({
    ...rebrandFields(state,['footer']),
    pages:state.pages.map(rebrandPage),
    plans:state.plans.map(p=>rebrandFields(p,['name','focus','description','optional','disclaimer'])),
    media:state.media.map(m=>rebrandFields(m,['alt','category'])),
    history:state.history.map(h=>rebrandFields(h,['action']))
  });
}

function shape(value,template,label,partial=false) {
  check(value&&typeof value==='object'&&!Array.isArray(value)&&Object.keys(value).every(k=>Object.hasOwn(template,k)),label+' contains unsupported fields.');
  for(const [key,example] of Object.entries(template)){
    const x=value[key];
    if(partial&&x===undefined)continue;
    check(Array.isArray(example)?list(x):typeof example==='string'?isText(x):typeof example===typeof x,'Invalid '+label+' field '+key);
  }
}
function unique(values){return new Set(values).size===values.length;}
export function validate(state){
  check(state?.version===1&&list(state.pages)&&list(state.plans)&&list(state.media)&&list(state.history)&&list(state.nav),'Choose a Ready Home Warranty v1 backup.');
  check(Object.keys(state).every(k=>['version','pages','plans','media','history','nav','base','design','integrations','footer'].includes(k)),'Unsupported backup fields.');
  check(isText(state.base)&&(!state.base||(/^https:\/\/[a-z0-9.-]+(?::\d+)?(?:\/[\w./~-]*)?$/i.test(state.base)&&new URL(state.base).hostname.includes('.'))),'Enter a valid HTTPS site address without query parameters or leave it empty.');
  check(isText(state.footer),'Check the footer copy.');
  state.history.forEach(h=>shape(h,{at:'',action:''},'history'));
  shape(state.design,design,'design');
  const d=state.design;
  check(['ink','teal','mint'].every(k=>/^#[a-f0-9]{6}$/i.test(d[k]))&&['Manrope','DM Sans','Georgia'].includes(d.font)&&['full','quiet'].includes(d.motion)&&d.seconds>=2&&d.seconds<=15&&d.radius>=0&&d.radius<=48&&d.buttonRadius>=0&&d.buttonRadius<=50,'Invalid design settings.');
  validateConfig(state.integrations);
  check(Object.keys(state.integrations).length===Object.keys(defaults).length,'Missing integration choices.');
  const media=state.media.map(m=>m.id);
  const image=id=>media.includes(id);
  check(unique(media)&&library.every(m=>image(m.id))&&(!d.logo||image(d.logo))&&(!d.favicon||image(d.favicon)),'Check media references.');
  state.media.forEach(m=>{
    const original=library.find(v=>v.id===m.id);
    const {data,...meta}=m;
    shape(meta,{id:'',bytes:0,width:0,height:0,category:'',alt:'',src:'',small:'',hero:'',heroSmall:'',heroSize:[],smallWidth:0},'image');
    check((original||/^upload-[a-f0-9-]{36}$/.test(m.id))&&m.src==='assets/images/'+m.id+'.webp'&&m.width>0&&m.height>0&&m.bytes>0,'Invalid image path or dimensions.');
    for(const key of ['small','hero','heroSmall','smallWidth','heroSize'])check(JSON.stringify(m[key])===JSON.stringify(original?.[key]??(key==='smallWidth'?0:key==='heroSize'?[]:'')),'Unexpected image variant.');
    check((original&&data==='')||(typeof data==='string'&&data.length<5000000&&/^data:image\/webp;base64,UklGR[A-Za-z0-9+/]+={0,2}$/.test(data)),'Only optimized WebP images are accepted.');
  });
  const ids=state.pages.map(p=>p.id);
  check(unique(ids)&&unique(state.pages.map(p=>p.slug))&&Object.keys(core).every(id=>ids.includes(id)),'Check duplicate URLs or missing system pages.');
  check(state.nav.length>=1&&state.nav.length<=7&&unique(state.nav)&&state.nav.every(id=>ids.includes(id)),'Check navigation links.');
  state.pages.forEach(p=>{
    shape(p,pageDefaults,'page');
    const isCore=Object.hasOwn(core,p.id);
    check(idPattern.test(p.id)&&idPattern.test(p.slug)&&!['studio','admin','con','prn','aux','nul','com1','lpt1'].includes(p.slug)&&p.slug.length<110&&(!ids.includes(p.slug)||p.slug===p.id),'Choose a unique URL slug using lowercase words and hyphens.');
    check(p.title.trim()&&['draft','published'].includes(p.status)&&['Article','WebPage','None'].includes(p.schema)&&['article','page','guide','core'].includes(p.type),'Check title, type, status and schema on '+p.slug);
    check(isCore===(p.type==='core')&&(!isCore||p.status==='published')&&(p.id!=='index'||p.slug==='index'),'A required site page was changed.');
    check(!p.canonical||(/^https:\/\/[a-z0-9.-]+(?:\/[\w./%~-]*)?$/i.test(p.canonical)&&new URL(p.canonical).hostname.includes('.')),'Use an absolute HTTPS canonical URL.');
    check(image(p.photo)&&(!p.social||image(p.social))&&p.related.every(id=>id!==p.id&&ids.includes(id)),'Check media or related links on '+p.slug);
    check(p.sections.length===(sectionNames[p.id]?.length||0)&&unique(p.sections.map(s=>s.key)),'Invalid layout.');
    p.sections.forEach((s,i)=>{
      shape(s,{key:0,label:'',visible:true,edits:[]},'section');
      check(Number.isInteger(s.key)&&sectionNames[p.id]?.[s.key]&&(!fixed(p.id,s.key)||s.visible&&i===s.key),'Missing required section.');
      s.edits.forEach(e=>shape(e,{from:'',to:''},'section edit'));
    });
    p.blocks.forEach(b=>{
      shape(b,{type:'',text:'',title:'',photo:'',href:'',hidden:false},'content block',true);
      check(blockTypes.includes(b.type)&&isText(b.text)&&(!b.photo||image(b.photo)),'Check content blocks on '+p.slug);
      if(['link','button'].includes(b.type))check(isText(b.href)&&/^(?:https:\/\/[^\s<>"@]+|(?:[a-z0-9-]+\.html)?(?:#[\w-]+)?)$/i.test(b.href)&&b.href,'Use an HTTPS link or a local page such as about.html');
      if(b.type==='image')check(image(b.photo),'Select an image.');
    });
  });
  check(state.plans.length===3&&unique(state.plans.map(p=>p.id))&&unique(state.plans.map(p=>p.name.trim().toLowerCase())),'Keep three distinct sample plan names.');
  state.plans.forEach(p=>{
    shape(p,planSeed[0],'plan');
    check(planSeed.some(o=>o.id===p.id&&o.icon===p.icon)&&p.name.trim()&&p.disclaimer.trim()&&unique(p.includes)&&p.includes.every(k=>keys.includes(k)),'Check plan features and disclaimers.');
    for(const k of ['monthly','annual','fee'])check(!p[k]||/^\d{1,6}(?:\.\d{1,2})?$/.test(p[k]),'Enter dollar amounts without currency symbols.');
  });
  return state;
}
