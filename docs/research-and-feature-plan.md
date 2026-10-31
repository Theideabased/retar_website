# Retar: research and feature plan

Research date: 31 October 2026. These are complementary reference platforms, not confirmed Retar partners. Observations are based on the linked public pages; suggested Retar features below are our interpretation. No competitor outcomes, pricing, or user counts have been attributed to Retar.

## Positioning

Retar can connect four steps: learn practical skills, describe those skills in a CV, discover relevant opportunities, and keep learning with a community. This is a useful bridge between a training website and an opportunity directory. Retar's confirmed figures are **300+ active learners** and **30+ trainings**. The original homepage's larger impact statistics, founding date, award claim, testimonial, and volunteer count were not supported by the supplied information, so they were removed.

## Comparable platforms

| Platform and source | What the public page offers | Useful pattern for Retar | Applied now |
| --- | --- | --- | --- |
| [ALX community](https://www.alxafrica.com/community/) | Peer connections, networks, guidance, and learner stories alongside a wider training ecosystem. | Connect training with an ongoing learner community. Use genuine learner stories once supplied and approved. | Community page, learning journey, and planned WhatsApp/YouTube spaces. No invented testimonials. |
| [Jobberman](https://www.jobberman.com/) | Job search, career tools, advice, and a learning catalogue. Its [CV service FAQ](https://help-center.jobberman.com/portal/en/kb/articles/cv-services-frequently-asked-questions) describes professional-document support. | Give visitors an immediate, practical career action alongside learning information. | A prominent external CV builder in the header, homepage, directory, footer, and grant preparation checklist. |
| [Opportunity Desk](https://opportunitydesk.org/) | An opportunity directory with grants, scholarships, fellowships, other categories, and dated opportunity posts. | Separate discovery from application. Eventually publish category, eligibility, deadline, and original provider link for every listing. | External directory link and an honest empty state for Retar listings. No speculative open grants or deadlines. |
| [Opportunities for Africans](https://www.opportunitiesforafricans.com/) | Scholarships, internships, fellowships, training, and other opportunities organised for African readers, with application deadlines in listings. | Clear categories and relevance to the learner's location make a directory easier to use. | Second external directory resource. Retar's own listings and filters remain future work. |
| [ScholarshipAir subscription page](https://www.scholarshipair.com/subscribe) | Scholarship alerts and social channel connections. Its [privacy policy](https://www.scholarshipair.com/policy) describes collecting email addresses for updates. | Put subscriptions and community access near opportunity discovery. Clearly explain data use when collecting addresses. | Dedicated “Subscribe to grants” section, explicitly marked coming soon. No data is collected. |
| [Grants.gov subscriptions](https://www.grants.gov/connect/manage-subscriptions) | Updates for new opportunities, saved searches, and selected opportunities. This is a US-specific service, used here as an interaction reference rather than an audience recommendation. | Later allow readers to choose relevant topics and follow individual opportunities instead of receiving everything. | Future subscription requirements documented below; no implied Retar integration. |

## CV destination

All “Build CV” / “Build your resume” actions use the supplied URL exactly:

https://www.mantajobs.com/resume-builder/begin

The research browser could not retrieve this page (cache miss), so the builder's features, fees, account requirements, accessibility, and output quality were not independently verified. We do not claim it is free, affiliated with Retar, or guarantees hiring outcomes. Links open in a new tab and announce the external destination to screen readers.

## Current site structure

- `/`: Retar introduction, confirmed statistics, resource cards, learning journey, channels, grants call to action.
- `/about`: mission, focus, and confirmed community statistics.
- `/programs`: digital literacy, STEM, career readiness, and research focus; new enrolments marked coming soon. These are focus descriptions rather than an invented catalogue of 30 named courses.
- `/explore`: the requested page showing the site's different pages and services, with availability labels.
- `/grants`: apply-for-a-grant section, external directories, an application preparation checklist, subscription section, and FAQs.
- `/community`: WhatsApp and YouTube cards with clear availability states.

The homepage, navigation, and footer now link only to implemented pages, valid on-page sections, or explicit external resources. Placeholder social links, contact details, legal links, donation links, and the nonfunctional email form were removed rather than presented as live services.

## What should come next

1. **Official channels.** Add the owner's WhatsApp and YouTube URLs to the environment variables described in the README. This activates the existing channel cards and footer links. The owner said they will add the links later.
2. **Training catalogue.** Supply confirmed course titles, descriptions, delivery mode, level, cost, dates, facilitators, and registration destination. Then make genuine course detail pages and registration actions.
3. **Curated opportunity listings.** Add an editorial workflow and records containing title, funder, funding type, eligibility/location, deadline with timezone, original application URL, and last verification date. Automatically label expired listings; don't publish unverified funding claims.
4. **Grant subscriptions.** Choose an email provider and data store; define consent text, topics and frequency; provide a privacy notice and unsubscribe flow. Implement validation, persistence, delivery confirmation, and failure recovery before showing a live signup form. No dummy email collection or false success messages.
5. **Application support.** Expand the existing preparation checklist into guidance on project statements, budgets, and document preparation. Clarify whether Retar only curates opportunities or also offers grant-writing support. Do not imply that Retar awards a grant without a real programme.
6. **Learner proof.** Add real course photos, approved testimonials, and verified outcomes. Keep metrics owner-confirmed and date any impact report.
7. **Useful search.** Add category/location/deadline filters when enough actual listings exist. Avoid empty filter controls over placeholder data.

## Scope and limits

No application backend, mailing list, paid subscription, Retar grant programme, or course registration has been invented. The new pages are usable now for discovery and preparation, and explicitly identify future services. The hero retains an external Unsplash image; replace it with an approved Retar photograph when available.
