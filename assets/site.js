// Both the public home page and the demo login mount the same slideshow.
document.addEventListener('DOMContentLoaded', () => {
  const hero = document.querySelector('.hero');
  if (!hero) return;
  const stories = hero.querySelectorAll('.story');
  const photos = hero.querySelectorAll('.hero-photos img');
  const form = hero.querySelector('.hero-form');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const interval = Number(hero.dataset.delay) || 3000;
  let current = 0;
  let timer;
  let inView = true;
  let preload;

  function schedule() {
    clearTimeout(timer);
    clearTimeout(preload);
    if (!hero.isConnected || motion.matches || !inView || document.hidden || form.matches(':focus-within') || document.querySelector('dialog[open]')) return;
    // Let the first photograph and fonts load before decoding the upcoming scene.
    preload = setTimeout(() => {
      const incoming=photos[(current+1)%photos.length];
      incoming.classList.add('warm');
      incoming.decode().catch(()=>{});
    }, Math.min(interval / 2, 1450));
    timer = setTimeout(advance, interval);
  }

  function advance() {
    const next = (current + 1) % photos.length;
    const nextPhoto=photos[next];
    if (!nextPhoto.complete || !nextPhoto.naturalWidth) {
      nextPhoto.classList.add('waiting');
      nextPhoto.addEventListener('load',()=>nextPhoto.classList.remove('waiting'),{once:true});
    }
    // Leave the last image behind the incoming one so the crossfade never dips to black.
    photos.forEach((photo, i) => {
      photo.classList.remove('warm');
      photo.classList.toggle('previous', i === current);
      photo.classList.toggle('active', i === next);
      stories[i].classList.toggle('active', i === next);
      stories[i].setAttribute('aria-hidden', String(i !== next));
    });
    current = next;
    schedule();
  }

  motion.addEventListener('change', schedule);
  form.addEventListener('focusin', schedule);
  form.addEventListener('focusout', () => queueMicrotask(schedule));
  document.addEventListener('visibilitychange', schedule);
  document.querySelectorAll('dialog').forEach(dialog => dialog.addEventListener('toggle', schedule));
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting !== inView) {
        inView = entry.isIntersecting;
        schedule();
      }
    }).observe(hero);
  }
  schedule();
});

'use strict';

const $ = (selector, root = document) => root.querySelector(selector);
const all = (selector, root = document) => [...root.querySelectorAll(selector)];

function setupNavigation() {
  const header = $('.header');
  const drawer = $('#mobile-menu');
  const nav = $('.desktop-links');
  function checkFit(){
    header.classList.remove('nav-compact');
    if (!nav.offsetWidth) return;
    const actions=$('.nav-actions',header);
    const bar=$('.nav-wrap',header);
    if (actions.getBoundingClientRect().right>bar.getBoundingClientRect().right-12) {
      header.classList.add('nav-compact');
    }
  }
  document.fonts.ready.then(checkFit);
  window.addEventListener('resize',checkFit,{passive:true});
  const menu = $('#plan-menu') || document.createElement('div');
  const toggle = $('.disclose') || document.createElement('button');
  function setMenu(open) {
    menu.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
  }
  const updateHeader = () => header.classList.toggle('scrolled', scrollY > 12);
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });
  $('.menu-toggle').addEventListener('click', () => drawer.showModal());
  toggle.addEventListener('click', () => setMenu(menu.hidden));
  document.addEventListener('click', e => {
    if (!e.target.closest('.disclose')) setMenu(false);
  });
  document.addEventListener('focusin', e => {
    if (!e.target.closest('.plan-nav')) setMenu(false);
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !menu.hidden) {
      setMenu(false);
      toggle.focus();
    }
  });
  matchMedia('(min-width:1041px)').addEventListener('change', () => {
    setMenu(false);
    drawer.close();
  });
  all('dialog').forEach(dialog => {
    dialog.addEventListener('click', e => {
      if (e.target.closest('[data-close],a')) dialog.close();
      if (e.target !== dialog) return;
      const {left,right,top,bottom} = dialog.getBoundingClientRect();
      if (e.clientX < left || e.clientX > right || e.clientY < top || e.clientY > bottom) dialog.close();
    });
  });
  $('[data-info="access"]').addEventListener('click', () => $('.info-dialog').showModal());
}

