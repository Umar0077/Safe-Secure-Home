import {mkdirSync,copyFileSync,readFileSync,readdirSync,writeFileSync,statSync,existsSync} from 'node:fs';
import {build} from 'esbuild';
import {zipSync,strToU8} from 'fflate';
import {photos,items,steps,plans} from './catalog.mjs';

const read=f=>readFileSync(f,'utf8');
mkdirSync('assets/fonts',{recursive:true});
for(const font of ['dm-sans','manrope','lora']){
  const path='node_modules/@fontsource-variable/'+font;
  const style=font==='lora'?'italic':'normal';
  copyFileSync(path+'/files/'+font+'-latin-wght-'+style+'.woff2','assets/fonts/'+font+'.woff2');
  copyFileSync(path+'/LICENSE','assets/fonts/'+font+'-license.txt');
}
copyFileSync('node_modules/lucide-static/LICENSE','assets/icon-license.txt');
// Reuse the supplied shield in the browser tab. The square view stops before the divider.
const logo=readFileSync('assets/ready-home-warranty.png');
writeFileSync('assets/favicon.svg','<svg xmlns="http://www.w3.org/2000/svg" viewBox="-12 0 203 203"><rect x="-12" width="203" height="203" rx="39" fill="#0c293f"/><image width="600" height="203" href="data:image/png;base64,'+logo.toString('base64')+'"/></svg>\n');
const icons=new Set([...items,...plans].map(i=>i.icon).concat(steps.map(s=>s[0])));
for(const name of 'layout-dashboard panels-top-left file-pen-line newspaper house-plug layers images panel-top search chart-no-axes-combined scan-search inbox palette cable send heart-pulse settings panel-left plus menu x arrow-up-right arrow-right arrow-left chevron-right chevron-down check circle-check circle-alert download upload log-out ellipsis pencil trash-2 copy eye grip-vertical move-up move-down refresh-cw clock-3 globe lock-keyhole shield-check folder-open book-open file-text activity monitor smartphone external-link database-backup save undo-2 list-filter image filter files'.split(' ')) icons.add(name);
for(const file of ['src/ui.mjs','src/slides.mjs','admin/login.mjs',...readdirSync('src/sections').filter(f=>f.endsWith('.mjs')).map(f=>'src/sections/'+f)]){
  for(const [,name] of read(file).matchAll(/['"]([a-z0-9-]+)['"]/g)) if(existsSync('node_modules/lucide-static/icons/'+name+'.svg'))icons.add(name);
}
const symbols=Object.fromEntries([...icons].sort().map(name=>[name,read('node_modules/lucide-static/icons/'+name+'.svg').split('stroke-linejoin="round"')[1].split('>').slice(1).join('>').trim()]));
const library=Object.entries(photos).map(([id,alt])=>{
  const src='assets/images/'+id+'.webp';
  const heroSize=({home:[1774,887],arrival:[1729,910]})[id]||[];
  const wide=['home','kitchen','arrival','living','dusk','laundry-room'].includes(id);
  const [width,height]=wide?[1942,809]:['support','homeowners'].includes(id)?[1200,800]:[900,600];
  const variant=suffix=>{const file=src.replace('.webp',suffix+'.webp');return existsSync(file)?file:'';};
  return {id,alt,src,bytes:statSync(src).size,width,height,category:wide?'Panoramas':['support','homeowners'].includes(id)?'People':'Equipment',data:'',small:variant('-small'),hero:variant('-hero'),heroSmall:variant('-hero-small'),heroSize,smallWidth:wide?1080:640};
});
writeFileSync('src/generated.mjs','// Recreated by src/build.mjs\nexport const symbols = '+JSON.stringify(symbols)+';\nexport const library = '+JSON.stringify(library)+';\n');
const {generate}=await import('./render.mjs');
const {seed}=await import('./model.mjs');
for(const [folder,ext] of [['styles','css'],['scripts','js']]){
  const dir='src/'+folder;
  const parts=readdirSync(dir).filter(f=>f.endsWith('.'+ext)).sort().map(f=>read(dir+'/'+f));
  writeFileSync('assets/site.'+ext,parts.join('\n'));
}
const state=seed();
if(process.env.SITE_URL)state.base=process.env.SITE_URL;
const files=generate(state);
for(const [path,html] of Object.entries(files))writeFileSync(path,html);
const assets=readdirSync('assets',{recursive:true}).map(f=>'assets/'+f.replaceAll('\\','/')).filter(path=>statSync(path).isFile()&&/\.(webp|png|woff2|css|js|svg|txt)$/.test(path));
if(existsSync('admin/app.mjs')){
  const options={entryPoints:{studio:'admin/app.mjs',login:'admin/login.mjs'},bundle:true,format:'iife',target:'es2022'};
  const PUBLIC_FILES=JSON.stringify(assets);
  await build({...options,outdir:'admin',define:{PUBLIC_FILES,HOSTED_STUDIO:'false'}});
  if(process.argv.includes('--hosted-admin')){
    const outdir='test-results/hosted-admin/admin';
    await build({...options,outdir,minify:true,define:{PUBLIC_FILES,HOSTED_STUDIO:'true'}});
    const notice=read('node_modules/@zip.js/zip.js/LICENSE');
    writeFileSync(outdir+'/login.js','/*! '+notice+' */\n'+read(outdir+'/login.js'));
    const adminFiles=['index.html','studio.css','reports.css','visuals.css','login.css','login.js','studio.js'];
    // Serve the page at both /admin and /admin/. Public login files live under
    // /assets so a gateway can block the rest of /admin without breaking the UI.
    for(const name of adminFiles.filter(f=>!f.endsWith('.js'))){
      const input=read('admin/'+name);
      const content=name==='index.html'
        ? input.replace(/(href|src)="((?:studio|reports|visuals|login)\.(?:css|js))"/g,'$1="/assets/admin-login/$2"')
        : input.replaceAll('url(../assets/','url(/assets/');
      writeFileSync(outdir+'/'+name,content);
    }
    const files=Object.fromEntries(adminFiles.map(f=>['admin/'+f,readFileSync(outdir+'/'+f)]));
    writeFileSync('test-results/hosted-admin.zip',zipSync(files,{level:5}));
    console.log('Separate admin bundle built. Require server access control on /admin/studio.js.');
  }
}
const archive=Object.fromEntries(Object.entries(files).map(([name,html])=>[name,strToU8(html)]));
for(const path of assets)archive[path]=readFileSync(path);
writeFileSync('Ready-Home-Warranty-Website.zip',zipSync(archive,{level:5}));
console.log('Built',state.pages.length,'public pages and a static ZIP.');
