/* global PUBLIC_FILES */
import {zipSync,strToU8} from 'fflate';
import {seed,validate,readWorkspace} from '../src/model.mjs';
import {generate} from '../src/render.mjs';
import {audit} from './reports.mjs';

export const key='safe-secure-home.studio.v1';
export const bufferKey=key+'.editing';
let cache;
let timer;
export function notice(message){
  const status=document.querySelector('#notice');
  status.textContent=message;
  status.hidden=false;
  clearTimeout(timer);
  timer=setTimeout(()=>{status.hidden=true;},5200);
}
export const storageError='Browser storage is full or unavailable. Export a backup and free space before saving again.';
let previous;
export function load(){
  try{
    previous=localStorage.getItem(key);
    if(previous)return readWorkspace(JSON.parse(previous));
  }catch{
    notice('Could not open the local file. Save a backup before restoring a valid copy.');
  }
  const site=seed();
  if(location.origin==='https://readyhomewarranty.com')site.base=location.origin+'/';
  return site;
}
export const state=load();
export function save(action,next=state){
  validate(next);
  if(previous!==localStorage.getItem(key))throw Error('This workspace changed in another tab. Reload to sync before editing.');
  const history=[{action,at:new Date().toISOString()},...next.history].slice(0,45);
  const raw=JSON.stringify({...next,history});
  try{localStorage.setItem(key,raw);}catch{throw Error(storageError);}
  previous=raw;
  Object.assign(state,next,{history});
  cache=null;
}
export function snapshot(){
  if(!cache){
    const files=generate(state);
    cache={files,report:audit(files,state.base,state.media)};
  }
  return cache;
}
export function used(){
  const pages=Object.values(snapshot().files).join('\n');
  return new Set(state.media.filter(m=>pages.includes(m.src)||pages.includes(m.hero||'!absent!')||
    state.pages.some(p=>p.photo===m.id||p.social===m.id||p.blocks.some(b=>b.photo===m.id))).map(m=>m.id));
}
export function preview(frame,data,id='index'){
  const page=data.pages.find(p=>p.id===id);
  const settings={...data,integrations:{...data.integrations,enabled:false}};
  let html=generate(settings,id)[page.slug+'.html'];
  for(const m of data.media)if(m.data)html=html.replaceAll(m.src,m.data);
  frame.setAttribute('sandbox','allow-same-origin');
  frame.setAttribute('title','Static preview of '+page.title);
  // Inert preview shares local fonts, with no trackers, navigation or form submissions.
  html=html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g,'').replace('<head>','<head><base href="'+new URL('../',location.href).href+'">');
  frame.srcdoc=html.replace('<body ', '<body inert ').replace('</head>','<style>*{animation:none!important;transition:none!important}</style></head>');
}
export function download(name,body,type){
  const url=URL.createObjectURL(new Blob([body],{type}));
  const a=document.createElement('a');
  a.href=url;a.download=name;a.click();
  setTimeout(()=>URL.revokeObjectURL(url),15000);
}
export function backup(){
  download('Ready-Home-Warranty-backup-'+new Date().toISOString().replace(/\D/g,'').slice(0,14)+'.json',JSON.stringify(state,null,2),'application/json');
}
export async function restore(file){
  if(!file||file.size>8000000)throw Error('Choose a JSON backup under 8 MB.');
  let next;
  try{next=JSON.parse(await file.text());}catch{throw Error('The selected file is not valid JSON.');}
  next=readWorkspace(next);
  for(const m of next.media)if(m.data){
    const img=new Image();img.src=m.data;
    await img.decode();
    if(img.naturalWidth!==m.width||img.naturalHeight!==m.height||atob(m.data.split(',')[1]).length!==m.bytes)throw Error('Image metadata mismatch.');
  }
  if(!confirm('Restore '+next.pages.length+' pages from this backup? The current workspace will be downloaded first. Tracking and price approvals will be turned off for review.'))return false;
  backup();
  next.integrations.enabled=false;
  next.plans.forEach(p=>{p.approved=false;});
  save('Restored a validated backup',next);
  localStorage.removeItem(bufferKey);
  return true;
}
export async function publish(){
  const {report,files}=snapshot();
  if(report.broken||report.schema)throw Error('Resolve broken links or structured data errors in Site Health before exporting.');
  const data=structuredClone(state);
  const inputs=Object.fromEntries(Object.entries(files).map(([k,v])=>[k,strToU8(v)]));
  const html=Object.values(files).join('\n');
  const include=PUBLIC_FILES.filter(f=>!f.startsWith('assets/images/')||html.includes(f));
  await Promise.all(include.map(async path=>{
    if(data.media.some(m=>m.src===path&&m.data))return;
    const res=await fetch('../'+path,{cache:'no-store'});
    if(!res.ok)throw Error('Missing asset '+path);
    inputs[path]=new Uint8Array(await res.arrayBuffer());
  }));
  for(const m of data.media)if(m.data&&html.includes(m.src))inputs[m.src]=Uint8Array.from(atob(m.data.split(',')[1]),c=>c.charCodeAt(0));
  download('Ready-Home-Warranty-public.zip',zipSync(inputs,{level:4}),'application/zip');
}
