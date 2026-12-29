import {questions} from '../catalog.mjs';
import {context as ctx, esc, json} from '../context.mjs';
import {answers} from '../ui.mjs';
import {callout, closeButton, eyebrow, icon, link, photo, quoteButton} from '../ui.mjs';

export function coverage() {
  const {items,plans} = ctx;
  const groups = [
    ['Home systems', 'hvac'],
    ['Kitchen appliances', 'kitchen'],
    ['Laundry appliances', 'laundry']
  ];
  return `<section class="section coverage" id="coverage"><div class="wrap">
    <div class="section-head">
      <div>${eyebrow('Explore coverage')}<h2>What can be covered?</h2></div>
      ${link('coverage-plans.html#compare', 'Compare Plans')}
    </div>
    <p class="lead">Explore possible failures in the systems that heat, cool and power your home, or choose appliances by room.</p>
    <div class="equipment" data-reveal>
      <div class="equipment-photo">
        ${groups.map(([,img], i) => photo(img, {className: `scene scene-${i} ${i === 0 ? 'active' : ''}`, decorative: true})).join('')}
      </div>
      <div class="equipment-list">
        <div class="filters" role="group" aria-label="View coverage by room">
          ${groups.map(([name],i) => `<button data-group="${i}" aria-pressed="${i===0}">${name.split(' ')[0]} ${i===0?'systems':''}</button>`).join('')}
        </div>
        ${groups.map(([name],i) => `<div class="item-group" role="group" aria-label="${name}" ${i>0?'hidden':''}>
          ${items.filter(item => item.level===i).map(item => `<button type="button" data-item="${items.indexOf(item)}" aria-haspopup="dialog">
            ${icon(item.icon,24)}${item.name}${icon('arrow-up-right',20)}</button>`).join('')}
          <p>Select an item to see a repair concern and compare its place in the sample plans.</p>
        </div>`).join('')}
      </div>
    </div>
    <div class="extra-links"><div><h3>Beyond the basics</h3><p>Check separate terms for extras like a second appliance or ${link('pool-spa.html','pool and spa equipment')}. Ask about added fees and limits.</p></div>${link('guides.html','All coverage guides','button outline')}</div>
  </div></section>
  <dialog class="modal item-dialog" aria-labelledby="item-name">
    ${closeButton}
    <div class="item-image"></div>
    <div class="item-copy">
      ${eyebrow('Example breakdown')}<h2 id="item-name"></h2><p class="example"></p>
      <h3>What to check in a contract</h3><p class="check"></p><p class="inclusion"></p><a class="text-link" href="guides.html" data-guide>Read the guide ${icon('arrow-right',18)}</a><br>
      ${link('coverage-plans.html#compare', 'Compare Sample Plans')}
    </div>
  </dialog>
  <script id="catalog" type="application/json">${json(items.map(item=>({...item,url:ctx.find(item.key)?.slug,image:ctx.media(item.photo)?.src,names:plans.filter(p=>p.includes.includes(item.key)).map(p=>ctx.state.plans.find(a=>a.id===p.id).name)})))}</script>`;
}

export function planCards(home = false) {
  const {plans,items}=ctx;
  return `${home?'':`<div class="period" role="group" aria-label="Billing view"><button type="button" aria-pressed="true" data-period="monthly">Monthly</button><button type="button" aria-pressed="false" data-period="annual">Annual</button></div>`}
  <div class="plan-cards" data-reveal>
    ${plans.map(({id,name,icon:symbol,description,focus,includes,monthly,annual,fee,approved,optional,disclaimer})=>`<article class="plan-card">
      <div class="plan-symbol">${icon(symbol,30)}</div>
      <h3>${name}</h3><strong>${focus}</strong>
      <p>${description}</p>
      <div class="plan-data">${['Systems','Kitchen','Laundry'].map((label,i)=>`<span>${icon(items.some(c=>c.level===i&&includes.includes(c.key))?'check':'minus',17)} ${label}</span>`).join('')}</div>
      ${home?link('coverage-plans.html#compare-'+id, 'View '+name):
        `<div class="amount"><span data-rate="monthly">${approved&&monthly?'$'+esc(monthly)+' per month':'Monthly price unavailable'}</span><span data-rate="annual" hidden>${approved&&annual?'$'+esc(annual)+' per year':'Annual price unavailable'}</span>
        ${approved&&fee?`<br>Service fee $${esc(fee)}`:''}</div>
        <details class="feature-list"><summary>View ${includes.length} example items</summary><ul>${items.filter(c=>includes.includes(c.key)).map(c=>`<li>${icon('check',16)}${c.name}</li>`).join('')}</ul>${optional?'Optional items · '+esc(optional):''}</details>
        <small>${esc(disclaimer)}</small>
        ${quoteButton('Try '+name, 'outline', name)}`}
    </article>`).join('')}
  </div>
  ${home?'':`<p class="caption" aria-live="polite"><span data-rate="monthly">Compare all monthly installments and billing charges over the same term.</span><span data-rate="annual" hidden>Ask what the upfront amount includes and how any cancellation refund is calculated.</span> Budget separately for service fees. No plans are sold here.</p>`}`;
}

