
import { esc } from '../src/context.mjs';
import { defaults, providers, eventLabels } from '../src/integrations.mjs';

const normalize = value => String(value || '').replace(/\s+/g, ' ').trim().toLowerCase();
const blank = value => typeof value !== 'string' || !value.trim();
const absolute = value => {
  try {
    const url = new URL(value);
    return /^https?:$/.test(url.protocol) && !url.username && !url.password;
  } catch { return false; }
};
const words = text => new Set(normalize(text).match(/[a-z0-9]{4,}/g) || []);

// These checks cover the generator's supported fields. Google determines eligibility.
function inspectSchema(doc) {
  const warnings = new Set();
  const inspect = (node, context) => {
    if (!node || typeof node !== 'object') return warnings.add('Expected a JSON-LD object.');
    if (Array.isArray(node)) {
      if (node.length === 0) warnings.add('Empty JSON-LD array.');
      return node.forEach(entry => inspect(entry, context));
    }
    const vocabulary = node['@context'] || context;
    if (!/^https?:\/\/schema\.org\/?$/.test(vocabulary)) warnings.add('Check the Schema.org context.');
    if (node['@graph']) return inspect(node['@graph'], vocabulary);
    const types = [node['@type']].flat();
    if (types.some(blank) || !types.length) warnings.add('Missing structured data type.');
    if (node.url && !absolute(node.url)) warnings.add('Use an absolute web URL in structured data.');
    if (types.includes('BreadcrumbList')) {
      const list = node.itemListElement;
      if (!Array.isArray(list) || list.length < 2 || list.some((item, i) => {
        const target = item?.item;
        const href = typeof target === 'object' ? target?.['@id'] : target;
        return item?.['@type'] !== 'ListItem' || item.position !== i + 1 ||
          blank(item.name || target?.name) || ((!blank(href) || i < list.length - 1) && !absolute(href));
      })) warnings.add('Check breadcrumb names, positions and URLs. Include at least two ordered ListItems.');
    }
    if (types.some(type => ['Article', 'BlogPosting', 'NewsArticle'].includes(type))) {
      if (blank(node.headline)) warnings.add('Add a descriptive article headline.');
      for (const date of [node.datePublished, node.dateModified]) {
        if (date && (!/^\d{4}-\d{2}-\d{2}/.test(date) || Number.isNaN(Date.parse(date)))) warnings.add('Check article dates.');
      }
      if (node.image && [node.image].flat().some(img => !absolute(img?.url || img))) {
        warnings.add('Supply an absolute article image URL.');
      }
    }
    if (types.includes('FAQPage') && (!Array.isArray(node.mainEntity) || !node.mainEntity.length ||
      node.mainEntity.some(item => item?.['@type'] !== 'Question' || blank(item.name) ||
        item.acceptedAnswer?.['@type'] !== 'Answer' || blank(item.acceptedAnswer?.text)))) {
      warnings.add('Check the FAQ question and answer pairs.');
    }
  };
  const blocks = doc.querySelectorAll('script[type="application/ld+json"]');
  for (const block of blocks) {
    try { inspect(JSON.parse(block.textContent)); }
    catch { warnings.add('Unreadable JSON-LD. Check the syntax.'); }
  }
  return { count: blocks.length, warnings: [...warnings] };
}

// The static publisher emits a single wildcard group and literal path prefixes.
function robotRules(content) {
  let wildcard = false;
  const rules = [];
  for (const line of content.split(/\r?\n/)) {
    const directive = line.split('#')[0].trim().match(/^([\w-]+)\s*:\s*(.*)$/);
    if (!directive) continue;
    const key = directive[1].toLowerCase();
    const value = directive[2].trim();
    if (key === 'user-agent') wildcard = value === '*';
    if (wildcard && value && ['allow', 'disallow'].includes(key)) rules.push({ key, value });
  }
  return rules.sort((a, b) => b.value.length - a.value.length || a.key.localeCompare(b.key));
}

