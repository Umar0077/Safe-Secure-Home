import { policies } from './sections/policies.mjs';
import { questions } from './catalog.mjs';
import { context as ctx, esc } from './context.mjs';
import { symbols } from './generated.mjs';

export function icon(name, size = 20) {
  if (!symbols[name]) throw new Error('Unknown icon '+name);
  return `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24"
    fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round">${symbols[name]}`;
}

export function photo(name, { priority = false, className = '', sizes, decorative = false, hero = false } = {}) {
  const img = ctx.media(name);
  if (!img) return '';
  const wide = hero && img.hero && !img.data;
  const src = wide ? img.hero : img.src;
  const small = wide ? img.heroSmall : img.small;
  const [width,height] = wide ? img.heroSize : [img.width,img.height];
  return `<img class="${className}" src="${src}" alt="${decorative ? '' : esc(img.alt)}"
    width="${width}" height="${height}"
    ${small && !img.data ? `srcset="${wide&&name==='home'?'assets/images/home-hero-compact.webp 840w, ':''}${small} ${img.smallWidth}w, ${src} ${width}w" sizes="${sizes || '(max-width: 760px) 100vw, 50vw'}"` : ''}
    ${priority ? 'fetchpriority="high"' : 'loading="lazy" decoding="async" fetchpriority="low"'}>`;
}

export const brand = () => `<a class="brand" aria-label="Ready Home Warranty" href="index.html">${ctx.state.design.logo?
  photo(ctx.state.design.logo,{className:'mark',priority:true}):
  '<img class="wordmark" width="600" height="203" src="assets/ready-home-warranty.png" alt="Ready Home Warranty">'}</a>`;

export function quoteButton(text = 'Get a Quote', classes = '', plan = '') {
  return `<button class="button ${classes}" type="button" data-quote="${plan}" aria-haspopup="dialog">${text} ${icon('arrow-right', 19)}</button>`;
}
export const link = (href, text, classes = 'text-link') =>
  `<a class="${classes}" href="${href}">${text} ${icon('arrow-right', 19)}</a>`;
export const eyebrow = text => `<p class="eyebrow">${text}</p>`;
export const closeButton = `<button class="round close" type="button" aria-label="Close dialog" data-close>${icon('x')}</button>`;

const pageLink = (slug, current, extra = '') => !ctx.find(slug) ? '' : `<a href="${slug}.html" ${current === slug ? 'aria-current="page"' : ''}>${esc(ctx.find(slug).label || ctx.find(slug).title)}${extra}</a>`;

const fullLink = label => ctx.find('index').sections.find(s=>s.key===9)?.visible ?
  `<a class="full-link" data-full-quote href="index.html#quote-form">${label} ${icon('arrow-right',15)}</a>` : '';
export function header(current) {
  const nav = ctx.state.nav.filter(id=>ctx.find(id));
  const links = nav.map(slug => {
    if (slug !== 'coverage-plans') return pageLink(slug, current);
    return `<div class="plan-nav">
      ${pageLink(slug, current)}
      <button class="disclose" aria-expanded="false" aria-controls="plan-menu" aria-label="Coverage menu">${icon('chevron-down', 15)}</button>
      <div class="plan-menu" id="plan-menu" hidden>
        ${[['layers', 'Plans at a glance', 'plans'], ['columns-3','Compare plans','compare'], ['house-plug','Covered items','coverage'], ['scroll-text','Contract checklist','terms']].map(([symbol,label,section]) =>
          `<a href="coverage-plans.html#${section}">${icon(symbol)} ${label}</a>`).join('')}
        ${pageLink("guides",current,icon("book-open",19))}
      </div>
    </div>`;
  }).join('');
  return `<a href="#main" class="skip">Skip to content</a>
  <header class="header">
    <div class="wrap nav-wrap">
      ${brand()}
      <nav class="desktop-links" aria-label="Main">${links}</nav>
      <div class="nav-actions">${quoteButton()}
        <button class="menu-toggle" aria-haspopup="dialog" aria-label="Open navigation" aria-controls="mobile-menu">${icon('menu',27)}</button>
      </div>
    </div>
  </header>
  <dialog class="drawer" id="mobile-menu" aria-label="Site navigation">
    <div class="drawer-top">${brand()}${closeButton}</div>
    <nav aria-label="Mobile">${[...new Set([...nav,"guides"])].map(slug => pageLink(slug,current,icon('chevron-right',19))).join('')}</nav>
    ${quoteButton('Get a Free Quote')}
  </dialog>`;
}

