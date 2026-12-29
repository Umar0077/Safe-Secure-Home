import { questions, steps } from '../catalog.mjs';
import { answers, eyebrow, icon, link, photo } from '../ui.mjs';
import { coverage, planCards } from './coverage.mjs';

import {context as ctx} from '../context.mjs';
import {suggestions} from './library.mjs';
import {fullQuote,quoteForm} from './quote.mjs';
const slides = [
  ['home', 'shield-check', 'Home warranty coverage', 'Home protection,', 'made simple.', 'Help cover the cost of unexpected repairs to the home systems and appliances you rely on every day.'],
  ['kitchen', 'house-plug', 'Appliance coverage', 'Your appliances,', 'covered with care.', 'Explore protection for the appliances that keep your household running, from the fridge to the dishwasher.'],
  ['living', 'thermometer-sun', 'Heating & cooling', 'A little more', 'room to relax.', 'See how a home warranty can help when your furnace or air conditioner breaks down.'],
  ['laundry-room', 'washing-machine', 'Laundry coverage', 'Laundry day,', 'back on track.', 'Explore washer and dryer coverage, from a drum that won’t spin to a dryer that won’t heat.'],
  ['arrival', 'wrench', 'How it works', 'When things break,', 'know what’s next.', 'Learn what to expect from a service call, from reporting a breakdown to reviewing the repair options.'],
  ['dusk', 'house', 'Coverage plans', 'Your home,', 'your choice.', 'Compare sample plans for your home systems, kitchen appliances and laundry room.']
];
const benefits = [
  ['shield-check', 'Flexible coverage', 'Choose what fits your home and routine.'],
  ['wallet', 'Budget protection', 'Prepare for surprise repair costs.'],
  ['wrench', 'Repair or replacement', 'Help with eligible system and appliance failures.'],
  ['file-check-2', 'Clear plan details', 'See what each plan includes at a glance.']
];

function hero() {
  return `<section class="hero" data-delay="${ctx.state.design.seconds * 1000}" aria-label="Home warranty highlights" aria-roledescription="carousel">
    <div class="hero-photos">
      ${slides.map(([name],i)=>photo(name, {hero:true, priority:i===0, className:`hero-${name} ${i===0?'active':''}`, sizes:'100vw', decorative:true})).join('')}
    </div>
    <div class="wrap hero-inner">
      <div class="hero-content">
        <div class="hero-story" aria-live="off" aria-atomic="true">
          ${slides.map(([,symbol,category,heading,emphasis,body],i)=>`<div class="story${i===0?' active':''}" aria-hidden="${i!==0}">
            <p class="hero-label">${icon(symbol,20)}${category}</p>
            <h1>${heading} <em>${emphasis}</em></h1>
            <p class="hero-description">${body}</p>
          </div>`).join('')}
        </div>
        <div class="hero-links">
          ${link('coverage-plans.html#compare','Compare plans','button outline hero-plans')}
          <a href="how-it-works.html">How it works ${icon('chevron-right',17)}</a>
        </div>
      </div>
      ${quoteForm(true)}
    </div>
  </section>
  <section class="benefits" aria-label="Benefits">
    <div class="wrap">${benefits.map(([symbol,label,body])=>`<div class="benefit">
      <span>${icon(symbol,28)}</span><div><h2>${label}</h2><p>${body}</p></div>
    </div>`).join('')}</div>
  </section>`;
}

export function homepage() {
  return `${hero()}
    <section class="section welcome"><div class="wrap split">
      <div>${eyebrow('Safe Secure Home')}<h2>What happens when something <em>breaks?</em></h2></div>
      <div><p class="lead">A home warranty is a service contract. It can help with an eligible repair when a listed appliance or home system wears out. The agreement sets the limits and what you pay.</p>
      <p>At Safe Secure Home, you can explore a breakdown, see where costs can arise and compare sample plans before sharing any information.</p>
      ${link('what-is-a-home-warranty.html','Understand the basics')}</div>
    </div></section>
    ${coverage()}
    <section class="section steps-section">
      <div class="wrap">
        <div class="section-head"><div>${eyebrow('How it works')}<h2>From breakdown to decision</h2></div>
        ${link('how-it-works.html','See How It Works')}</div>
        <div class="steps" data-reveal>
          ${steps.map(([symbol,title,body],i)=>`<div><span>${icon(symbol,28)}</span><b>Step 0${i+1}</b><h3>${title}</h3><p>${body}</p></div>`).join('')}
        </div>
        <p class="caption">Service depends on contract terms, fees, limits, exclusions and applicable waiting periods.</p>
      </div>
    </section>
    <section class="section plan-overview"><div class="wrap">
      <div class="section-head"><div>${eyebrow('Sample plans')}<h2>Protection that fits your home</h2></div>
        ${link('coverage-plans.html#compare', 'Compare All Plans')}</div>
      ${planCards(true)}
    </div></section>
    <section class="section editorial"><div class="wrap">
      ${photo('kitchen')}
      <div>${eyebrow('Warranty vs. insurance')}<h2>One leak, two questions.</h2>
        <p class="lead">Your dishwasher leaks and the floor buckles. Which agreement should you read first?</p>
        <h3>What failed inside the machine?</h3><p>A service contract may help with a listed pump that wore out. A clogged filter may be treated differently.</p>
        <h3>What about the damaged floor?</h3><p>Ask your homeowners insurer whether the event and resulting damage qualify under your policy.</p>
        ${link('warranty-vs-insurance.html','Compare the two')}
      </div>
    </div></section>
    ${suggestions(['questions-before-buying','service-call-fees','ac-stops-working'],'Homeowner resources','Before you choose')}
    <section class="section home-faq"><div class="wrap split">
      <div>${eyebrow('FAQs')}<h2>Questions about home warranties?</h2>
      ${link('faqs.html', 'View All FAQs')}</div>
      <div>${answers(questions.slice(0,5))}</div>
    </div></section>
    ${fullQuote()}
  `;
}