function sitemapCheck(xml, expected, parser) {
  if (!xml?.trim()) return { status: 'Missing', count: 0, problems: expected.length ? ['Create a sitemap for indexable pages.'] : [] };
  const doc = parser.parseFromString(xml, 'application/xml');
  if (doc.querySelector('parsererror') || doc.documentElement.localName !== 'urlset' ||
      doc.documentElement.namespaceURI !== 'http://www.sitemaps.org/schemas/sitemap/0.9') {
    return { status: 'Check XML', count: 0, problems: ['Invalid sitemap XML or namespace.'] };
  }
  const entries = [...doc.querySelectorAll('url')].map(node => node.querySelector('loc')?.textContent.trim());
  const unique = new Set(entries);
  const problems = [];
  if (unique.size !== entries.length) problems.push('Duplicate sitemap URLs.');
  for (const location of unique) {
    if (!absolute(location)) problems.push('Invalid or missing URL.');
    else if (!expected.includes(location)) problems.push('Unexpected URL · ' + location);
  }
  for (const location of expected) {
    if (!unique.has(location)) problems.push('Missing URL · ' + location);
  }
  return { status: problems.length ? 'Check URLs' : 'Parsed', count: entries.length, problems };
}

function repeatedCopy(main) {
  const seen = new Set();
  for (const node of main.querySelectorAll('p, li')) {
    const paragraph = normalize(node.textContent);
    if (paragraph.length < 60) continue;
    if (seen.has(paragraph)) return paragraph.slice(0, 76);
    seen.add(paragraph);
  }
  return '';
}

