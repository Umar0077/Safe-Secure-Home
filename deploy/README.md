# Safe Secure Home hosted preview

The public website runs as static files. Nginx verifies the hosted editor request. Studio saves changes in the browser and generates a downloadable public ZIP. There is no shared database or automatic publishing.

## Build and verify

Use `npm ci` on a fresh checkout and run `npm run test:hosted` with Chrome installed. This builds the standard website ZIP and a separate `test-results/hosted-admin.zip`. Keep the latter outside every public folder. The automated test simulates a web server and checks both accepted and rejected logins.

## Server layout

Use versioned release directories under `/var/www/safe-secure-home/releases/` and switch symlinks only after verification. Retain the previous release to allow a rollback.

- `current` points at the extracted public website ZIP with `index.html` at its root.
- `hosted` points at an independent release. Put the admin archive's `admin/` directory in `login/admin/` and move `studio.js` out to `private/studio.js` before activating the release.
- Keep the Nginx credentials file at `/etc/nginx/safe-secure-home.htpasswd` outside all web roots. Use an email address and a dedicated random password with a bcrypt hash. Only root and the Nginx worker group need read access. Use an interactive password prompt when updating the file.

The [Nginx template](nginx-direct.conf.template) serves the site on the VM's port 80. Use the default listener only when it belongs to this site. Replace `__GATEWAY_IP__` with the trusted reverse proxy address. The proxy must set `X-Forwarded-Proto` from the actual connection and strip any client-supplied value. Verify the existing site's configuration and run `nginx -t` before a graceful reload.

Forward GET and HEAD requests for `/admin`, `/admin/` and the public login files under `/assets/admin-login/` to this VM. The page stays at the requested address. For HTTPS sign-in, also forward `/admin/studio.js` with the Authorization header intact and disable caching for the protected response. Keep every other private path inaccessible. The public HTTP page accepts no passwords.

## Private access while waiting for HTTPS

From a trusted computer, verify the SSH host key and run the following command with the server's actual SSH port and account.

```sh
ssh -NT -o ExitOnForwardFailure=yes -o ServerAliveInterval=30 -L 127.0.0.1:8085:127.0.0.1:80 -p SSH_PORT USER@SERVER
```

Leave the connection running. Open [the private login](http://127.0.0.1:8085/admin/) in a browser on that computer and use the separate Studio credentials. Close the SSH session to stop forwarding. If port 8085 was already occupied, stop and verify the listener before entering any credentials.

Check the homepage and both admin entry URLs. Verify that the protected editor rejects anonymous access with HTTP 401 on the private connection or HTTPS and 403 from public HTTP. Test sign-in, changing panels, sign-out and the other virtual hosts after deployment.

## Move to a permanent domain

Export a private JSON backup from the current browser first. Configure the domain and HTTPS, update the trusted proxy settings, preserve the editor access rules, and repeat the checks. When the release is ready for indexing, set the final HTTPS address for the public export. Restore the workspace backup on the new origin.
