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