export function audit(files, base = '', media = []) {
  const parser = new DOMParser();
  const site = new URL(absolute(base) ? base.replace(/\/?$/, '/') : 'https://preview.invalid/');
  const robots = files['robots.txt'] || '';
  const rules = robotRules(robots);
  const rows = [];
  const defects = [];
  const flag = (type, page, detail) => defects.push({ type, page, detail });
  const paths = Object.keys(files).filter(file => file.endsWith('.html') && typeof files[file] === 'string');
  const assetNames = new Set(media.map(m => m.src));
  let blocks = 0;

  for (const file of paths) {
    const doc = parser.parseFromString(files[file], 'text/html');
    const main = doc.querySelector('main') || doc.body;
    const get = (selector, attr) => doc.querySelector(selector)?.getAttribute(attr)?.trim() || '';
    const title = doc.title.trim();
    const description = get('meta[name="description" i]', 'content');
    const canonical = get('link[rel~="canonical" i]', 'href');
    const url = new URL(file === 'index.html' ? '' : file, site);
    const blocked = rules.find(rule => url.pathname.startsWith(rule.value))?.key === 'disallow';
    const noindex = [...doc.querySelectorAll('meta[name="robots" i],meta[name="googlebot" i]')]
      .some(meta => /\b(noindex|none)\b/i.test(meta.content));
    if (!title) flag('title', file, 'Add a page title.');
    if (!description) flag('description', file, 'Add a meta description.');
    if (!canonical || !absolute(canonical) || canonical.includes('#') || doc.querySelectorAll('link[rel~="canonical" i]').length > 1) {
      flag('canonical', file, canonical ? 'Review the canonical URL.' : 'Missing canonical URL.');
    }
    const reading = main.querySelector('.reading-body');
    const h1 = main.querySelector('h1')?.textContent.trim() || '';
    const subhead = (reading || main).querySelector('h2')?.textContent.trim() || '';
    if (!h1 || !subhead) flag('headings', file, !h1 ? 'Add a primary heading.' : 'Add a section heading.');
    for (const img of doc.images) {
      const alt = img.getAttribute('alt');
      // An explicit alt="" marks a decorative image. An absent attribute is different.
      if (alt === null || (alt !== '' && !alt.trim())) flag('alt', file, img.getAttribute('src') || 'Image without alt text');
    }
    const schema = inspectSchema(doc);
    blocks += schema.count;
    if (schema.warnings.length) flag('schema', file, schema.warnings.join(' '));
    const body = reading ? [h1, main.querySelector('.read-intro .lead')?.textContent, reading.textContent].join(' ') :
      [...main.querySelectorAll('h1, h2, h3, p, li, summary')].map(el => el.textContent).join(' ');
    rows.push({
      file, title, description, canonical, h1, subhead, body: normalize(body),
      indexable: !blocked && !noindex, blocked, noindex, url: url.href,
      repeated: repeatedCopy(reading || main), article: !!doc.querySelector('.article-page'),
      ids: new Set([...doc.querySelectorAll('[id]')].map(node => node.id)),
      links: [...doc.querySelectorAll('a[href]')].map(a => ({
        href: a.getAttribute('href').trim(), inBody: main.contains(a) && !a.closest('nav, dialog')
      })), outgoing: new Set(), incoming: new Set()
    });
  }
  const targets = new Map(rows.map(row => [row.file, row]));
  for (const row of rows) {
    for (const { href, inBody } of row.links) {
      if (/^(tel:|mailto:)/i.test(href)) continue;
      try {
        const url = new URL(href, row.url);
        if (!href || !['http:', 'https:'].includes(url.protocol)) throw Error();
        if (url.origin !== site.origin) continue;
        if (!url.pathname.startsWith(site.pathname)) throw Error();
        const file = decodeURIComponent(url.pathname.slice(site.pathname.length)) || 'index.html';
        const dest = targets.get(file);
        if (!dest) {
          if (Object.hasOwn(files, file) || assetNames.has(file)) continue;
          throw Error();
        }
        if (url.hash && !dest.ids.has(decodeURIComponent(url.hash.slice(1)))) throw Error();
        if (dest !== row) {
          dest.incoming.add(row.file);
          if (inBody) row.outgoing.add(file);
        }
      } catch {
        flag('broken', row.file, href || 'Empty link');
      }
    }
    delete row.links;
  }
  for (const row of rows) {
    if (!row.incoming.size && row.file !== 'index.html') flag('orphaned', row.file, 'No links from other published pages.');
  }
  for (const field of ['title', 'description']) {
    const groups = new Map();
    for (const row of rows) {
      const text = normalize(row[field]);
      if (!text) continue;
      if (!groups.has(text)) groups.set(text, []);
      groups.get(text).push(row.file);
    }
    for (const group of groups.values()) {
      if (group.length > 1) for (const file of group) {
        flag(field === 'title' ? 'duplicateTitle' : 'duplicateDescription', file,
          'Matches ' + group.filter(name => name !== file).join(', '));
      }
    }
  }
  for (const m of media) {
    if (m.bytes > 500 * 1024) flag('oversized', m.src, Math.ceil(m.bytes / 1024) + ' KiB. Compress or resize this image.');
    if (blank(m.alt)) flag('alt', m.src, 'Add descriptive alt text in the media library.');
  }
  const eligible = rows.filter(row => row.indexable);
  const expected = [...new Set(eligible.map(row => absolute(row.canonical) ? row.canonical : row.url))];
  const sitemap = sitemapCheck(files['sitemap.xml'], expected, parser);
  for (const problem of sitemap.problems) flag('sitemap', 'sitemap.xml', problem);
  if (!/^\s*user-agent:\s*\*/im.test(robots)) flag('robots', 'robots.txt', 'Missing default crawler rules.');
  if (eligible.length && !robots.includes(new URL('sitemap.xml', site).href)) {
    flag('robots', 'robots.txt', 'Check the sitemap reference.');
  }
  const count = type => defects.filter(issue => issue.type === type).length;
  return {
    published: rows.length, indexable: eligible.length, issues: defects.length,
    missing: count('title') + count('description'), titles: count('title'), descriptions: count('description'),
    duplicates: count('duplicateTitle') + count('duplicateDescription'),
    duplicateTitles: count('duplicateTitle'), duplicateDescriptions: count('duplicateDescription'),
    broken: count('broken'), oversized: count('oversized'), orphaned: count('orphaned'),
    alt: count('alt'), canonical: count('canonical'), headings: count('headings'), schema: count('schema'),
    rows, defects, robots, sitemap, blocks
  };
}

const publicLinks = {
  analytics: ['https://analytics.google.com/', 'Open Google Analytics'],
  consent: ['https://developers.google.com/tag-platform/security/guides/consent', 'Consent setup'],
  enhanced: ['https://support.google.com/analytics/answer/9216061?hl=en', 'Enhanced measurement'],
  console: ['https://search.google.com/search-console/', 'Open Search Console'],
  verification: ['https://support.google.com/webmasters/answer/9008080?hl=en', 'Ownership verification'],
  validate: ['https://search.google.com/test/rich-results', 'Rich Results Test'],
  schema: ['https://validator.schema.org/', 'Schema.org validator'],
  container: ['https://tagmanager.google.com/', 'Google Tag Manager'],
  ads: ['https://ads.google.com/', 'Google Ads']
};

