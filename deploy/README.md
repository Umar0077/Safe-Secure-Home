# Ready Home Warranty hosted preview

The static site serves `/admin` and `/admin/` through two separate sign-in paths. Studio keeps edits in the browser for the current scheme, hostname and port. There is no shared server workspace or automatic publishing. Export and deploy the public ZIP to publish changes.

## Choose the sign-in path

- **Public HTTP** at `http://PUBLIC_IP:8085/admin/` downloads an encrypted, password-protected Studio ZIP. The login code checks the email and password in the browser without transmitting the password. Anyone can download the encrypted file.
- **HTTPS and trusted SSH forwarding** use a separate Nginx account. HTTP Basic authentication protects the editor script. Keep that password exclusive to these protected connections. [HTTP Basic authentication](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Authentication)

**Limit public HTTP to demo data.** The encrypted ZIP cannot protect a login page or script modified in transit. An attacker could capture the password or alter the editor. Use a unique, high-entropy demo password that you never reuse, and keep private backups off this origin. [Transport security](https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Transport_Layer_Security)

## Build and provision

1. Run `npm ci` on a fresh checkout, then `npm run build:hosted`. If running `npm run test:hosted` with Chrome installed, do so before provisioning because it rebuilds the hosted output.
2. Run `node src/pack-workspace.mjs` with two lines on standard input. Supply the dedicated demo email on the first line and a fresh, randomly generated high-entropy password on the second. End the input after the second line. Use a trusted input source that keeps secrets out of shell history, logs and command arguments.
3. The packer writes `test-results/hosted-admin/admin/workspace.zip` and updates `test-results/hosted-admin.zip` to include the encrypted workspace. Repeat this step after each hosted build. Keep the complete hosted archive outside public folders.

## Server layout

Use versioned release directories under `/var/www/safe-secure-home/releases/` and switch symlinks only after verification. Retain the previous release to allow a rollback.

- `current` points at the extracted public website ZIP with `index.html` at its root.
- `hosted` points at an independent release. Place the hosted archive’s `admin/` contents in `hosted/login/admin/` and move `studio.js` to `hosted/private/studio.js` before activating the release. Serve `hosted/login/admin/workspace.zip` at `/assets/admin-login/workspace.zip`.
- Keep the Nginx credentials file at `/etc/nginx/safe-secure-home.htpasswd` outside all web roots. Use an email address and a dedicated random password with a bcrypt hash. Only root and the Nginx worker group need read access. Use an interactive password prompt when updating the file.

The [Nginx template](nginx-direct.conf.template) serves the site on the VM's port 80. Use the default listener only when it belongs to this site. Replace `__GATEWAY_IP__` with the trusted reverse proxy address. The proxy must set `X-Forwarded-Proto` from the actual connection and strip any client-supplied value. Verify the existing site's configuration and run `nginx -t` before a graceful reload.

Map public port 8085 to the VM’s port 80. Forward GET and HEAD requests for `/admin`, `/admin/` and the public login files under `/assets/admin-login/`, including the encrypted ZIP. For HTTPS sign-in, forward `/admin/studio.js` with the Authorization header intact and disable caching for the protected response. Keep every other private path inaccessible.

## Trusted SSH access

From a trusted computer, verify the SSH host key and run the following command with the server's actual SSH port and account.

```sh
ssh -NT -o ExitOnForwardFailure=yes -o ServerAliveInterval=30 -L 127.0.0.1:8085:127.0.0.1:80 -p SSH_PORT USER@SERVER
```

Leave the connection running. Open [the private login](http://127.0.0.1:8085/admin/) in a browser on that computer and use the separate Studio credentials. Close the SSH session to stop forwarding. If port 8085 was already occupied, stop and verify the listener before entering any credentials.

Check the homepage and both admin entry URLs. Verify that public HTTP can fetch the encrypted ZIP and open the demo with its separate login. Confirm that `/admin/studio.js` rejects unauthenticated requests with HTTP 401 over SSH or HTTPS and HTTP 403 over public HTTP. Check sign-in, changing panels, sign-out and the other virtual hosts after deployment.

## Move to a permanent domain

Export a private JSON backup from the current browser first. Configure the domain and HTTPS, update the trusted proxy settings, preserve the editor access rules, and repeat the checks. When the release is ready for indexing, set the final HTTPS address for the public export. Restore the workspace backup on the new origin.
