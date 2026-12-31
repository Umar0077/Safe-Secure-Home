# Public website research

This review covers the public, homeowner-facing parts of the five requested sites. The design recommendations below apply to a static demonstration.

## How visitors find and compare coverage

- **American Home Shield** pairs a ZIP field with one primary action in the hero. Three plan summaries call out both differences and limits. Its comparison page also addresses cost, effective dates and add-ons. [Home](https://www.ahs.com/) · [Plans](https://www.ahs.com/plans/)
- **Old Republic** introduces service in three steps and names familiar equipment before explaining the difference between a warranty and homeowners insurance. Its quote form identifies buyers, sellers and real estate professionals. [Home](https://www.orhomewarranty.com/) · [Quote](https://www.orhomewarranty.com/get-the-best-coverage)
- **Home Warranty of America** places an item list near the plan summaries. Readers can inspect exclusions and find sample terms alongside pricing qualifications. [Home and plan comparison](https://www.hwahomewarranty.com/)
- **Home Warranty Inc.** links short explanations of the company, service process and covered items to more detail. Its FAQ page opens with basic homeowner questions and leads into contact information. [Home](https://www.homewarrantyinc.com/) · [FAQs](https://www.homewarrantyinc.com/faqs)
- **SquareTrade / Allstate Protection Plans** uses everyday household photography, separates help from shopping and directs shoppers to product categories. [Home](https://www.squaretrade.com/) · [All plans](https://www.squaretrade.com/all-plans/)

## Design implications

1. Give homeowners a short route from the first screen to the quote demo, with a separate route to compare plans without entering information.
2. Explain differences with recognizable systems and appliances. Keep exclusions, limits, fees and waiting periods close to the comparison. Withhold commercial figures and endorsements until the business supplies them.
3. Use a brief sequence to explain the service process, then link to the relevant questions. Keep contact and quote demonstrations visibly labeled before and after the interaction.
4. Let original residential photography establish the setting. Use plain navigation labels and repeat the most useful destinations in the footer.

## Review limits

All five public homepages were readable through web search. Old Republic’s language-specific shopping link failed in the reader, but the linked quote page above was accessible without the language parameter. This was a review of page structure, text, form labels and image descriptions. It did not verify the sites’ exact styles, responsive layouts, animation, loading behavior or private workflows. No forms were submitted.

## Homeowner education

- A home warranty may help pay for eligible breakdowns from ordinary wear. Homeowners insurance generally addresses damage from covered events such as fire. Check the service contract for covered parts, exclusions and dollar limits. [California Department of Insurance](https://www.insurance.ca.gov/01-consumers/105-type/Home-Protection-Contracts.cfm)
- Compare the plan price with any additional deductible or fee per service call. Coverage may extend to only part of an appliance. [Federal Trade Commission](https://consumer.ftc.gov/consumer-alerts/2023/02/so-whats-deal-home-warranties)
- Before arranging repairs, follow the contract’s instructions for contacting the provider and requesting service. Keep a record of the request and the response. Procedures and applicable rules vary by contract and state. [Arizona Department of Insurance and Financial Institutions, page 2](https://difi.az.gov/sites/default/files/Home%20Warranty%20Service%20Contracts%2020201110%20%281%29.pdf#page=2)

## Expansion review

A second review of all five public homepages informed this release. Each observation links to the original publication.

| Visitor task | Public pattern | Ready Home Warranty change |
| --- | --- | --- |
| Get oriented | [American Home Shield](https://www.ahs.com/) pairs a quote journey with an option to inspect the plans and their differences. | Visitors can go straight to the matrix. The ZIP field explains its demonstration status before entry. |
| Understand a contract | [Old Republic](https://www.orhomewarranty.com/) illustrates a distinction between failed equipment and resulting property damage and gives real estate visitors a separate entry point. | A dishwasher example pairs two different questions with a longer insurance article. Buyer and seller guides are searchable. |
| Compare costs | [Home Warranty of America](https://www.hwahomewarranty.com/) places service fee assumptions, effective dates and links to sample terms near the plans. | Provide monthly and annual perspectives, a service fee explanation and a review checklist. Only approved values may appear. |
| Request service | [Home Warranty Inc.](https://www.homewarrantyinc.com/) separates paths to learn about protection, request help and read answers. Its lower navigation groups support links. | A written request example, provider contact guidance and footer shortcuts lead to relevant answers. Avoid implied dispatch. |
| Research a product | [SquareTrade](https://www.squaretrade.com/) separates shopping from help and uses product groups and education links. | Use short navigation labels, separate guide and resource indexes and link related subjects with crawlable anchors. |

Public source navigation includes repeated grouped help and product links on SquareTrade and distinct audience links on HWA. Mobile design here uses a single keyboard-accessible drawer with direct library links. The text review does not measure how competitors behave on physical phones. Trust signals such as ratings and credentials need evidence before use.

## Search implementation references

Use descriptive visible page paths with ordered positions and names for [BreadcrumbList](https://developers.google.com/search/docs/appearance/structured-data/breadcrumb). Use applicable fields for [Article](https://developers.google.com/search/docs/appearance/structured-data/article), avoiding invented authorship or publication dates. The [sitemap guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap) informs the choice of absolute canonical links. Local validation only checks emitted fields and structure. Check public URLs with the [Rich Results Test](https://search.google.com/test/rich-results) after deployment.

## Quote forms

The [Home Warranty USA](https://www.homewarrantyusa.us/) public form shows five stages and starts with location. [Home Warranty of America](https://www.hwahomewarranty.com/) asks about the visitor’s role and includes contact fields, and [American Home Shield](https://www.ahs.com/) uses address and ZIP details. [ConsumerAffairs](https://www.consumeraffairs.com/) offers category-specific comparison prompts. [Consumer’s Best](https://www.consumersbest.org/) groups topics for browsing. Ready Home Warranty keeps the quick ZIP preview and adds an independent five-step experience with sample inputs, selectable priorities, plan review and a local summary. No external form was completed or submitted.

## Ready Home Warranty policies

The six internal policy pages describe the local demonstration and its optional analytics settings. Before accepting requests, review actual data handling, partners, marketing permissions and request channels with the business owner and legal counsel.

- The [California Attorney General’s CCPA guide](https://oag.ca.gov/privacy/ccpa) informed the consumer rights overview.
- The FTC explains the scope of the [National Do Not Call Registry](https://consumer.ftc.gov/articles/national-do-not-call-registry-faqs), how to handle [unexpected calls](https://consumer.ftc.gov/articles/phone-scams) and what to check in [home warranty service contracts](https://consumer.ftc.gov/consumer-alerts/2023/02/so-whats-deal-home-warranties).