const external = (...keys) => `<div class="report-links">${keys.map(key => {
  const [url, label] = publicLinks[key];
  return `<a href="${url}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`;
}).join('')}</div>`;
const panel = (title, content) => `<section class="panel report-panel"><h2>${title}</h2>${content}</section>`;
const metrics = entries => `<dl class="report-metrics">${entries.map(([key, value]) =>
  `<div><dt>${esc(key)}</dt><dd>${esc(value)}</dd></div>`).join('')}</dl>`;
const table = (columns, rows) => `<div class="table-wrap report-table"><table>
  <thead><tr>${columns.map(col => `<th scope="col">${esc(col)}</th>`).join('')}</tr></thead>
  <tbody>${rows.map(row => `<tr>${row.map(text => `<td>${esc(text)}</td>`).join('')}</tr>`).join('')}</tbody>
</table></div>`;
const save = label => `<button type="button" data-save-config class="btn primary">${label}</button>
  <p class="muted">Changes stay in this browser until you export and deploy a new build.</p>`;
const input = (settings, key, label) => `<label>${label}
  <input data-config="${key}" spellcheck="false" autocomplete="off" value="${esc(settings[key])}"></label>`;
const checkbox = (settings, key, label) => `<label class="report-check">
  <input data-config="${key}" type="checkbox" ${settings[key] ? 'checked' : ''}>${label}</label>`;
const provider = (settings, key, label) => `<label>${label}<select data-config="${key}">
  <option value="">No provider selected</option>
  ${providers[key].map(name => `<option ${settings[key] === name ? 'selected' : ''}>${name}</option>`).join('')}
