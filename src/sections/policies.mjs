// This metadata also feeds the site catalog. Keep it independent of the page renderer.
export const policies = [
  {
    id: 'dnc-policy', title: 'DNC Policy',
    description: 'Learn how Ready Home Warranty handles phone numbers in its quote demo and what to do if you receive an unexpected sales call.'
  },
  {
    id: 'ccpa', title: 'CCPA',
    description: 'Read about California consumer privacy rights, how the demonstration handles personal information and what you can control in your browser.'
  },
  {
    id: 'opt-out', title: 'Opt Out',
    description: 'Manage optional analytics for this browser and learn how to clear sample details from a Ready Home Warranty preview.'
  },
  {
    id: 'terms', title: 'Terms and Conditions',
    description: 'Understand the limits of the Ready Home Warranty demonstration, including sample plans, quote previews and educational coverage guides.'
  },
  {
    id: 'privacy', title: 'Privacy Policy',
    description: 'Find out how Ready Home Warranty uses sample form entries, when optional analytics may run and how to change your browser preferences.'
  },
  {
    id: 'partners', title: 'Marketing Partners',
    description: 'See who receives information from Ready Home Warranty demo forms and how optional site analytics differ from marketing referrals.'
  }
];

const copy = {
  'dnc-policy': {
    intro: 'Our Do Not Call policy starts with the quote form. Entering a phone number in the demo never triggers a call or text.',
    topics: [
      ['Why the form asks for a number',
        'The full quote demo checks the format of a sample phone number and displays it in your preview. Choose <strong>Use sample details</strong> to try it without entering your own number.'],
      ['What happens after a preview',
        'Ready Home Warranty does not create a calling list or send your number to a sales team. Previewing a request gives no permission to contact you. See how we handle <a href="partners.html">marketing referrals</a>.'],
      ['If you receive an unexpected call',
        'A caller claiming to follow up on this demo did not receive your number through the form. Hang up if you are unsure who is calling. Avoid sharing personal or payment details.'],
      ['Other sales calls',
        'You can ask a company you recognize to stop calling you. The federal National Do Not Call Registry is separate from this site. It can reduce unwanted sales calls, but it cannot block every call. This demo cannot register your number.']
    ]
  },
  ccpa: {
    intro: 'The California Consumer Privacy Act gives California residents rights over personal information held by businesses covered by the law.',
    topics: [
      ['Understanding your rights',
        'Depending on the circumstances, you may ask a covered business to explain what it collects and how it uses or shares that information. You may also request access, corrections or deletion. Exceptions can apply.'],
      ['Sale, sharing and sensitive information',
        'You can opt out of the sale of personal information or its sharing for advertising across different services. You may also limit certain uses of sensitive information. Covered businesses cannot discriminate against you for exercising these rights.'],
      ['Your choices on this site',
        'The demo keeps form entries in your browser. We do not sell them or share them for advertising. When your browser signals Global Privacy Control, this site skips optional analytics. You can also <a href="opt-out.html">review your analytics choices</a>.'],
      ['Making a privacy request',
        'Use the request method published by the business that holds your information. The contact form here only previews a message. It cannot deliver a privacy request or verify your identity.']
    ]
  },
  'opt-out': {
    intro: 'You can explore every sample plan and guide without allowing analytics or signing up for marketing.',
    topics: [
      ['Analytics in this browser',
        `<div class="policy-choice">
          <button type="button" data-analytics-preferences hidden class="button">Analytics preferences</button>
          <p class="policy-choice-off">Optional analytics are off on this page. There is no tracking setting to change here.</p>
          <p class="policy-choice-on">Open <strong>Analytics preferences</strong> and choose <strong>Decline</strong> to stop future analytics events in this browser. This will not erase activity already sent.</p>
        </div>`],
      ['Managing your choice',
        'When available, the preference applies to the browser you use. Review it separately on other devices. You can clear existing cookies in your browser settings. This site also skips optional analytics when it detects Global Privacy Control.'],
      ['Calls, emails and advertising',
        'The demo does not subscribe you to marketing, create a sales lead or sell your form entries. There is no mailing list to leave. Learn more in our <a href="dnc-policy.html">Do Not Call policy</a>.'],
      ['Clearing a preview',
        'Choose <strong>Start over</strong> on the full quote or contact preview to clear the form. Your browser may manage saved autofill details separately.']
    ]
  },
  terms: {
    intro: 'Ready Home Warranty is a demonstration site for exploring home warranty concepts, comparing sample plans and practicing a quote request.',
    topics: [
      ['Using the website',
        'Use sample information in the forms. Keep payment details, identification numbers and other sensitive information out of the demo. The <a href="privacy.html">Privacy Policy</a> explains what stays in your browser.'],
      ['Quotes and plan comparisons',
        'The examples on the <a href="coverage-plans.html">Coverage Plans</a> page illustrate how coverage can differ. Selecting a plan or entering a ZIP code does not confirm a price, eligibility or availability. You cannot buy coverage or enter into a service contract here.'],
      ['Coverage information',
        'The guides describe common repair situations. For an actual home warranty, review the written agreement for covered parts, fees, exclusions, limits and waiting periods. A home warranty does not replace homeowners insurance.'],
      ['Requests for service',
        'This site cannot schedule repairs, accept claims or change an existing contract. For help with an active plan, use the service instructions in your agreement.']
    ]
  },
  privacy: {
    intro: 'Ready Home Warranty lets you try a quote or contact form without sending your entries to a sales team or service provider.',
    topics: [
      ['Information you enter',
        'The forms use sample contact details, property information, plan choices and message text to check entries and show a preview. The site does not submit those values to a server, save them in browser storage or sell them. Your browser may offer its own autofill features.'],
      ['Optional analytics',
        'If enabled on the site, Google Analytics loads only after you allow it. It can use cookies to measure page visits and actions such as opening a guide or previewing a form. Our events exclude the details you type into the forms.'],
      ['How long a choice lasts',
        'When analytics preferences are available, the site can remember your choice in this browser for up to 90 days or just the current tab session. If browser storage is unavailable, your choice lasts for the current page.'],
      ['Changing your preferences',
        'Visit <a href="opt-out.html">Opt Out</a> to review the controls available in this browser. You can also read about <a href="ccpa.html">California privacy rights</a> and how the site handles browser privacy signals.']
    ]
  },
  partners: {
    intro: 'No marketing partners receive your quote or contact form entries from this Ready Home Warranty demonstration.',
    topics: [
      ['Who receives your preview',
        'The preview appears in your browser. The site does not forward your details to warranty sellers, call centers, contractors or lead buyers. It does not sell the information you type.'],
      ['What selecting a plan means',
        'Choosing a sample plan only changes the comparison or preview you see. It does not refer you to another company, enroll you in a plan or authorize a sales call. Read our <a href="dnc-policy.html">Do Not Call policy</a>.'],
      ['How analytics differs',
        'Where available, optional Google Analytics measures site activity after you give permission. It can count a quote preview without receiving your name, phone number or other form entries. The site keeps advertising consent off.'],
      ['Your controls',
        'You can <a href="opt-out.html">manage optional analytics</a> without providing contact details. For more information about browser storage, read the <a href="privacy.html">Privacy Policy</a>.']
    ]
  }
};

