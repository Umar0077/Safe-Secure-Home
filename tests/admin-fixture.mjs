import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';

const root = new URL('../', import.meta.url);
export const origin = 'http://localhost:3000/';

// Intercept all browser requests locally, including the sign-in page and ZIP assets.
export async function serveBuild(page, errors) {
  await page.context().route('**/*', async route => {
    const request = route.request();
    const url = new URL(request.url());
    const path = url.pathname.slice(1) + (url.pathname.endsWith('/') ? 'index.html' : '');
    const allowed = /^(?:(?:admin|assets)(?:\/[\w-]+)*\/[\w.-]+|studio\/index\.html|[a-z0-9-]+\.html)$/.test(path);
    if (url.origin !== new URL(origin).origin || request.method() !== 'GET' || url.search || !allowed) {
      errors.push('Unexpected request to ' + url.origin + url.pathname);
      return route.abort();
    }
    try {
      await route.fulfill({ path: fileURLToPath(new URL(path, root)) });
    } catch {
      errors.push('Could not load ' + path);
      await route.abort();
    }
  });
}

export async function openAdmin(page, section = '') {
  await page.goto(origin + 'admin/index.html' + (section ? '#' + section : ''));
  const login = page.locator('#admin-login');
  await login.locator('#admin-email').fill('admin@readyhomewarranty.test');
  await login.locator('#admin-password').fill('HomeDemo!26');
  await login.locator('[type=submit]').click();
  await page.locator('#work h1').waitFor();
}

export function assertPublicArchive(files) {
  for (const name of Object.keys(files)) {
    assert.doesNotMatch(name, /(?:^|[\\/])(?:admin|studio)(?:[\\/.-]|$)|\.json$/i,
      'Private file in the public archive ' + name);
  }
}