</select></label>`;

const issueNames = {
  title: 'Missing title', description: 'Missing description', duplicateTitle: 'Duplicate title',
  duplicateDescription: 'Duplicate description', headings: 'Headings', alt: 'Image alt text',
  broken: 'Broken link', oversized: 'Large image', orphaned: 'Orphaned page',
  canonical: 'Canonical URL', schema: 'Structured data', sitemap: 'Sitemap', robots: 'Crawler rules'
};

function diagnostics(result) {
  const grouped = Object.entries(issueNames).map(([key, label]) => {
    const entries = result.defects.filter(item => item.type === key);
    if (!entries.length) return '';
    return `<details><summary>${label} <span class="badge">${entries.length}</span></summary>
      ${table(['File', 'Finding'], entries.map(item => [item.page, item.detail]))}</details>`;
  }).join('');
  return panel('Local audit', `<p>Review the generated HTML and media for ${result.published} published pages. These checks cannot measure rankings or confirm Google indexing.</p>
    ${metrics([
      ['Indexable pages', result.indexable], ['Missing titles', result.titles], ['Missing descriptions', result.descriptions],
      ['Duplicate titles', result.duplicateTitles], ['Duplicate descriptions', result.duplicateDescriptions],
      ['Alt text issues', result.alt], ['Canonical issues', result.canonical], ['Broken links', result.broken],
      ['Orphaned pages', result.orphaned], ['Missing headings', result.headings],
      ['Images over 500 KiB', result.oversized], ['Schema warnings', result.schema]
    ])}
    <h3>Findings by type</h3>${grouped || '<p>No issues found in the local checks.</p>'}
    <p class="muted">Duplicates count affected pages. An empty alt attribute is allowed for decorative images. Size warnings use the media library.</p>`);
}

function crawlReport(result, base) {
  const map = absolute(base) ? new URL('sitemap.xml', base.replace(/\/?$/, '/')).href : '';
  return panel('Crawling and structured data', `
    ${metrics([['Sitemap', result.sitemap.status], ['URLs listed', result.sitemap.count],
      ['Indexable', result.indexable], ['Canonical issues', result.canonical], ['JSON-LD blocks', result.blocks], ['Pages to check', result.schema]])}
    <p>${map ? 'Sitemap URL · <code>' + esc(map) + '</code>' : 'Set the public site URL before publishing to generate canonical addresses and a public sitemap.'}</p>
    <details><summary>Robots configuration</summary><pre>${esc(result.robots || 'Missing robots.txt')}</pre></details>
    <details><summary>Page indexability and canonical URLs</summary>
    ${table(['Page', 'Local rules', 'Canonical URL'], result.rows.map(row => [
      row.file, row.indexable ? 'Allowed' : row.noindex ? 'Noindex' : 'Blocked by robots.txt', row.canonical || 'Missing'
    ]))}</details>
    <p class="muted">The local audit reads the site’s robots rules, page directives and JSON-LD. It checks JSON syntax, context, types, breadcrumb order and selected article and FAQ fields. Test the published URLs separately.</p>
    ${external('validate', 'schema')}`);
}

function assistant(result, state) {
  const pages = new Map(state.pages.map(page => [page.slug.replace(/\.html$/, '') + '.html', page]));
  const terms = row => {
    const ignore = new Set(['home', 'homeowners', 'homeowner', 'safe', 'secure', 'warranty', 'warranties', 'your', 'what', 'when', 'from', 'with', 'that', 'this', 'about', 'does', 'should', 'have', 'there']);
    const page = pages.get(row.file);
    return [...words([row.h1, row.title, page?.keyword, page?.category, page?.tags].join(' '))].filter(word => !ignore.has(word));
  };
  const articles = result.rows.filter(row => {
    const type = pages.get(row.file)?.type;
    return type ? type === 'article' : row.article;
  }).map(row => ({ row, terms: terms(row) }));
  const advice = result.rows.map(row => {
    const page = pages.get(row.file);
    const keyword = normalize(page?.keyword);
    const actions = [];
    if (!row.title || row.title.length > 65 || row.title.length < 20 ||
        result.defects.some(issue => issue.type === 'duplicateTitle' && issue.page === row.file)) {
      const raw = (row.h1 || page?.title || row.title).replace(/\s*[|–—]\s*Ready Home Warranty.*$/i, '').trim();
      const candidate = raw.length > 58 ? raw.slice(0, 59).replace(/\s+\S*$/, '') : raw;
      actions.push(candidate ? 'Try “' + candidate + (candidate.length < 48 ? ' | Ready Home Warranty' : '') + '”.' : 'Write a unique title that explains the page.');
    }
    if (!row.description) actions.push('Summarize the main benefit in a meta description.');
    else if (row.description.length > 165) actions.push('Lead the description with the key point.');
    if (!keyword) actions.push('Choose a focus phrase for this page.');
    else {
      if (!row.body.includes(keyword)) actions.push('Check whether “' + keyword + '” fits the page copy.');
      if (!normalize(row.title).includes(keyword)) actions.push('Consider the focus phrase in the title.');
      if (row.body.split(keyword).length > 6) actions.push('Review repeated uses of the focus phrase.');
    }
    if (!row.h1 || !row.subhead) actions.push('Add a descriptive ' + (!row.h1 ? 'main heading.' : 'subheading.'));
    if (row.repeated) actions.push('Review the repeated passage “' + row.repeated + '…”.');
    if (row.outgoing.size < 2) actions.push('Link to useful next steps within the page copy.');
    const tokens = terms(row);
    const suggestions = articles.filter(entry => entry.row !== row && !row.outgoing.has(entry.row.file))
      .map(entry => ({ page: entry.row, score: entry.terms.filter(w => tokens.includes(w)).length }))
      .filter(entry => entry.score).sort((a,b) => b.score - a.score).slice(0,2)
      .map(entry => entry.page.h1 || entry.page.title);
    return [row.file, actions.join(' ') || 'No writing flags.', suggestions.join(' · ') || 'No matching articles'];
  });
  return panel('SEO writing assistant', `<p>Local rules review your headings, focus phrase, metadata, repeated passages and links. Suggested articles share words with the topic and have no existing link in the main copy.</p>
    <details><summary>Review suggestions for ${advice.length} pages</summary>${table(['Page', 'Writing suggestions', 'Related reading'], advice)}</details>
    <p class="muted">Treat 20–65 title characters and around 165 description characters as editing cues. Search engines choose how much to show. Use natural language and skip suggestions that do not fit.</p>`);
}

function analytics(settings) {
  return panel('Google Analytics 4', `<span class="badge">${settings.enabled ? 'Configured · consent required' : 'Tracking disabled'}</span>
    <p>Live reporting requires a connected Google Analytics property. This studio does not retrieve visitor data.</p>
    <div class="fields">${input(settings, 'measurement', 'Web stream measurement ID (G-)')}
      ${checkbox(settings, 'enabled', 'Enable analytics after opt-in')}
      ${checkbox(settings, 'remember', 'Remember choices for up to 90 days')}</div>
    <p class="muted">Visitors must explicitly allow analytics. Clear the remember option to keep their choice in this tab only. Advertising consent stays off.</p>
    <h3>Events after consent</h3><div class="fields">
      ${Object.entries(eventLabels).map(([key, label]) => checkbox(settings, key, label)).join('')}</div>
    <p class="muted">Quote and contact previews are demonstrations. Events exclude form values.</p>
    ${save('Save analytics settings')}`) +
    panel('Connect and test', `<ol>
      <li>In Analytics Admin, open Data streams and select the web stream. Copy its public measurement ID.</li>
      <li>Turn off enhanced measurement and automatic user-provided data collection. Remove other tags that could duplicate visits or collect form information.</li>
      <li>Review the consent notice, choose events, save, then deploy the updated site over HTTPS.</li>
      <li>Use a fresh browser session. Check that declining loads no Google tag. Allow analytics and confirm a single page view in Realtime. Test the selected demo events.</li>
    </ol>${external('analytics', 'enhanced', 'consent')}`);
}

function searchConsole(settings, result, base) {
  return panel('Google Search Console', `<span class="badge">${settings.verification ? 'Token configured · verification pending' : 'Connection required'}</span>
    <p>Google confirms ownership. This studio has no access to private reports or indexing decisions.</p>
    <ol>
      <li>Add your public URL-prefix property in Search Console. Choose HTML tag verification.</li>
      <li>Paste the public content value from the tag. Save, export and deploy the site, then confirm the tag in the homepage source.</li>
      <li>Select Verify in Search Console. Keep the tag after verification. Submit the sitemap and use URL Inspection for important pages.</li>
    </ol>
    <div class="fields">${input(settings, 'verification', 'Public verification token')}</div>
    ${save('Save verification settings')}${external('console', 'verification')}`) + crawlReport(result, base);
}

function integrations(settings) {
  return panel('Public site identifiers', `<p>Use Analytics to enable opt-in tracking and Search Console to verify ownership. These are public settings. Never paste a password, private token or API key.</p>
    <div class="fields">
      ${input(settings, 'measurement', 'GA4 measurement ID (G-)')}
      ${input(settings, 'verification', 'Search Console verification content')}
      ${input(settings, 'gtm', 'Tag Manager container ID (GTM-)')}
      ${input(settings, 'ads', 'Google Ads conversion ID (AW-)')}
    </div>
    <h3>Delivery preferences</h3><div class="fields">
      ${provider(settings, 'contactProvider', 'Contact delivery')}
      ${provider(settings, 'marketingProvider', 'Email marketing')}
    </div>
    <p>Tag Manager and Ads IDs are planning settings only. The site loads neither a container nor conversion tags. Review the container, consent rules and conversion definitions before implementing either service.</p>
    <p>Provider choices do not connect a service. Sending mail or subscribing a visitor requires a secure server integration and appropriate consent.</p>
    ${save('Save integrations')}${external('container', 'ads')}`);
}

function forms(settings) {
  return panel('Form delivery', `<span class="badge">Demonstration only</span>
    <p>All forms validate in the visitor’s browser. Entries are never delivered to this studio, stored as leads or sent to a provider.</p>
    ${table(['Form', 'Visitor experience', 'Delivery'], [
      ['Quick quote', 'Checks ZIP format and previews the sample selection.', 'Off'],
      ['Full quote form', 'The hero and lower homepage forms preview location, property, coverage, a plan and sample contact details.', 'Off'],
      ['Contact', 'Validates contact details and previews the message.', 'Off']
    ])}
    <div class="fields">${provider(settings, 'contactProvider', 'Preferred contact provider')}
      ${provider(settings, 'marketingProvider', 'Preferred email marketing provider')}</div>
    <p>These choices are for planning. Before enabling delivery, connect a secure server, review spam protection and retention, and add separate marketing consent.</p>
    ${save('Save delivery preferences')}`);
}

export function reportView(tab, result, state) {
  const settings = { ...defaults, ...state.integrations };
  switch (tab) {
    case 'health': return diagnostics(result) + crawlReport(result, state.base);
    case 'seo': return diagnostics(result) + assistant(result, state) + crawlReport(result, state.base);
    case 'analytics': return analytics(settings);
    case 'console': return searchConsole(settings, result, state.base);
    case 'integrations': return integrations(settings);
    case 'forms': return forms(settings);
    default: return '';
  }
}