function setupQuote() {
  const dialog = $('.quote-dialog');
  const form = $('#quote');
  const zip = $('#quote-zip');
  const stages = all('.stage',form);
  const next = $('.next',form);
  const back = $('.back',form);
  const title = $('#quote-heading');
  const titles = ['Where is your home?', 'What fits your home?', 'Your sample selection'];
  const intro = $('.intro',form);
  const descriptions = [
    intro.textContent,
    'Choose a property type and a sample plan. Nothing will be sent.',
    'Demo complete. Nothing was sent or saved. This is a preview of your choices, without a price or eligibility check.'
  ];
  let step = 0;
  function changeStep(index) {
    step = index;
    $('.progress span',dialog).style.width = (step + 1) / stages.length * 100 + '%';
    stages.forEach((stage,i) => {stage.hidden = i !== step;});
    title.textContent = titles[step];
    intro.textContent = descriptions[step];
    back.hidden = step === 0;
    next.hidden = step === 2;
    $('.finish',form).hidden = step !== 2;
    $('span',next).textContent = step === 0 ? 'Continue' : 'Preview Selection';
    if (step === 2) {
      const choice = $('input:checked',form);
      $('.finish',form).href = $('.finish',form).getAttribute('href').split('#')[0]+'#compare-' + choice.dataset.key;
      const values = [zip.value, $('#property').value, choice.value];
      all('.summary dd',form).forEach((cell,i) => {cell.textContent = values[i];});
      const focus = $('small', choice.closest('label')).textContent;
      $('.quote-focus').textContent = 'Coverage focus — ' + focus + '. Compare the item lists and check contract limits, fees and exclusions before choosing a plan.';
    }
    dialog.scrollTop = 0;
    if (!dialog.open) dialog.showModal();
    (step === 0 ? zip : title).focus({preventScroll:true});
  }
  function clear() {
    zip.removeAttribute('aria-invalid');
    $('#quote-error').textContent = '';
  }
  zip.addEventListener('input', clear);
  function valid() {
    if (/^\d{5}$/.test(zip.value) && zip.value !== '00000') return true;
    zip.setAttribute('aria-invalid','true');
    $('#quote-error').textContent = 'Enter a five-digit ZIP code, such as 02108.';
    zip.focus();
    return false;
  }
  all('[data-quote]').forEach(button => button.addEventListener('click', () => {
    $('#mobile-menu').close();
    const plan = all('.option input').find(option => option.value === button.dataset.quote);
    if (plan) plan.checked = true;
    clear();
    changeStep(0);
  }));
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (step === 0 && !valid()) return;
    if (step < 2) changeStep(step + 1);
  });
  back.addEventListener('click', () => changeStep(step - 1));
  dialog.addEventListener('close', () => {form.reset();});
}

function setupCatalog() {
  all('[data-period]').forEach(btn=>btn.addEventListener('click',()=>{
    all('[data-period]').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
    all('[data-rate]').forEach(price=>{price.hidden=price.dataset.rate!==btn.dataset.period;});
  }));
  const dialog = $('.item-dialog');
  if (!dialog) return;
  const items = JSON.parse($('#catalog').textContent);
  const columns = all('.plan-highlight');
  if (columns.length) {
    const highlight = index => {
      columns.forEach((button,i) => button.setAttribute('aria-pressed',String(i === index)));
      all('.comparison tbody tr').forEach(row => {
        all('td',row).forEach((cell,i) => cell.classList.toggle('highlight', i === index));
      });
    };
    const readPlan = () => highlight(columns.findIndex(button => '#compare-' + button.dataset.plan === location.hash));
    columns.forEach((button,i) => button.addEventListener('click', () => {
      highlight(button.getAttribute('aria-pressed') === 'true' ? -1 : i);
    }));
    readPlan();
    window.addEventListener('hashchange', readPlan);
  }
  const groups = all('[data-group]');
  groups.forEach((button,index) => button.addEventListener('click', () => {
    groups.forEach((b,i) => b.setAttribute('aria-pressed',String(index === i)));
    all('.item-group').forEach((el,i) => {el.hidden = i !== index;});
    all('.scene').forEach((el,i) => {
      if (el.classList.contains('active') && i !== index) {
        el.classList.add('leaving');
        setTimeout(()=>el.classList.remove('leaving'),720);
      }
      el.classList.toggle('active',i === index);
    });
  }));
  all('[data-item]').forEach(button => button.addEventListener('click', () => {
    const item = items[button.dataset.item];
    const image = new Image();
    image.src = item.image;
    const guide = $('[data-guide]',dialog);
    guide.hidden = !item.url;
    if (item.url) guide.href = item.url+'.html';
    $('.inclusion',dialog).textContent = item.names.length?'Sample plans with this item — '+item.names.join(', '):'Outside the sample plans.';
    image.alt = '';
    $('.item-image').replaceChildren(image);
    $('#item-name').textContent = item.name;
    $('.example',dialog).textContent = item.example;
    $('.check',dialog).textContent = item.check;
    dialog.showModal();
    dialog.scrollTop = 0;
  }));
}

