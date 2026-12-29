# Safe Secure Home hosted preview

The public website runs as static files. Nginx verifies the hosted editor request. Studio saves changes in the browser and generates a downloadable public ZIP. There is no shared database or automatic publishing.

## Build and verify

Use `npm ci` on a fresh checkout and run `npm run test:hosted` with Chrome installed. This builds the standard website ZIP and a separate `test-results/hosted-admin.zip`. Keep the latter outside every public folder. The automated test simulates a web server and checks both accepted and rejected logins.

## Server layout

Use versioned release directories under `/var/www/safe-secure-home/releases/` and switch symlinks only after verification. Retain the previous release to allow a rollback.

- `current` points at the extracted public website ZIP with `index.html` at its root.
- `hosted` points at an independent release. Put the admin archive's `admin/` directory in `login/admin/` and move `studio.js` out to `private/studio.js` before activating the release.
- Keep the Nginx credentials file at `/etc/nginx/safe-secure-home.htpasswd` outside all web roots. Use an email address and a dedicated random password with a bcrypt hash. Only root and the Nginx worker group need read access. Use an interactive password prompt when updating the file.

The [Nginx template](nginx-preview.conf.template) assumes a local Cloudflare tunnel forwarding to `127.0.0.1:80`. Replace `__TUNNEL_LABEL__` with the assigned DNS label and `__TUNNEL_HOST__` with the full hostname. Validate the configuration with `nginx -t` before a graceful reload. The editor bundle requires authorization and has a private, no-store cache policy. The public login form requests it over HTTPS and keeps no password in browser storage.

Check the homepage, admin login, rejection of incorrect credentials, successful login, sign-out and a fresh anonymous editor request returning HTTP 401. Confirm that the default IP host exposes no admin files. Check the other virtual hosts before and after the reload.

## Move to a permanent domain

Export a private JSON backup from the preview first. A temporary tunnel URL can change and its browser storage is separate from the future domain. Keep a local backup of all work. For a permanent hostname, configure the domain and HTTPS, update the host and trusted proxy settings for that ingress, preserve the editor access rules, and repeat the checks. When the release is ready for indexing, set the final HTTPS address for the public export. Restore the workspace backup in the new browser origin.
