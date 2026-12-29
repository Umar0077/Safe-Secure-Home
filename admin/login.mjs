import '../src/scripts/carousel.js';
import {slides} from '../src/slides.mjs';
import {library} from '../src/generated.mjs';
import {icon} from '../src/ui.mjs';
import {allowedOrigin,hosted,hasDemoSession,startDemoSession} from './session.mjs';

// Displayed on the page for a local walkthrough. No real accounts are used.
const demo=hosted?null:{email:'admin@safesecurehome.test',password:'HomeDemo!26'};
const shell=document.querySelector('#shell');

function background(){
  return slides.map(([name],i)=>{
    const photo=library.find(item=>item.id===name);
    const full=photo.hero||photo.src;
    const small=photo.heroSmall||photo.small;
    const compact=name==='home'?'../assets/images/home-hero-compact.webp 840w, ':'';
    return `<img class="hero-${name}${i?'':' active'}" src="../${full}" alt=""
      srcset="${compact}../${small} 1080w, ../${full} ${photo.heroSize[0]||photo.width}w" sizes="100vw"
      ${i?'loading="lazy" decoding="async" fetchpriority="low"':'fetchpriority="high"'}>`;
  }).join('');
}

// The server checks this request. A browser flag or a copy of the local demo
// cannot authorize it. Discard the password and the temporary script URL.
async function openHostedStudio(email,password){
  if(!allowedOrigin)throw new Error('A secure connection is required.');
  const response=await fetch('/admin/studio.js',{
    headers:{Authorization:'Basic '+btoa(email+':'+password)},
    cache:'no-store',credentials:'omit',mode:'same-origin',redirect:'error'
  });
  if(response.status===401)return false;
  if(!response.ok||!/^(application|text)\/javascript\b/i.test(response.headers.get('Content-Type')||'')){
    throw new Error('Admin Studio is unavailable.');
  }
  const url=URL.createObjectURL(await response.blob());
  const script=document.createElement('script');
  try{
    await new Promise((resolve,reject)=>{
      script.onload=resolve;
      script.onerror=reject;
      script.src=url;
      document.head.append(script);
    });
    if(!document.querySelector('#work'))throw new Error('Failed to open the editor.');
    document.body.classList.remove('sign-in');
    document.querySelector('.skip').hidden=false;
    return true;
  }finally{
    URL.revokeObjectURL(url);
    script.remove();
  }
}