function setupFaqs() {
  const search = $('.faq-intro .search input');
  if (!search) return;
  const filters = all('[data-topic-filter]');
  const answers = all('#faq-list .answer');
  function filter(topic) {
    const query = search.value.trim().toLowerCase();
    filters.forEach(button => button.setAttribute('aria-pressed',String(button.dataset.topicFilter === topic)));
    let count = 0;
    answers.forEach(answer => {
      answer.hidden = (topic !== 'All' && answer.dataset.topic !== topic) || !answer.textContent.toLowerCase().includes(query);
      if (answer.hidden) answer.open = false;
      else count++;
    });
    $('#faq-list [role=status]').textContent = count === 1 ? '1 matching question' : count + ' matching questions';
    $('.no-results').hidden = count !== 0;
  }
  filters.forEach(button => button.addEventListener('click', () => filter(button.dataset.topicFilter)));
  search.addEventListener('input', () => filter($('[data-topic-filter][aria-pressed=true]').dataset.topicFilter));
  $('.no-results button').addEventListener('click', () => {
    search.value = '';
    filter('All');
    search.focus();
  });
}

function setupContact() {
  const form = $('#contact-form');
  if (!form) return;
  const preview = $('#preview');
  const fields = all('input,select,textarea',form);
  $('#message').addEventListener('input', e => {
    const value = e.target.value.trim();
    e.target.setCustomValidity(value ? '' : 'Please enter a message.');
  });
  form.addEventListener('submit', e => {
    e.preventDefault();
    all('dd',preview).forEach((dd,i) => {dd.textContent = fields[i].value.trim();});
    form.hidden = true;
    preview.hidden = false;
    $('h2',preview).focus();
    preview.scrollIntoView({block:'start'});
  });
  function edit(clear) {
    if (clear) form.reset();
    all('dd',preview).forEach(dd => {dd.textContent = '';});
    preview.hidden = true;
    form.hidden = false;
    fields[0].focus();
    form.scrollIntoView({block:'start'});
  }
  $('[data-edit]').addEventListener('click', () => edit(false));
  $('[data-reset]').addEventListener('click', () => edit(true));
}

setupNavigation();
setupQuote();
setupCatalog();
setupFaqs();
setupContact();