function compare() {
  const {plans,items}=ctx;
  return `<section class="section" id="compare"><div class="wrap narrow">
    ${plans.map(({id})=>`<span class="plan-anchor" id="compare-${id}"></span>`).join('')}
    <div class="section-head"><div>${eyebrow('Side by side')}<h2>Compare plans</h2></div></div>
    <p class="lead">Select a plan to highlight its column or an item to explore a typical breakdown. Check marks show sample inclusions only.</p>
    <table class="comparison">
      <caption class="sr">Example home warranty coverage by plan</caption>
      <thead><tr><th scope="col">Covered item</th>${plans.map(p=>`<th scope="col"><button type="button" class="plan-highlight" data-plan="${p.id}" aria-pressed="false">${p.name}</button></th>`).join('')}</tr></thead>
      <tbody>${items.map(({name,icon:symbol,key},i)=>`<tr>
        <th scope="row"><button data-item="${i}" aria-haspopup="dialog">${icon(symbol,20)}<span>${name}</span>${icon('arrow-up-right',15)}</button></th>
        ${plans.map(plan=>`<td>${plan.includes.includes(key) ? icon('circle-check',22) : icon('minus',17)}<span class="sr">${plan.includes.includes(key)?'Included':'Excluded'}</span></td>`).join('')}
      </tr>`).join('')}</tbody>
    </table>
    <p class="caption">Coverage depends on the listed parts, cause of failure, exclusions and benefit limits in the contract.</p>
  </div></section>`;
}

export function plansPage() {
  return `<section class="page-intro plan-intro" id="plans"><div class="wrap">
    ${eyebrow('Coverage plans')}<h1>Compare your <em>options.</em></h1>
    <p class="lead">Start with essential systems or add kitchen and laundry appliances. These are sample plans. Pricing and availability haven’t been confirmed.</p>
    ${link('#compare','Compare covered items')}
    ${planCards()}
  </div></section>
  ${compare()}${coverage()}
  <section class="section" id="terms"><div class="wrap split">
    <div>${eyebrow('Contract checklist')}<h2>Before you choose</h2><p class="lead">Ask for the agreement that applies in your state. Here’s what to look for beyond the plan name.</p>
    ${link('faqs.html', 'Visit FAQs')}</div>
    <div class="checklist">
      ${[['Plan price and service fees','Check the full-year price, the fee for each visit or trade and when that fee applies.'],
        ['Limits, exclusions and add-ons','Check the parts list, payout limits and any extra costs for items such as a pool pump or second refrigerator.'],
        ['Eligibility and start date','Confirm that your address and property type qualify. Review waiting periods and terms for existing problems.'],
        ['Renewals and cancellations','Find the renewal date, notice requirements, fees and how any refund is calculated.']].map(([label,body])=>`<div>${icon('circle-check',23)}<h3>${label}</h3><p>${body}</p></div>`).join('')}
    </div>
  </div></section>
  <section class="section home-faq"><div class="wrap split"><div>${eyebrow('Understanding the price')}<h2>What else could I pay?</h2>
    <p class="lead">A low plan price can still leave you with a fee for the visit, work above the benefit limit or a repair outside the agreement.</p>
    ${link('compare-home-warranties.html','Build your comparison')}</div><div>${answers(questions.filter(q=>q[0]==='Costs'||q[1].includes('waiting period')))}</div>
  </div></section>
  ${callout('Explore a sample plan.', 'Try the quote form with a ZIP code and a few details about your home.',quoteButton('Try the Quote Demo','light'))}`;
}