function showLogin(){
  const privateEntry=hosted&&!allowedOrigin;
  document.body.classList.add('sign-in');
  shell.innerHTML=`<main class="hero login-screen" data-delay="3000">
    <div class="hero-photos" aria-hidden="true">${background()}</div>
    <div class="login-top">
      <a href="../" class="login-logo"><img src="../assets/safe-secure-home.webp" width="900" height="300" alt="Safe Secure Home"></a>
      <a href="../" class="login-back">${icon('arrow-left',18)} Back to website</a>
    </div>
    <div class="login-layout">
      <div class="login-stories" aria-live="off">
        ${slides.map(([,symbol,category,title,emphasis],i)=>`<div class="story${i?'':' active'}" aria-hidden="${i!==0}">
          <div class="scene-label">${icon(symbol,21)} ${category}</div>
          <p>${title} <em>${emphasis}</em></p>
        </div>`).join('')}
      </div>
      <form id="admin-login" class="hero-form" autocomplete="off" aria-labelledby="login-heading" novalidate>
        <div class="login-label">${icon('shield-check',20)} Admin Studio</div>
        <h1 id="login-heading">Welcome back</h1>
        ${privateEntry?`<p>Sign in to manage Safe Secure Home.</p>
        <div class="login-connection">
          ${icon('lock-keyhole',21)}
          <div><strong>Private connection required</strong>
          <p>Open your SSH connection on this computer before signing in. This public page uses HTTP and cannot protect your password.</p></div>
        </div>
        <a class="login-submit" href="http://127.0.0.1:8085/admin/" rel="noreferrer">Open private sign-in ${icon('arrow-right',20)}</a>
        <p class="login-note">The sign-in page opens on this computer at port 8085.</p>`:`
        <p>Sign in to manage Safe Secure Home.</p>
        <div class="login-field">
          <label for="admin-email">Email address</label>
          <div>${icon('mail',19)}<input id="admin-email" type="email" autocomplete="${hosted?'username':'off'}" autocapitalize="none" spellcheck="false" required placeholder="${hosted?'Email address':'Demo email'}"></div>
        </div>
        <div class="login-field">
          <label for="admin-password">Password</label>
          <div>${icon('lock-keyhole',19)}<input id="admin-password" type="password" autocomplete="${hosted?'current-password':'off'}" required placeholder="${hosted?'Password':'Demo password'}">
            <button type="button" id="password-view" aria-label="Show password" aria-controls="admin-password">${icon('eye',20)}</button>
          </div>
        </div>
        <p id="login-error" role="alert"></p>
        <button type="submit" class="login-submit">Sign in ${icon('arrow-right',20)}</button>
        ${hosted?'<p class="login-note">Edits are saved in this browser. Sign in again after refreshing.</p>':`<div class="login-sample">
          <div><strong>Demo credentials</strong><button id="fill-demo" type="button">Fill in details ${icon('arrow-up-right',15)}</button></div>
          <dl><dt>Email</dt><dd>${demo.email}</dd><dt>Password</dt><dd>${demo.password}</dd></dl>
        </div>
        <p class="login-note">Local demo only. Use the sample account above.</p>`}
        `}
      </form>
    </div>
  </main>`;
  if(privateEntry)return;
  const form=document.querySelector('#admin-login');
  const email=form.querySelector('#admin-email');
  const password=form.querySelector('#admin-password');
  const error=form.querySelector('#login-error');
  const view=form.querySelector('#password-view');
  function clearError(){
    error.textContent='';
    for(const input of [email,password]){
      input.removeAttribute('aria-invalid');
      input.removeAttribute('aria-describedby');
    }
  }
  function invalid(input,message){
    error.textContent=message;
    input.setAttribute('aria-invalid','true');
    input.setAttribute('aria-describedby',error.id);
    input.focus();
  }
  form.addEventListener('input',clearError);
  view.onclick=()=>{
    const reveal=password.type==='password';
    password.type=reveal?'text':'password';
    view.setAttribute('aria-label',reveal?'Hide password':'Show password');
    view.innerHTML=icon(reveal?'eye-off':'eye',20);
  };
  if(!hosted)form.querySelector('#fill-demo').onclick=()=>{
    clearError();
    email.value=demo.email;
    password.value=demo.password;
    form.querySelector('[type=submit]').focus();
  };
  form.onsubmit=async event=>{
    event.preventDefault();
    clearError();
    if(!email.validity.valid)return invalid(email,'Enter a valid email address.');
    if(!password.value)return invalid(password,'Enter your password.');
    if(hosted){
      const submit=form.querySelector('[type=submit]');
      if(submit.disabled)return;
      submit.disabled=true;
      submit.textContent='Signing in…';
      try{
        const result=openHostedStudio(email.value.trim().toLowerCase(),password.value);
        password.value='';
        if(!await result)invalid(password,'Check your email address and password.');
      }catch{
        error.textContent='Could not open Admin Studio. Please try again.';
      }finally{
        submit.disabled=false;
        submit.innerHTML='Sign in '+icon('arrow-right',20);
      }
      return;
    }
    if(email.value.trim().toLowerCase()!==demo.email||password.value!==demo.password){
      password.value='';
      return invalid(email.value.trim().toLowerCase()!==demo.email?email:password,'Use the demo email and password shown below.');
    }
    try{
      form.reset();
      startDemoSession();
    }catch{
      error.textContent='Allow browser storage to open the local demo.';
    }
  };
  window.addEventListener('pagehide',()=>form.reset());
}

if(!allowedOrigin&&(!hosted||window.top!==window||location.protocol!=='http:')){
  shell.textContent=hosted?'Open Admin Studio using its secure HTTPS address.':'Admin Studio is available on the local preview. Open http://localhost:3000/admin/ on your computer.';
}else if(!hosted&&hasDemoSession()){
  document.querySelector('.skip').hidden=false;
  const script=document.createElement('script');
  script.src='studio.js';
  script.onerror=()=>{shell.textContent='Could not load Admin Studio. Please refresh the page.';};
  document.head.append(script);
}else{
  showLogin();
}
