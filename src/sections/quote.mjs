import {context as ctx} from '../context.mjs';
import {icon,link,photo,eyebrow} from '../ui.mjs';

const states='Alabama|Alaska|Arizona|Arkansas|California|Colorado|Connecticut|Delaware|District of Columbia|Florida|Georgia|Hawaii|Idaho|Illinois|Indiana|Iowa|Kansas|Kentucky|Louisiana|Maine|Maryland|Massachusetts|Michigan|Minnesota|Mississippi|Missouri|Montana|Nebraska|Nevada|New Hampshire|New Jersey|New Mexico|New York|North Carolina|North Dakota|Ohio|Oklahoma|Oregon|Pennsylvania|Rhode Island|South Carolina|South Dakota|Tennessee|Texas|Utah|Vermont|Virginia|Washington|West Virginia|Wisconsin|Wyoming'.split('|');
const options=rows=>rows.map(name=>`<option>${name}</option>`).join('');
const steps=['Location','Property','Coverage','Plan','Contact'];
export function quoteForm(hero=false){
  const prefix=hero?'hq':'rq';
  const input=(id,label,placeholder,attrs='required')=>`<label for="${prefix}-${id}">${label}
    <input class="control" id="${prefix}-${id}" placeholder="${placeholder}" maxlength="${id==='zip'?5:100}" ${attrs}></label>`;
  const select=(id,label,rows)=>`<label for="${prefix}-${id}">${label}
    <select class="control" id="${prefix}-${id}" required><option value="">Select ${label.toLowerCase()}</option>${options(rows)}</select></label>`;
  return `<form id="${hero?'hero-quote':'quote-form'}" class="quote-request${hero?' hero-form':''}" data-prefix="${prefix}" aria-label="${hero?'Get a free quote demo':'Full home warranty quote demo'}" aria-describedby="${prefix}-notice" novalidate autocomplete="off">
      ${hero?`<div class="hq-title"><span>${icon('shield-check',26)}</span><h2>Get a free quote</h2></div>`:''}
      <div class="rq-header"><strong aria-live="polite">Step 1 of 5</strong><button type="button" data-sample>Use sample details</button></div>
      <ol class="rq-track" aria-label="Quote steps">${steps.map((s,i)=>`<li ${i===0?'aria-current="step"':''}><span>${i+1}</span>${s}</li>`).join('')}</ol>
      <div class="rq-step">
        <h3 tabindex="-1"${hero?' class="sr"':''}>Where is your home?</h3>
        ${hero?'':'<p>Start with a sample location. This demo cannot check availability or prices.</p>'}
        <div class="rq-grid rq-location">${input('zip','ZIP code','02108','inputmode="numeric" pattern="[0-9]{5}" required') }${select('state','State',states)}</div>
        ${input('address','Street address (optional)','123 Example Lane','')}
      </div>
      <div class="rq-step" hidden>
        <h3 tabindex="-1">Tell us about the property.</h3>
        <p>Choose the closest description for this example.</p>
        ${select('type','Property type',['Single-family home','Townhouse','Condo','Multi-family home','Other'])}
        ${select('role','Your situation',['I own this home','I’m buying a home','I’m selling a home','I’m researching options'])}
      </div>
      <div class="rq-step" hidden>
        <h3 tabindex="-1">What matters most to you?</h3>
        <p>Choose one or more areas to check against the sample plans.</p>
        <fieldset class="rq-picks"><legend class="sr">Coverage priorities</legend>
        ${[['snowflake','Heating and cooling'],['droplets','Plumbing and water heaters'],['zap','Electrical systems'],['refrigerator','Kitchen appliances'],['washing-machine','Laundry appliances'],['waves','Pool or spa equipment']].map(([symbol,label])=>
          `<label>${icon(symbol,20)}${label}<input type="checkbox" value="${label}"></label>`).join('')}
        </fieldset>
      </div>
      <div class="rq-step" hidden>
        <h3 tabindex="-1">Choose a sample plan.</h3>
        <p>These examples are for comparison. Extra equipment may require separate terms.</p>
        <fieldset class="rq-plans"><legend class="sr">Choose one sample plan</legend>
        ${ctx.plans.map(p=>`<label>${icon(p.icon,22)}<span>${p.name}<small>${p.focus}</small></span><input type="radio" name="${prefix}-sample" value="${p.id}" required></label>`).join('')}
        </fieldset>
      </div>
      <div class="rq-step" hidden>
        <h3 tabindex="-1">Who is the quote for?</h3>
        <p>Use sample details. No calls, emails or texts will be sent.</p>
        <div class="rq-grid rq-contact">${input('first','First name','Alex')}${input('last','Last name','Taylor')}
        ${input('email','Email','alex@example.com','type="email" required') }${input('phone','Phone','(202) 555-0143','type="tel" required')}</div>
      </div>
      <p class="rq-error" role="alert" id="${prefix}-error"></p>
      <div class="rq-actions"><button type="button" class="text-link" data-return hidden>${icon('arrow-left',18)} Back</button>
        <button type="submit" class="button"><span>Continue</span> ${icon('arrow-right',19)}</button>
      </div>
      <div class="rq-review" hidden>
        <h3 tabindex="-1">Your request preview</h3>
        <p>Demo complete. Nothing was sent. This summary gives you a starting point for comparing coverage. It does not include a price or confirm eligibility.</p>
        <dl>${['Location','Property','Priorities','Sample plan','Contact'].map(k=>`<dt>${k}</dt><dd></dd>`).join('')}</dl>
        <div class="rq-review-tools"><button class="text-link" type="button" data-correct>Edit details</button>
        <button class="text-link" type="button" data-clear>Start over</button></div>
        ${link('coverage-plans.html#compare','Compare plans','button')}
      </div>
      <p class="rq-foot" id="${prefix}-notice">${icon('lock-keyhole',15)} Demo only. Nothing is sent or saved.</p>
    </form>`;
}

export function fullQuote(){
  return `<section class="quote-area section" aria-labelledby="full-heading"><div class="wrap">
    <div class="quote-art">${photo('dusk',{decorative:true})}</div>
    <div class="quote-intro">${eyebrow('Free quote demo')}<h2 id="full-heading">Start with <em>your home.</em></h2>
      <p>Tell us which repairs concern you most. Compare your priorities with a sample plan and preview a quote request.</p>
      <p class="quote-safe">${icon('lock-keyhole',19)} Use sample details only. Nothing is sent or saved, and no one will contact you.</p>
    </div>
    ${quoteForm()}
  </div></section>`;
}