;document.querySelectorAll('.quote-request').forEach(form=>{
  const prefix=form.dataset.prefix;
  const $=s=>form.querySelector(s);
  const all=s=>[...form.querySelectorAll(s)];
  const byId=id=>$('#'+prefix+'-'+id);
  const value=id=>byId(id).value.trim();
  const stages=all('.rq-step');
  const track=all('.rq-track li');
  const error=$('.rq-error');
  const review=$('.rq-review');
  const sample=$('[data-sample]');
  const picks=()=>all('.rq-picks input:checked').map(c=>c.value);
  const zip=byId('zip');
  let current=0;
  function clear(){
    error.textContent='';
    all('[aria-invalid]').forEach(f=>{
      f.removeAttribute('aria-invalid');
      f.removeAttribute('aria-describedby');
    });
  }
  function fail(field,message){
    field.setAttribute('aria-invalid','true');
    field.setAttribute('aria-describedby',error.id);
    error.textContent=message;
    field.focus();
    return false;
  }
  function valid(){
    clear();
    const fields=stages[current].querySelectorAll('input,select');
    if(current===2&&!picks().length)return fail(fields[0],'Select at least one area to explore.');
    if(current===3&&!$('.rq-plans input:checked'))return fail(fields[0],'Choose a sample plan to continue.');
    for(const el of fields){
      if(el.type==='radio'||el.type==='checkbox')continue;
      if(el===zip&&(!/^\d{5}$/.test(el.value)||el.value==='00000'))return fail(el,'Enter a five-digit ZIP code, such as 02108.');
      if(el.required&&!el.value.trim())return fail(el,'Complete the '+el.labels[0].firstChild.textContent.trim().toLowerCase()+' field.');
      if(el.type==='email'&&(!el.validity.valid||!/\S+@\S+\.\S+/.test(el.value)))return fail(el,'Enter a sample email address, such as alex@example.com.');
      if(el.type==='tel'&&(!/^[+()\d.\s-]+$/.test(el.value)||!/^1?\d{10}$/.test(el.value.replace(/\D/g,''))))return fail(el,'Use a 10-digit US phone number, such as (202) 555-0143.');
    }
    return true;
  }
  function show(step,focus=true){
    clear();
    current=step;
    const done=step===stages.length;
    stages.forEach((s,i)=>{s.hidden=i!==step;});
    track.forEach((li,i)=>{
      li.classList.toggle('done',i<step);
      if(i===step)li.setAttribute('aria-current','step');
      else li.removeAttribute('aria-current');
    });
    $('.rq-header strong').textContent=done?'Request preview':'Step '+(step+1)+' of '+stages.length;
    sample.hidden=done;
    $('.rq-actions').hidden=done;
    $('[data-return]').hidden=!step;
    $('[type=submit] span').textContent=step===4?'Preview request':'Continue';
    review.hidden=!done;
    if(done){
      const plan=$('.rq-plans input:checked');
      const name=plan.closest('label').querySelector('span').firstChild.textContent.trim();
      const fields=[[value('address'),value('state'),value('zip')].filter(Boolean).join(', '),
        value('type')+' · '+value('role'),picks().join(', '),name,
        value('first')+' '+value('last')+' · '+value('email')+' · '+value('phone')];
      all('.rq-review dd').forEach((dd,i)=>{dd.textContent=fields[i];});
      const link=review.querySelector('a');
      link.hash='compare-'+plan.value;
    }else all('.rq-review dd').forEach(dd=>{dd.textContent='';});
    if(focus){
      (done?review:stages[step]).querySelector('h3').focus({preventScroll:true});
      const rect=form.getBoundingClientRect();
      const nav=document.querySelector('.header').getBoundingClientRect();
      if(rect.top<nav.bottom+8||rect.bottom>innerHeight)form.scrollIntoView({block:'start'});
    }
  }
  form.addEventListener('submit',e=>{
    e.preventDefault();
    if(current<stages.length&&valid())show(current+1);
  });
  form.addEventListener('input',clear);
  $('[data-return]').onclick=()=>show(current-1);
  $('[data-clear]').onclick=()=>{form.reset();show(0);};
  $('[data-correct]').onclick=()=>show(0);
  sample.onclick=()=>{
    const fields={zip:'02108',state:'Massachusetts',address:'123 Example Lane',type:'Single-family home',role:'I own this home',first:'Alex',last:'Taylor',email:'alex@example.com',phone:'(202) 555-0143'};
    for (const [id,v] of Object.entries(fields))byId(id).value=v;
    all('.rq-picks input').forEach((box,i)=>{box.checked=i===0||i===3;});
    all('.rq-plans input')[1].checked=true;
    clear();
    $('.rq-header strong').textContent='Step '+(current+1)+' of 5 · Sample filled';
    $('[type=submit]').focus();
  };
  window.addEventListener('pagehide',()=>{form.reset();show(0,false);});

  // The footer and quick dialog lead to the longer form below the FAQs.
  if(form.id!=='quote-form')return;
  document.querySelectorAll('[data-full-quote]').forEach(link=>link.addEventListener('click',e=>{
    e.preventDefault();
    if(link.closest('dialog')){
      const quick=document.querySelector('#quote-zip').value;
      if(quick)zip.value=quick;
      byId('type').value=document.querySelector('#property').value;
      const plan=document.querySelector('#quote input[name="plan"]:checked')?.dataset.key;
      if(plan)all('.rq-plans input').forEach(p=>{p.checked=p.value===plan;});
      show(0,false);
    }
    form.scrollIntoView({block:'start'});
    form.querySelector('.rq-step:not([hidden]) h3,.rq-review:not([hidden]) h3').focus({preventScroll:true});
  }));
});

