import {suggestions} from './library.mjs';
import {questions, steps} from '../catalog.mjs';
import {answers, callout, eyebrow, icon, link, photo} from '../ui.mjs';

function spread(category, title, body, action, image) {
  return `<section class="spread"><div class="wrap">
    <div>${eyebrow(category)}<h1>${title}</h1>
    <p class="lead">${body}</p>${action}</div>
    ${photo(image,{priority:true})}
  </div></section>`;
}

export function about() {
  return `${spread('About Ready Home Warranty','Home comes <em>first.</em>',
    'A broken furnace or a leaking water heater can upend an ordinary week. We want to make it easier to understand how a home warranty could help with those moments.',
    link('coverage-plans.html','Explore Coverage','button'),'homeowners')}
  <section class="section"><div class="wrap split">
    <div>${eyebrow('Our approach')}<h2>A clearer way to talk about coverage</h2></div>
    <div class="about-copy">
      <p>“Is my refrigerator covered?” sounds like a simple question. But the answer can change depending on whether the compressor failed or the ice maker stopped working.</p>
      <p>At Ready Home Warranty, we start with the things you use every day. Each example walks through a specific problem and points to the details that matter in a contract.</p>
      <p>Whether you’re looking after your first home, selling a property or helping a buyer compare options, you can explore every sample plan here without sharing your contact details.</p>
      ${link('coverage-plans.html#coverage','Explore Covered Items')}
    </div>
  </div></section>
  <section class="editorial section"><div class="wrap">
    ${photo('kitchen')}
    <div>${eyebrow('A closer look')}<h2>Start with one room.</h2>
      <p class="lead">Think of your kitchen. Which appliances would be hardest to go without? Check for each one in the plan, then look for limits on parts, labor and installation.</p>
      ${link('coverage-plans.html#compare','Compare Sample Plans')}
    </div>
  </div></section>
  ${suggestions(['first-time-buyers','home-sellers','read-a-contract'],'Guidance by situation','Where are you in your home journey?')}
  ${callout('Get to know the basics.', 'See the steps from choosing a plan to reviewing a repair.', link('how-it-works.html','How It Works','button light'))}`;
}

export function howItWorks() {
  const tips = [
    ['Before you sign', 'Compare the cost of a plan plus service fees with your repair budget. Check your property’s eligibility, the start date and any waiting period.'],
    ['Have the details ready', 'Write down the make and model, when the problem started and what you noticed. Ask if you need authorization before scheduling a technician.'],
    ['Before work begins', 'Ask which costs the provider will pay and which are yours. Keep the diagnosis, the written decision and all receipts together.']
  ];
  return `${spread('How it works','From plan to <em>repair.</em>',
    'A home warranty can help pay for eligible breakdowns from everyday wear. Follow the steps below to see how a typical service contract works.',
    link('#process','Explore the Steps','button'),'arrival')}
  <section class="section" id="process"><div class="wrap narrow">
    <div class="timeline">
      ${steps.map(([,name,body],i)=>`<article>
        <span>0${i+1}</span>
        <div><h2>${name}</h2><p>${body}</p></div>
        <aside><h3>${tips[i][0]}</h3><p>${tips[i][1]}</p></aside>
      </article>`).join('')}
    </div>
    <p class="caption">This is a general guide. Check your contract for service procedures, fees, exclusions, limits and waiting periods.</p>
  </div></section>
  <section class="editorial section"><div class="wrap">
    ${photo('hvac')}<div>${eyebrow('A common example')}<h2>When the heat goes out</h2>
      <p class="lead">Imagine a technician finds a failed furnace blower motor. If your agreement lists the motor and the failure qualifies, the provider may authorize repair up to the plan limit. A service fee may still apply.</p>
      ${link('faqs.html','More Service Questions')}</div>
  </div></section>
  <section class="section"><div class="wrap split">
    <div>${eyebrow('Service requests')}<h2>What to say when you call</h2><p class="lead">Use the service number in your agreement. Ask for a reference number and written instructions before authorizing repairs.</p>${link('request-warranty-service.html','Read the service guide')}</div>
    <div class="sample-note"><h3>Example request</h3><p>“Our furnace started blowing cool air yesterday evening. The thermostat shows the room below the set temperature. I have the model number and our maintenance record. Who schedules the visit, and when is the service fee due?”</p>
    <p>Describe what you observed. Leave the diagnosis to a professional. For a repeat problem, include the previous work order.</p></div>
  </div></section>
  ${callout()}`;
}