export function footer(current) {
  return `<footer class="footer"><div class="wrap">
    <div class="footer-main">
      <div>${brand()}<p>${esc(ctx.state.footer)}</p></div>
      <nav aria-label="Coverage"><h3>Coverage</h3>
        ${pageLink('coverage-plans',current)}
        <a href="coverage-plans.html#compare">Compare Plans</a>
        <a href="coverage-plans.html#coverage">Covered Items</a>
        <a href="coverage-plans.html#terms">Contract Checklist</a>
      </nav>
      <nav aria-label="Company"><h3>Ready Home Warranty</h3>
        ${pageLink('about',current)}${pageLink('how-it-works',current)}${pageLink('faqs',current)}${pageLink('contact',current)}
      </nav>
      <nav aria-label="Learn"><h3>Learn</h3>
        ${pageLink('guides',current)}${pageLink('resources',current)}
        ${pageLink('service-call-fees',current)}${pageLink('request-warranty-service',current)}
        ${ctx.list.filter(p=>p.type==='page'&&p.inFooter).map(p=>pageLink(p.id,current)).join('')}
      </nav>
      <div class="footer-actions"><h3>Find your fit</h3>${fullLink('Free quote form')||quoteButton('Try the Quote Demo','outline')}</div>
    </div>
    <div class="fine-print">
      <p>This site demonstrates sample home warranty plans. Coverage, pricing and availability are unconfirmed. Actual benefits depend on the service contract, including limits, exclusions, fees and waiting periods. A home warranty is a service contract and does not replace homeowners insurance.</p>
      <nav class="footer-policies" aria-label="Policies and privacy">
        ${policies.map(({id})=>pageLink(id,current)).join('')}
      </nav>
      <div><span>© ${new Date().getFullYear()} Ready Home Warranty</span>
      <button data-info="access">Accessibility</button></div>
    </div>
  </div></footer>
  <dialog class="modal info-dialog" aria-labelledby="info-heading">${closeButton}<h2 id="info-heading">Accessibility</h2><p>Use the skip link to reach the main content, Tab to move between controls and Escape to close a dialog. The homepage slideshow pauses while you use the quote form. Turn on reduced motion in your device settings to keep the first photo still.</p></dialog>`;
}

export function quoteDialog() {
  return `<dialog class="modal quote-dialog" aria-labelledby="quote-heading">${closeButton}
    <div class="eyebrow">Quote demo</div>
    <div class="progress" aria-hidden="true"><span></span></div>
    <form id="quote" method="dialog" novalidate>
      <h2 tabindex="-1" id="quote-heading">Where is your home?</h2>
      <p class="intro">Try the steps with sample information. Nothing is sent or saved. This demo can’t check eligibility or provide prices.</p>
      <div class="stage">
        <label for="quote-zip">Property ZIP code</label>
        <input class="control" id="quote-zip" inputmode="numeric" maxlength="5" placeholder="Enter ZIP code" required pattern="[0-9]{5}" autocomplete="off" aria-describedby="quote-error">
        <span class="field-error" id="quote-error" role="alert"></span>
      </div>
      <div class="stage" hidden>
        <label for="property">Property type</label>
        <select class="control" id="property">
          <option>Single-family home</option><option>Townhouse</option><option>Condo</option><option>Multi-family home</option><option>Other</option>
        </select>
        <fieldset><legend>Choose a sample plan</legend>
        ${ctx.plans.map(({ id, name, focus, icon: symbol }, i) =>
          `<label class="option">${icon(symbol,24)}<span><b>${name}</b><small>${focus}</small></span>
          <input type="radio" name="plan" data-key="${id}" value="${name}" ${i === 0 ? 'checked' : ''}></label>`).join('')}
        </fieldset>
      </div>
      <div class="stage" hidden>
        <dl class="summary">
          <dt>ZIP code</dt><dd></dd>
          <dt>Property</dt><dd></dd>
          <dt>Sample plan</dt><dd></dd>
        </dl>
        <p class="quote-focus"></p>
      </div>
      <div class="dialog-actions">
        <button class="text-link back" type="button" hidden>${icon('arrow-left',17)} Back</button>
        <button class="button next" type="submit"><span>Continue</span>${icon('arrow-right',18)}</button>
        <a class="button finish" href="coverage-plans.html#compare" hidden>Compare Plans ${icon('arrow-right',18)}</a>
      </div>
    </form>
    ${fullLink('Open the full five-step form')}
  </dialog>`;
}

export function answers(subset = questions) {
  return subset.map(([topic,q,a]) =>
    `<details class="answer" data-topic="${topic}"><summary>${q}${icon('plus',22)}</summary><p>${a}</p></details>`
  ).join('');
}
export function callout(heading = 'Find a plan for your home.', description = 'See how the options compare, from heating and cooling to kitchen appliances.', action = link('coverage-plans.html#compare','Compare Plans','button light')) {
  return `<section class="callout"><div class="wrap">
    <div><h2>${heading}</h2><p>${description}</p></div>${action}
  </div></section>`;
}
