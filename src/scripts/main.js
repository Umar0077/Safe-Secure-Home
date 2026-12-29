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

function setupHero() {
  const hero = $('.hero');
  if (!hero) return;
  const stories = all('.story', hero);
  const photos = all('.hero-photos img', hero);
  const form = $('.hero-form', hero);
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const interval = Number(hero.dataset.delay) || 3000;
  let current = 0;
  let timer;
  let inView = true;
  let preload;

  function schedule() {
    clearTimeout(timer);
    clearTimeout(preload);
    if (motion.matches || !inView || document.hidden || form.matches(':focus-within') || $('dialog[open]')) return;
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
  all('dialog').forEach(dialog => dialog.addEventListener('toggle', schedule));
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting !== inView) {
        inView = entry.isIntersecting;
        schedule();
      }
    }).observe(hero);
  }
  schedule();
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
setupHero();
setupCatalog();
setupFaqs();
setupContact();
