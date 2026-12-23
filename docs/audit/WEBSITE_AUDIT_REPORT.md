# Website audit: first pass

Branch `theme/flight-deck`. Tested on a local build, in the current theme and in Flight Deck, at 1440 px and 390 px. Form services were replaced by stand-ins, so no test data reached live systems.

## What the site is

A React 18 single-page site built with Vite and hosted on Vercel. It has no login, payments, database or student portal of its own. Seven forms post to AWS API Gateway addresses. It sets no cookies and loads no analytics or advertising scripts; the only browser storage is the visitor's theme choice. The student dashboard is a separate product and is outside this pass.

## Coverage

21 addresses crawled in both themes at both widths (84 page loads): home, course list, two course pages, why-ida, success stories, apply, contact, blog, a blog article, privacy, terms, sitemap, collaborate, partnerships, curriculum, gallery, video, internship, workshop, and an unknown address.

| Check | Before | After |
|---|---|---|
| Pages with their own title | 1 title shared by all | 20 distinct |
| Pages with a description | 0 | all |
| Pages with a main landmark | 0 | all |
| Sideways scrolling | /partnerships on phones | none |
| Console errors, broken images | none | none |
| Known dependency vulnerabilities | 25 (18 critical) | 3 |
| robots.txt, sitemap.xml | returned the home page | real files |

Flight Deck's own parts (header, home, course list, course page, application form) have no automated accessibility faults. The pages it does not restyle carry the current theme's faults.

## Not covered in this pass

- Live form services, email delivery and any CRM behind them (no access).
- Page speed (LCP, INP, CLS) and Lighthouse scores.
- Safari, Firefox and real phones; testing used Chromium only.
- Keyboard and screen-reader testing by hand.
- DGCA wording checked against official documents.
- DPDP compliance, privacy policy, retention and consent records.
- Translations and the Auto appearance option.

See `ISSUE_TRACKER.csv` for every issue, its status and what needs an owner decision.