export function faqs() {
  const topics=['All',...new Set(questions.map(([topic])=>topic))];
  return `<section class="page-intro faq-intro"><div class="wrap">
    ${eyebrow('FAQs')}<h1>How can we <em>help?</em></h1>
    <label class="search">${icon('search',23)}
      <span class="sr">Search frequently asked questions</span>
      <input type="search" placeholder="Search questions and answers" aria-controls="faq-list">
    </label>
  </div></section>
  <section class="section" aria-label="Answers"><div class="wrap faq-layout">
    <div class="topics"><h2>Browse by topic</h2>
      <div role="group" aria-label="Filter FAQs">${topics.map((name,i)=>`<button type="button" aria-pressed="${i===0}" data-topic-filter="${name}">${name}${icon('chevron-right',18)}</button>`).join('')}</div>
    </div>
    <div id="faq-list"><p role="status" class="sr"></p>
      ${answers()}
      <div class="no-results" hidden><h2>No matching questions</h2><p>Try a different word or choose another topic.</p><button class="text-link">Clear filters ${icon('x',16)}</button></div>
    </div>
  </div></section>
  ${suggestions(['common-exclusions','waiting-periods','coverage-limits'],'More answers','Inside the agreement')}
  ${callout('Still have a question?', 'See how to ask about coverage or a sample plan.',link('contact.html','Contact Us','button light'))}`;
}

export function contact() {
  return `<section class="contact section"><div class="wrap">
    <div class="contact-intro">${eyebrow('Contact us')}<h1>Let’s <em>talk.</em></h1>
      <p class="lead">Have a question about a plan or how service works? Try the contact form or browse answers to common questions.</p>
      ${photo('support',{priority:true})}
      <div class="quick-help">${link('faqs.html','Browse FAQs')}${link('how-it-works.html','How Service Works')}</div>
    </div>
    <div class="message-card">
      <form id="contact-form" autocomplete="off">
        <h2>Write a message</h2>
        <p class="form-note"><b>Demo only.</b> Use sample details to preview your message. Nothing is sent or saved.</p>
        <label for="name">Full name</label>
        <input class="control" required maxlength="80" placeholder="Alex Morgan" id="name" pattern=".*\\S.*">
        <label for="email">Email address</label>
        <input class="control" type="email" required placeholder="alex@example.com" maxlength="150" id="email">
        <label for="topic">Topic</label>
        <select required id="topic" class="control">
          <option value="">Select a topic</option><option>Coverage and plans</option><option>How service works</option><option>General question</option><option>Website feedback</option>
        </select>
        <label for="message">Message</label>
        <textarea class="control" required rows="4" id="message" maxlength="1500" placeholder="What would you like to know?"></textarea>
        <button class="button" type="submit">Preview Message ${icon('arrow-right',19)}</button>
      </form>
      <div id="preview" hidden>
        ${eyebrow('Contact demo')}<h2 tabindex="-1">Message preview</h2>
        <p class="form-note">Your message hasn’t been sent. This preview is visible only on this page.</p>
        <dl><dt>From</dt><dd></dd><dt>Email</dt><dd></dd><dt>Topic</dt><dd></dd><dt>Message</dt><dd></dd></dl>
        <div><button class="button" data-edit>Edit Message</button><button class="text-link" data-reset>Start Over ${icon('rotate-ccw',17)}</button></div>
      </div>
    </div>
  </div></section>
  <section class="section"><div class="wrap split"><div>${eyebrow('Before you write')}<h2>Looking for service?</h2><p class="lead">Use the phone number or website on your current agreement. This demo cannot schedule a repair.</p>${link('request-warranty-service.html','Prepare a request')}</div>
  <div>${answers([['Help','What should I include in a plan question?','Name the item, model type and feature you want to check. Ask for the parts list, exclusions and limits in writing. Use sample data only on this page.'],['Help','How can I follow up on an existing repair?','Use your provider’s service channel and have the original request number ready. Ask for the diagnosis, the current decision and the next step.']])}</div></div></section>`;
}
