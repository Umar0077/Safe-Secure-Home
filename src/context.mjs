import {items as catalog, plans as samples, pages} from './catalog.mjs';
import {policies} from './sections/policies.mjs';
export const esc = value => String(value ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const json = value => JSON.stringify(value).replaceAll('<','\\u003c');
export const keys = ['air-conditioning','heating','plumbing','electrical','water-heaters','refrigerators','ovens-ranges','dishwashers','microwaves','clothes-washers','clothes-dryers'];
export const policyIds = policies.map(p=>p.id);
export const core = {
  ...pages,
  guides:['Coverage Guides','Home System & Appliance Coverage Guides | Ready Home Warranty','Explore equipment by room and compare repair concerns, possible exclusions and questions about service.'],
  resources:['Resources','Homeowner Learning Center | Ready Home Warranty','Find practical articles about comparing home warranties, requesting service, maintaining equipment and planning for repairs.'],
  ...Object.fromEntries(policies.map(({id,title,description})=>[id,[title,title+' | Ready Home Warranty',description]]))
};
export const context = {};
export function configure(state) {
  const list = state.pages.filter(p=>p.status==='published');
  Object.assign(context,{state,list, find:id=>list.find(p=>p.id===id),media:id=>state.media.find(m=>m.id===id)});
  context.plans = state.plans.map(plan=>({...plan, name:esc(plan.name),focus:esc(plan.focus),description:esc(plan.description)}));
  context.items = catalog.map((c,i)=>({...c,key:keys[i],photo:context.find(keys[i])?.photo||c.photo}));
}
export const planSeed = samples.map((plan,i)=>({...plan,id:plan.name.toLowerCase(),includes:keys.filter((k,j)=>catalog[j].level<=i),optional:'',monthly:'',annual:'',fee:'',approved:false,disclaimer:'Illustrative plan. Subject to the applicable service contract.'}));
