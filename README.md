# Ready Home Warranty

Open the [local site](http://localhost:3000/), [full quote demo](http://localhost:3000/index.html#quote-form) or [Admin Studio](http://localhost:3000/admin/). The public site consists of 50 static HTML pages with local fonts, images, CSS and JavaScript.

## Run it again

From the project directory, run the following command in PowerShell if the preview server is stopped.

```powershell
python -m http.server 3000 --bind 127.0.0.1
```

This is a loopback file preview. The public demos also work when you open the HTML files directly. Use the preview server to run the local edition of Studio.

## Sign in to the local demo

Open [http://localhost:3000/admin/](http://localhost:3000/admin/). Older `/studio/` bookmarks redirect here. Select **Fill in details**, then **Sign in**. The page also displays the local demo credentials for manual entry.

The session survives reloads in this tab. Choose **Sign out** in the sidebar to end it. Your saved workspace and drafts remain available in the same browser profile at the same hostname and port.

## Hosted admin preview

Open `/admin` or `/admin/` on the hosted site. Choose the credentials for your connection.

- **Public HTTP on port 8085** uses a dedicated demo login. Open `http://PUBLIC_IP:8085/admin/`. The browser downloads a password-protected, encrypted Studio ZIP and checks the email and password locally. The supplied login code does not send the password to the server.
- **HTTPS or a trusted SSH connection** uses a separate account protected by Nginx HTTP Basic authentication. After connecting through SSH, open [the forwarded login on this computer](http://127.0.0.1:8085/admin/). Local demo credentials work only on the local preview.

**Use only sample data and a unique, randomly generated password for public HTTP.** Someone on the network could change the login page or script in transit and capture what you type. Never enter the protected account password on public HTTP. [How HTTPS protects page integrity](https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Transport_Layer_Security)

Sign in again after refreshing. Edits stay in this browser at the same scheme, hostname and port. Studio has no shared server workspace and never publishes automatically. Export a private JSON backup before changing addresses and restore it only in a trusted workspace.

See the [hosted deployment notes](deploy/README.md) for provisioning the encrypted editor and configuring the protected login. The standard website ZIP excludes the editor.

## Make and publish edits

1. In Studio, pick Website Pages, Blog Management, Coverage Management or Content Editor. Ctrl+K finds tools and content. Core pages have editable text and supported sections. Use additional blocks for formatted content.
2. Preview your work. **Save changes** writes to this browser. A pending edit has one autosave slot. Resume it from the banner after reloading. Save a draft before switching to another entry to keep multiple drafts. Drafts stay out of the public files. Choose **Published** on a saved page to include it in the next build.
3. Manage the comparison under Plan Management. The three illustrative plans share the original eleven comparison rows. Price and fee fields appear only after explicit approval. Revising a plan clears the approval. Examples remain non-purchasable.
4. Add and replace photos under Media Library. Provide descriptive alt text. Check the desktop and mobile previews under Design Settings. Use the navigation panel for link order and footer copy.
5. Choose Settings → **Export JSON backup**. Store it privately. To restore, select **Restore JSON** and choose a backup. Studio validates the structure and image data before applying it and downloads the old workspace on confirmation. Recheck tracking and price approvals after a restore.
6. For a demo, leave the public URL empty. Indexing stays off. For a reviewed release, specify the final HTTPS address in Publishing, including any subdirectory. Review SEO Manager, Site Health and the per-page indexing controls. Open [integration instructions](docs/integrations.md) for consent, Google verification and optional connections.
7. Select Publishing → **Export static ZIP**. Extract the ZIP to a clean folder. Preview the files and upload only the extracted contents to your static host. Check the public domain, sitemap, links, redirects, consent, accessibility and forms after deployment. Replace the previous release so removed pages do not linger.

Run `npm ci` and `npm run build` to create `Ready-Home-Warranty-Website.zip` with indexing and tracking disabled by default. The browser-generated ZIP contains your saved Studio changes. Both public ZIPs exclude `admin/` and `studio/`. A Studio export does not overwrite source files, the local preview at the root or any public host. Do not upload the project directory, Studio, backups or source code to a public host.

## Local storage and launch boundaries

Studio checks the demo details in your browser. It provides no production authentication, synchronization or recovery service. Anyone who can use the same browser profile can change local content. Browser quotas apply, especially to uploaded images. Clearing site data removes local work. Use trusted backups and do not enter real passwords, private API tokens or personal customer data. Keep the local server bound to loopback.

All quote and contact forms run locally with sample information. They do not send or store entries. The full quote form includes the 50 states and DC as location choices for the demo. This is not a claim of service availability. No payment, customer dashboard, authorization, dispatch, claims handling or purchase flow is present. The homepage has two independent five-step quote forms, one in the hero and one after the FAQs. Both support sample data, editing and reset. The footer links to the lower form and six Ready Home Warranty policy pages.

Before a commercial release, obtain approval for territory, plan agreements, pricing, limits, exclusions, waiting periods, contact channels, disclosures and privacy terms. Review all six policy pages against the actual business practices and add working contact and privacy request channels. Connect an appropriate delivery service before changing the demo notices.

## Source build and checks

Use Node and npm in this project. On a fresh checkout run `npm ci` followed by `npm run build` to regenerate the default site, icons, media manifest, Studio bundle and public ZIP. This command reads the source templates, independent of browser edits. The optional `SITE_URL` environment variable supplies the final HTTPS address for a source build.

- `npm run lint` checks source, Studio modules and tests.
- `npm test` exercises public journeys, carousel timing, consent, Studio, media and forms in installed Chrome.
- `node tests/site.mjs --axe` includes automated WCAG checks for all pages. `npm run test:layouts` adds compact, laptop, large and 4K checks and Studio accessibility scans.
- `npm run test:performance` uses Lighthouse with a temporary loopback site and headless Chrome. Scores vary by environment.

[Implementation report](docs/implementation.md) · [Research](docs/references.md) · [Design](docs/design.md) · [Equipment sources and photos](docs/guide-sources.md) · [Article sources](docs/article-sources.md) · [Hero photography](docs/carousel.md) · [People photography](docs/people-photos.md) · [Service photography](docs/service-photos.md)
