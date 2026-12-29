import {ZipReader,Uint8ArrayReader,Uint8ArrayWriter} from '@zip.js/zip.js/lib/zip-core-native.js';

// Public HTTP serves only a static, password-protected copy. No login details
// are submitted to this server or included in browser storage.
export async function unlockWorkspace(email,password){
  const response=await fetch('/assets/admin-login/workspace.zip',{
    credentials:'omit',mode:'same-origin',redirect:'error',cache:'no-store'
  });
  if(!response.ok)throw new Error('Workspace unavailable');
  const zip=new ZipReader(new Uint8ArrayReader(new Uint8Array(await response.arrayBuffer())),{useWebWorkers:false});
  try{
    const [entry]=await zip.getEntries();
    if(!entry?.encrypted||entry.filename!=='workspace'||entry.uncompressedSize>4000000){
      throw new Error('Unexpected workspace');
    }
    let data;
    try{
      data=await entry.getData(new Uint8ArrayWriter(),{password,checkSignature:true});
    }catch{
      return null;
    }
    const end=data.indexOf(10);
    if(end<1||new TextDecoder().decode(data.subarray(0,end))!==email)return null;
    return new Blob([data.subarray(end+1)],{type:'application/javascript'});
  }finally{
    await zip.close();
  }
}
