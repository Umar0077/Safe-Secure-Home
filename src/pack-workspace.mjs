import {readFileSync,writeFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {zipSync,unzipSync} from 'fflate';
import {ZipWriter,Uint8ArrayReader,Uint8ArrayWriter} from '@zip.js/zip.js';

// Use a separate, high-entropy password for this browser-only copy.
// Never include website or server credentials in the JavaScript or URL.
export async function packWorkspace(email,password,studio){
  const writer=new ZipWriter(new Uint8ArrayWriter(),{useWebWorkers:false});
  const content=Buffer.concat([Buffer.from(email.trim().toLowerCase()+'\n'),studio]);
  await writer.add('workspace',new Uint8ArrayReader(content),{
    password,encryptionStrength:3,level:0
  });
  return writer.close();
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [email,password]=readFileSync(0,'utf8').split(/\r?\n/);
  if(!/^\S+@\S+\.\S+$/.test(email)||!password||password.length<20){
    throw new Error('Provide the public Studio email and a new random password on separate lines.');
  }
  const archive='test-results/hosted-admin.zip';
  const files=unzipSync(readFileSync(archive));
  const secured=await packWorkspace(email,password,files['admin/studio.js']);
  files['admin/workspace.zip']=secured;
  writeFileSync('test-results/hosted-admin/admin/workspace.zip',secured);
  writeFileSync(archive,zipSync(files,{level:5}));
  console.log('Prepared the browser-only workspace in the separate hosted admin archive.');
}
