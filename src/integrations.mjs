// Only non-sensitive public identifiers and predefined choices belong here.
export const eventLabels = Object.freeze({
  page_view: 'Page views',
  quote_click: 'Quote button clicks',
  quote_start: 'Quote demo starts',
  quote_complete: 'Quote previews',
  coverage_interaction: 'Coverage exploration',
  plan_select: 'Plan selection',
  contact_start: 'Contact form starts',
  contact_preview: 'Message previews',
  article_engagement: 'Article midpoint reached'
});

export const providers = Object.freeze({
  contactProvider: ['Formspree', 'Netlify Forms', 'Custom service'],
  marketingProvider: ['Mailchimp', 'Brevo', 'Custom service']
});

export const defaults = Object.freeze({
  measurement: '', enabled: false, verification: '', remember: true,
  gtm: '', ads: '', contactProvider: '', marketingProvider: '',
  ...Object.fromEntries(Object.keys(eventLabels).map(key => [key, true]))
});

const formats = {
  measurement: [/^G-[A-Z0-9]{6,20}$/, 'Use the GA4 web stream ID beginning with G-.'],
  verification: [/^[A-Za-z0-9_-]{10,128}$/, 'Paste only the public verification content value from Google, without the HTML tag.'],
  gtm: [/^GTM-[A-Z0-9]{4,16}$/, 'Use a public container ID beginning with GTM-.'],
  ads: [/^AW-\d{5,16}$/, 'Use a public conversion ID beginning with AW- followed by digits.']
};

export function validate(config) {
  if (!config || typeof config !== 'object' || Array.isArray(config)) throw Error('Invalid integration settings.');
  for (const [key, value] of Object.entries(config)) {
    if (!Object.hasOwn(defaults, key) || typeof value !== typeof defaults[key]) {
      throw Error('Integration settings contain an unknown field or an invalid type.');
    }
    if (value && formats[key] && !formats[key][0].test(value)) throw Error(formats[key][1]);
    if (key === 'verification' && /^(?:sk[-_]|rk_(?:test|live)_|AIza|gh[pousr]_|github_pat_|xox[baprs]-|AKIA|ASIA)/.test(value)) {
      throw Error('This resembles a private credential. Use only the public Search Console meta tag value.');
    }
    if (value && providers[key] && !providers[key].includes(value)) throw Error('Choose a listed provider.');
  }
  if (config.enabled && !config.measurement) throw Error('Enter a GA4 measurement ID before enabling analytics.');
  if (config.enabled && Object.keys(eventLabels).every(key => config[key] === false)) {
    throw Error('Select at least one event or turn analytics off.');
  }
}

export function tracking(config = defaults) {
  validate(config);
  const settings = { ...defaults, ...config };
  const output = [];
  if (settings.verification) {
    // Only the URL-safe token alphabet is accepted by validate().
    output.push(`<meta name="google-site-verification" content="${settings.verification}">`);
  }
  if (settings.enabled) {
    const { measurement, remember } = settings;
    const events = Object.keys(eventLabels).filter(key => settings[key]);
    const json = JSON.stringify({ measurement, remember, events }).replaceAll('<', '\\u003c');
    output.push(`<script id="hw-analytics" type="application/json">${json}</script>`);
  }
  return output.join('\n  ');
}
