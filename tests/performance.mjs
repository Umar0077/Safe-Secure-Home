// Run after the static build. Only public site assets are served, on a temporary loopback port.
import { once } from 'node:events';
import { mkdir, readFile, writeFile, readdir } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname } from 'node:path';
import { launch } from 'chrome-launcher';
import lighthouse, { desktopConfig } from 'lighthouse';

const root = new URL('../', import.meta.url);
const results = new URL('test-results/', root);
const summary = new URL('lighthouse-summary.json', results);
const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript',
  '.svg': 'image/svg+xml', '.webp': 'image/webp', '.woff2': 'font/woff2',
  '.txt': 'text/plain', '.xml': 'application/xml'
};
const host = '127.0.0.1';
const server = createServer(async (request, response) => {
  try {
    const file = new URL(request.url, 'http://' + host).pathname.slice(1) || 'index.html';
    if (!/^(?:[a-z0-9-]+\.html|robots\.txt|sitemap\.xml|assets\/(?:images\/|fonts\/)?[\w-]+\.(?:css|js|svg|webp|woff2))$/.test(file)) {
      response.writeHead(404).end();
      return;
    }
    const data = await readFile(new URL(file, root));
    response.writeHead(200, { 'Content-Type': types[extname(file)], 'Content-Length': data.length });
    response.end(data);
  } catch {
    response.writeHead(404).end();
  }
});

function finding(audit) {
  const item = { id: audit.id, title: audit.title, value: audit.displayValue || audit.errorMessage || '' };
  // Retain actionable public selectors without storing the page source or full traces.
  const nodes = [];
  function collect(rows = []) {
    for (const row of rows) {
      const node = row.node || row;
      if (node.selector) nodes.push({ selector: node.selector, explanation: node.explanation });
      if (Array.isArray(row.items)) collect(row.items);
    }
  }
  if (Array.isArray(audit.details?.items)) collect(audit.details.items);
  if (nodes.length) item.nodes = nodes.slice(0, 10);
  return item;
}

function summarize(page, profile, lhr) {
  if (!lhr || lhr.runtimeError) throw Error(lhr?.runtimeError?.message || 'Lighthouse returned no result.');
  const value = key => lhr.audits[key]?.numericValue;
  const scores = {};
  const findings = {};
  for (const [name, category] of Object.entries(lhr.categories)) {
    if (category.score == null) throw Error('No score for ' + name);
    scores[name] = Math.round(100 * category.score);
    findings[name] = category.auditRefs.map(ref => lhr.audits[ref.id])
      .filter(a => a && (a.errorMessage || (a.score != null && a.score < 0.9)))
      .map(finding);
  }
  return {
    page, profile, lighthouse: lhr.lighthouseVersion, measuredAt: lhr.fetchTime,
    method: lhr.configSettings.throttlingMethod, scores,
    metrics: {
      firstContentfulPaintMs: value('first-contentful-paint'),
      largestContentfulPaintMs: value('largest-contentful-paint'),
      speedIndexMs: value('speed-index'),
      totalBlockingTimeMs: value('total-blocking-time'),
      cumulativeLayoutShift: value('cumulative-layout-shift'),
      transferBytes: value('total-byte-weight')
    },
    warnings: lhr.runWarnings, findings
  };
}

const runs = [['index.html', 'mobile'], ['index.html', 'desktop']];
for (const file of (await readdir(root)).filter(name => /^[a-z0-9-]+\.html$/.test(name))) {
  if ((await readFile(new URL(file, root), 'utf8')).includes('property="og:type" content="article"')) {
    runs.push([file, 'mobile']);
    break;
  }
}
await mkdir(results, { recursive: true });
const report = [];
let chrome;
try {
  server.listen(0, host);
  await once(server, 'listening');
  // Windows Chrome does not consistently write its dynamic DevTools port to stderr.
  const probe = createServer().listen(0, host);
  await once(probe, 'listening');
  const port = probe.address().port;
  await new Promise(resolve => probe.close(resolve));
  chrome = await launch({ port, chromeFlags: ['--headless=new', '--disable-extensions', '--no-first-run'] });
  for (const [file, profile] of runs) {
    const url = 'http://' + host + ':' + server.address().port + '/' + file;
    const result = await lighthouse(url, {
      port: chrome.port, output: 'json', logLevel: 'error',
      onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo']
    }, profile === 'desktop' ? desktopConfig : undefined);
    const entry = summarize(file, profile, result?.lhr);
    report.push(entry);
    console.log(file, profile, entry.scores, entry.metrics);
    await writeFile(summary, JSON.stringify(report, null, 2) + '\n');
  }
  if (runs.length < 3) console.warn('No public article was found in this build.');
  console.log('Saved test-results/lighthouse-summary.json');
} finally {
  server.close();
  server.closeAllConnections();
  chrome?.kill();
}
