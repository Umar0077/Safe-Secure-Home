/* global HOSTED_STUDIO */
export const hosted=HOSTED_STUDIO;
const local=['localhost','127.0.0.1','[::1]'].includes(location.hostname);
export const browserWorkspace=hosted&&!local&&location.protocol==='http:'&&location.port==='8085';
export const serverAccess=hosted&&(location.protocol==='https:'||
  (location.protocol==='http:'&&local&&location.port==='8085'));
export const allowedOrigin=window.top===window&&(hosted?(serverAccess||browserWorkspace):local);

// A tab-local flag is used only for the offline demo.
const sessionKey='ready-home-warranty.admin.demo';

export function hasDemoSession(){
  try{return sessionStorage.getItem(sessionKey)==='active';}
  catch{return false;}
}

export function startDemoSession(){
  sessionStorage.setItem(sessionKey,'active');
  location.reload();
}

export function signOut(){
  if(!hosted)sessionStorage.removeItem(sessionKey);
  history.replaceState(null,'',location.pathname);
  location.reload();
}