const house = `<svg class="policy-illustration" viewBox="0 0 360 200" aria-hidden="true" fill="none">
  <circle cx="198" cy="100" r="92" fill="currentColor" opacity=".06"/>
  <g stroke="currentColor" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round">
    <path d="M8 173h344M74 173V99l69-60 68 60v74M59 102l84-74 84 74m-84-74h81l69 74h-66m-16 5h68v66M247 53V31h14v36"/>
    <path d="M100 173v-48h32v48m-25-23h2m47-25h31v31h-31zm15-0v31m-15-16h31m45-15h26v31h-26zm13 0v31m-13-16h26"/>
    <circle cx="143" cy="82" r="14"/><path d="M129 82h28m-14-14v28"/>
    <path d="M36 173v-28m0 11c-11 0-16-7-16-17 0-15 9-36 16-36s16 21 16 36c0 10-5 17-16 17zm280 17v-46m0 24c-14 0-21-8-21-21 0-19 12-49 21-49s21 30 21 49c0 13-7 21-21 21z"/>
  </g>
</svg>`;

export function policyPage(id) {
  const page = policies.find(policy => policy.id === id);
  if (!page) throw new Error('Unknown site policy.');
  const { intro, topics } = copy[id];
  const heading = page.title.replace(/ (\S+)$/, ' <em>$1</em>');
  return `<section class="site-policy" aria-labelledby="policy-heading">
    <div class="policy-mast"><div class="wrap">
      <div><p class="eyebrow">Ready Home Warranty</p>
        <h1 id="policy-heading">${heading}</h1><p class="lead">${intro}</p>
      </div>${house}
    </div></div>
    <div class="wrap policy-layout">
      <div class="policy-copy">
        ${topics.map(([title, body]) => `<div><h2>${title}</h2>${body.startsWith('<div') ? body : '<p>' + body + '</p>'}</div>`).join('')}
      </div>
      <nav class="policy-index" aria-label="Website policies">
        <h2>Website policies</h2>
        ${policies.map(item => `<a href="${item.id}.html"${item.id === id ? ' aria-current="page"' : ''}>${item.title}</a>`).join('')}
      </nav>
    </div>
  </section>`;
}
