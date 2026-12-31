# Ready Home Warranty integrations and SEO review

The default public build needs no credentials. Analytics is off, Search Console has no verification tag, and forms only show a local preview. Studio saves choices in this browser. Export a fresh build and deploy the public files for changes to reach visitors.

## Enable analytics

1. Open [Google Analytics](https://analytics.google.com/), choose the property, and open **Admin → Data streams → Web**. Copy the public measurement ID beginning with `G-`. Studio validates the format only. [Measurement ID help](https://support.google.com/analytics/answer/12270356?hl=en)
2. Disable enhanced measurement for this stream, including automatic history-based page views and form interactions. Turn off automatic user-provided data collection. Check that the host, another plugin or a tag manager does not inject a second Analytics tag. A history listener can generate page views even with automatic page views disabled in code. [Google’s page view guide](https://developers.google.com/analytics/devguides/collection/ga4/views) · [Enhanced measurement](https://support.google.com/analytics/answer/9216061?hl=en)
3. Review privacy disclosures, consent choices, retention and any requirements for your audience before enabling measurement. Keep personal information out of titles, canonical paths, query strings and advertising parameters. [Google’s guidance on personal information](https://support.google.com/analytics/answer/6366371?hl=en)
4. In **Analytics**, paste the ID, choose events, review consent storage and enable the integration. Save and deploy the updated files over HTTPS. The generated HTML contains public configuration only. The browser does not load the Google tag until a visitor opts in.
5. Open a fresh browser profile. Before making a choice, check the Network panel for Google tag or Analytics requests. Decline and check again. Open **Analytics preferences** in the footer and allow measurement. Verify a single page view and chosen events in [Realtime](https://support.google.com/analytics/answer/9271392?hl=en). Browser privacy controls and content blockers can prevent delivery. Studio cannot confirm receipt.

### Consent and privacy

- The implementation uses an explicit opt-in. Before the first grant, no Google script or data layer is initialized by Ready Home Warranty. The tag receives denied defaults, followed by permission for analytics storage only. Advertising consent stays denied. [Consent mode](https://developers.google.com/tag-platform/security/concepts/consent-mode) · [Google tag consent commands](https://developers.google.com/tag-platform/security/guides/consent)
- When remembered, the decision lasts up to 90 days in local storage. With remembering off it uses tab session storage. The decision is scoped to the measurement ID and chosen event list. When storage is unavailable it applies to the current page only. Global Privacy Control, local files and embedded Studio previews suppress the integration.
- Choosing Decline in the footer stops further site events, sets the tag's disable flag and updates consent. Revocation cannot recall previously transmitted data. Existing cookies can be removed through browser settings. [Google’s privacy controls](https://developers.google.com/tag-platform/security/guides/privacy)
- The implementation sends fixed event names and a same-origin public canonical path. It discards query strings and fragments, uses a path-derived title and overrides the referrer. No ZIP code, message, email address, entered text or selected form value is attached. If the canonical URL is missing or unsuitable, the page is grouped under the site root. [Analytics configuration reference](https://developers.google.com/analytics/devguides/collection/ga4/reference/config)

### Event definitions

| Event | Trigger |
| --- | --- |
| `page_view` | First consented initialization for the document. Automatic page views are disabled. |
| `quote_click` | Visitor activates a quote button. |
| `quote_start` | First input in either five-step quote form or the quick quote dialog. |
| `quote_complete` | First valid quote preview in this document. |
| `coverage_interaction` | Visitor chooses a category, item or guide. |
| `plan_select` | Visitor chooses a plan, checks a plan option or activates a comparison highlight. |
| `contact_start` | First input in the contact form. |
| `contact_preview` | First valid message preview in this document. |
| `article_engagement` | Scrolling brings the midpoint of the article body into view or above it. |

Preview events measure demo interactions. Neither form delivers a lead, requests service or makes a purchase. Google may collect its own lifecycle events once the tag is enabled. Run `node tests/integrations.mjs` for the local Chrome checks. These use synthetic pages and intercept all requests. A live property and deployed site are still needed to verify Google’s reporting.

## Verify ownership and submit a sitemap

1. Set the public URL and inspect Site Health. Review canonical URLs, the generated sitemap and the crawler rules for the intended host.
2. In [Search Console](https://search.google.com/search-console/), select the correct **URL-prefix** property and choose HTML tag verification. Copy the public `content` value into **Search Console** in Studio. Domain properties use DNS verification. [Google’s ownership verification instructions](https://support.google.com/webmasters/answer/9008080?hl=en)
3. Save and publish. Inspect the live homepage source and confirm that its head contains the matching `google-site-verification` meta tag. Click **Verify** in Google and retain the tag. Studio can confirm only the presence of the configuration.
4. Submit the displayed sitemap URL. Check a sample of URLs through URL Inspection and review crawl errors. At a subdirectory deployment, coordinate the origin’s root `robots.txt` with the host. Google needs crawl access to read a page-level noindex directive. [Sitemap guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap) · [Robots file location](https://developers.google.com/crawling/docs/robots-txt/robots-txt-spec) · [Noindex](https://developers.google.com/search/docs/crawling-indexing/block-indexing)

## What the local audit measures

- **Pages and links** come from the generated HTML. The audit looks for missing or repeated metadata, heading gaps, absent alt attributes, media-library alt text, internal file and fragment targets, and pages without inbound links. An empty alt attribute is valid for decoration. The 500 KiB media threshold is a project guideline.
- **Indexability** means the generated wildcard robots rules allow crawling and the page lacks a noindex directive. The audit checks the publisher’s literal path rules, HTTP(S) canonical URLs and sitemap membership. It cannot see host redirects, response headers, live errors or search engine decisions. [Canonical guidance](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)
- **Structured data** checks JSON syntax, Schema.org context, type declarations, ordered breadcrumb entries, selected article fields and FAQ structure. Google’s breadcrumb guidance calls for at least two list entries. Article headline, dates and images are editorial recommendations. These rules cover a subset of Google’s guidance. They cannot establish eligibility for enhanced results. [Breadcrumbs](https://developers.google.com/search/docs/appearance/structured-data/breadcrumb) · [Article](https://developers.google.com/search/docs/appearance/structured-data/article) · [Rich Results Test](https://search.google.com/test/rich-results) · [Schema validator](https://validator.schema.org/)
- **Writing suggestions** use local rules for focus phrases, title length, repeated passages, links and shared topic words. Google may choose different titles and descriptions or truncate them for the available space. [Title guidance](https://developers.google.com/search/docs/appearance/title-link) · [Snippet guidance](https://developers.google.com/search/docs/appearance/snippet)

## Services awaiting implementation

**Integrations** stores optional public Tag Manager and Ads IDs and preset provider names for planning. Neither ID activates a tag. Review any container contents, conversion definitions and consent requirements before adding those services. Keep demo previews separate from live conversion events. [Tag Manager setup](https://support.google.com/tagmanager/answer/14847097?hl=en)

Contact delivery and email subscriptions need a secure service integration, spam protection, data retention decisions and appropriate consent. There is no private API access to Analytics or Search Console. Keep service credentials, OAuth tokens, SMTP passwords and API secrets out of Studio, public assets and exported content.