(() => {
  const library = document.querySelector('#library');
  if (library) {
    const input = document.querySelector('.library-top input');
    const cards = [...library.querySelectorAll('.read-card')];
    const filters = [...library.querySelectorAll('[data-topic-choice]')];
    const unit = cards[0]?.hasAttribute('data-guide') ? 'guide' : 'article';
    let topic = 'All';
    const norm = text => text.toLowerCase().replace(/[-&]/g,' ');
    function show() {
      let n=0;
      const terms=norm(input.value.trim()).split(/\s+/);
      for(const card of cards){
        const text=norm(card.textContent+' '+card.dataset.tags);
        card.hidden=(topic!=='All'&&card.dataset.category!==topic)||!terms.every(term=>text.includes(term));
        if(!card.hidden)n++;
      }
      filters.forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.topicChoice===topic)));
      library.querySelector('[role=status]').textContent=n+' '+unit+(n===1?'':'s');
      library.querySelector('.no-results').hidden=n>0;
    }
    filters.forEach(b=>b.addEventListener('click',()=>{topic=b.dataset.topicChoice;show();}));
    input.addEventListener('input',show);
    library.querySelector('.no-results button').addEventListener('click',()=>{
      input.value=''; topic='All'; show(); input.focus();
    });
  }
  const bar=document.querySelector('.reading-progress');
  if(bar){
    const body=document.querySelector('.reading-body');
    const update=()=>{
      const {top,height}=body.getBoundingClientRect();
      bar.style.transform='scaleX('+Math.max(0,Math.min(1,(innerHeight-top)/height))+')';
    };
    update();
    window.addEventListener('scroll',update,{passive:true});
    window.addEventListener('resize',update);
    document.querySelector('[data-print]').addEventListener('click',()=>window.print());
  }
  if(matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches && document.body.dataset.motion!=='quiet'){
    document.querySelectorAll('.callout .button,.nav-actions>.button').forEach(b=>{
      b.addEventListener('pointermove',event=>{
        const r=b.getBoundingClientRect();
        b.style.translate=((event.clientX-r.left)/r.width-.5)*7+'px '+((event.clientY-r.top)/r.height-.5)*5+'px';
      });
      b.addEventListener('pointerleave',()=>{b.style.translate='';});
    });
  }
})();

