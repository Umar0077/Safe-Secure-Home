/* global HOSTED_STUDIO */
// Only the separate hosted build can run off localhost. Its editor bundle must
// be behind the web server's access check, never in the public static archive.
export const hosted=HOSTED_STUDIO;
const local=['localhost','127.0.0.1','[::1]'].includes(location.hostname);
// The hosted editor is available through HTTPS or an SSH loopback forward.
// Nginx independently restricts the editor file and checks the account.
export const allowedOrigin=window.top===window && (hosted
  ? (location.protocol==='https:' || (location.protocol==='http:' && local && location.port==='8085'))
  : local);

// A tab-local flag is used only for the offline demo.
const sessionKey='safe-secure-home.admin.demo';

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
