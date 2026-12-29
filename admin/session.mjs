// A tab-local demo flag only. The public demo credentials are never stored.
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
  sessionStorage.removeItem(sessionKey);
  history.replaceState(null,'',location.pathname);
  location.reload();
}
