---
id: WEB-50
title: Add the missing security headers to adamedison.com
status: To Do
assignee:
  - '@adam-edison'
created_date: '2026-12-04T22:36:00Z'
labels:
  - site
  - security
dependencies: []
ordinal: 36000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
A free security checker scanned adamedison.com on 2026-12-04 and reported three findings. A curl -I request to https://adamedison.com/ on the same day confirms that the response does not have a Content-Security-Policy, X-Frame-Options, or Referrer-Policy header.

The checker findings:

- Medium: no Content-Security-Policy. Without a policy, an injected script (XSS) can run freely and steal user data or tokens. The checker fix: add a Content-Security-Policy header, start in report-only mode, then enforce.
- Low: another site can load adamedison.com in an invisible frame and trick users into a click (clickjacking). The checker fix: add X-Frame-Options: DENY or a CSP frame-ancestors 'none' rule.
- Low: full URLs, which can contain tokens or IDs, can leak to other sites through the Referer header. The checker fix: add Referrer-Policy: strict-origin-when-cross-origin.

The site repo is ~/repositories/adam-edison-dot-com, a Next.js site on Netlify. netlify.toml and next.config.ts already set other response headers. The site loads the Cloudflare Turnstile check on the contact form, a YouTube video embed, and Sentry error reporting, so a policy has to allow each of those sources.

Open questions to decide before implementation:

- How long the policy stays in report-only mode before the site enforces the policy
- Where the browser sends the report-only violation reports, such as Sentry or nowhere
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Every adamedison.com page sends a Content-Security-Policy header
- [ ] #2 The Content-Security-Policy header starts in report-only mode, and the site enforces the policy afterwards
- [ ] #3 Every adamedison.com page sends X-Frame-Options: DENY or a Content-Security-Policy frame-ancestors 'none' rule
- [ ] #4 Every adamedison.com page sends Referrer-Policy: strict-origin-when-cross-origin
- [ ] #5 [new] The contact form with the Turnstile check, the YouTube video, and Sentry error reports still work under the policy
- [ ] #6 [new] The free security checker shows no finding for the three headers after the deploy
<!-- AC:END -->