;(() => {
  'use strict';
  const node = document.getElementById('hw-analytics');
  if (!node || window.top !== window || !/^https?:$/.test(location.protocol) ||
      navigator.globalPrivacyControl || document.getElementById('hw-consent')) return;

  const { measurement, events, remember } = JSON.parse(node.textContent);
  if (!/^G-[A-Z0-9]{6,20}$/.test(measurement) || !Array.isArray(events) || !events.length) return;

  const key = 'hw-consent-v1-' + measurement;
  const scope = events.join('.');
  const disableKey = 'ga-disable-' + measurement;
  if (window[disableKey]) return;
  const storage = () => remember ? localStorage : sessionStorage;
  const lifetime = 90 * 24 * 60 * 60 * 1000;
  const sent = new Set();
  let loaded = false;
  let allowed = false;

  // Never forward form fields, link labels, arbitrary URLs, queries or referrers.
  const canonical = document.querySelector('link[rel="canonical"]')?.href;
  const page = new URL(canonical || '/', location.origin);
  const path = page.origin === location.origin && /^\/[a-z0-9/_-]*(?:\.html)?$/i.test(page.pathname)
    ? page.pathname : '/';
  const pageData = {
    page_location: location.origin + path,
    page_title: path.endsWith('/') ? 'Home' : path.replace(/\.html$/, '').split('/').pop(),
    page_referrer: ''
  };

  function tag() { window.dataLayer.push(arguments); }

  function send(event, once = false) {
    if (!allowed || !events.includes(event) || (once && sent.has(event))) return;
    sent.add(event);
    tag('event', event, { ...pageData, send_to: measurement });
  }

  function update(granted) {
    if (granted === allowed) return;
    allowed = granted;
    window[disableKey] = !granted;
    const consent = {
      ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied',
      analytics_storage: granted ? 'granted' : 'denied'
    };
    if (loaded) {
      tag('consent', 'update', consent);
      return;
    }
    if (!granted) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    tag('consent', 'default', { ...consent, analytics_storage: 'denied' });
    tag('consent', 'update', consent);
    tag('js', new Date());
    tag('config', measurement, {
      ...pageData, send_page_view: false, allow_google_signals: false,
      allow_ad_personalization_signals: false
    });
    send('page_view', true);
    const script = document.createElement('script');
    script.async = true;
    script.referrerPolicy = 'no-referrer';
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurement;
    document.head.append(script);
  }

  // A first-party opt-in is required. Denying consent never loads the Google tag.
  const prompt = document.createElement('section');
  prompt.id = 'hw-consent';
  prompt.setAttribute('aria-labelledby', 'hw-consent-title');
  prompt.innerHTML = `<div><h2 id="hw-consent-title">Allow analytics cookies?</h2>
    <p>Google Analytics can measure page visits and how you use this site. We leave out your form entries. Change your choice in the footer anytime.</p>
    </div><div><button type="button" data-consent="no">Decline</button>
    <button type="button" data-consent="yes">Allow</button></div>`;
  document.body.append(prompt);
  const manage = document.createElement('button');
  let trigger;
  manage.type = 'button';
  manage.textContent = 'Analytics preferences';
  (document.querySelector('.fine-print > div') || document.body).append(manage);
  for (const button of [manage, ...document.querySelectorAll('[data-analytics-preferences]')]) {
    button.hidden = false;
    button.setAttribute('aria-controls', prompt.id);
    button.addEventListener('click', () => {
      trigger = button;
      prompt.hidden = false;
      prompt.querySelector('button').focus({ preventScroll: true });
    });
  }
  prompt.addEventListener('click', e => {
    const decision = e.target.closest('[data-consent]')?.dataset.consent;
    if (!decision) return;
    prompt.hidden = true;
    update(decision === 'yes');
    try {
      storage().setItem(key, JSON.stringify({ decision, scope, expires: Date.now() + lifetime }));
    } catch { /* The choice remains in memory if storage is unavailable. */ }
    trigger?.focus({ preventScroll: true });
    trigger = null;
  });

  function restore() {
    let choice;
    try {
      choice = JSON.parse(storage().getItem(key));
    } catch { /* Ask on each page when storage is unavailable. */ }
    const valid = choice?.expires > Date.now() &&
      (choice.decision === 'no' || (choice.decision === 'yes' && choice.scope === scope));
    prompt.hidden = valid;
    update(valid && choice.decision === 'yes');
  }
  restore();
  window.addEventListener('storage', e => {
    if (e.key === key || e.key === null) restore();
  });
  window.addEventListener('pageshow', e => { if (e.persisted) restore(); });

  document.addEventListener('click', e => {
    const hit = selector => e.target.closest(selector);
    if (hit('[data-quote], [data-full-quote], .hero-form [type=submit]')) send('quote_click');
    if (hit('[data-item], [data-group], [data-guide]')) send('coverage_interaction');
    if (hit('.plan-highlight[aria-pressed="true"], [data-quote]:not([data-quote=""]), .plan-card a[href*="#compare-"]')) send('plan_select');
  });
  document.addEventListener('input', e => {
    if (e.target.closest('#quote, .hero-form, #quote-form')) send('quote_start', true);
    if (e.target.closest('#contact-form')) send('contact_start', true);
  });
  document.addEventListener('change', e => {
    if (e.target.matches('#quote input[name="plan"]:checked, .rq-plans input:checked')) send('plan_select');
  });
  document.addEventListener('submit', e => {
    // The demo handlers run on the forms first. Only a visible preview counts.
    if (e.target.id === 'quote' && e.target.querySelector('.summary')?.getClientRects().length) {
      send('quote_complete', true);
    }
    if (e.target.matches('.quote-request') && e.target.querySelector('.rq-review')?.getClientRects().length) send('quote_complete',true);
    if (e.target.id === 'contact-form' && document.querySelector('#preview')?.getClientRects().length) {
      send('contact_preview', true);
    }
  });

  const article = document.querySelector('.article-page[data-type="article"] .reading-body');
  if (article && events.includes('article_engagement')) {
    const progress = () => {
      if (!allowed) return;
      const { top, height } = article.getBoundingClientRect();
      if (height && top + height / 2 <= innerHeight) {
        send('article_engagement', true);
        window.removeEventListener('scroll', progress);
      }
    };
    window.addEventListener('scroll', progress, { passive: true });
  }
})();
