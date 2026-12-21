---
title: "I wanted to give Pizza Hut feedback. I ended up debugging a dropdown."
description: "A city lookup on HTTPS port 444 stalled Pizza Hut’s feedback form. What a 204 preflight tells us and how to keep feedback flowing when a lookup fails."
publishedAt: "2026-12-21"
type: article
tags: [system-design, reliability, testing, cors, https]
draft: false
---

[Pizza Hut India’s feedback page](https://feedback.pizzahut.co.in/) greeted me with “We would love to hear your feedback”.

I was quite willing.

Under **Store Details**, the city dropdown said “Loading cities...”. The store dropdown next to it said “Select a city first”.

Both fields were mandatory. We had reached an impasse.

I tried on my phone and saw the same thing. By then I had a second piece of feedback for Pizza Hut. I opened the browser’s Network tab.

## One digit caught my eye

The page loaded over HTTPS on the default port, 443. The city lookup went to the same hostname on **444**.

```text
https://feedback.pizzahut.co.in:444/feedback/get-cities
```

My first suspicion was that something was blocking the port. Then I looked at the other row for the same lookup.

| What I saw on 21 December 2026 | What it told me |
| --- | --- |
| Page load event at 247 ms | The browser had fired the load event while the city list was still unavailable. |
| OPTIONS for get-cities returned 204 | Something on the request path had answered the browser’s preflight. |
| GET for get-cities showed no status and zero bytes transferred | At the instant I took the screenshot, there was no visible HTTP result for the lookup. |

A separate check in Chrome eventually produced `TypeError: Failed to fetch`. The form displayed “Unable to load cities. Please try again.”

There is an important distinction here. The screenshot captured a request in progress. The error came from a separate attempt. Neither gives me Pizza Hut’s server logs.

## So, was port 444 the problem?

HTTPS works on 444. The interesting bit is what changes for the browser.

A browser identifies an [origin](https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Same-origin_policy) by scheme, hostname and port. Change just the port and the page is making a cross-origin request. In this case the GET included an Authorization header, which triggers a [CORS preflight](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS).

Think of the two requests as two questions.

1. **OPTIONS** — May a page from this origin send a GET with these headers?
2. **GET** — Which cities can I select?

A 204 is a perfectly ordinary reply to the first question. The browser still checks the permission headers. And a proxy can answer OPTIONS even when the application behind it is struggling to answer GET.

That made a blanket block on port 444 less convincing. If I were investigating this with the team, I would look for the GET in the access logs, check the upstream response time and compare the response headers with what the browser received. A [failed fetch](https://developer.mozilla.org/en-US/docs/Web/API/Window/fetch) alone cannot tell us where the request failed.

## Would moving it to 443 fix the form?

I would have the browser call a relative URL such as `/feedback/get-cities`. A reverse proxy on the website’s existing HTTPS origin could route that path to the city service. The service could keep listening on 444 internally.

That removes the cross-origin round trip for this call. Now suppose the city service takes a minute to respond.

I am still staring at the dropdown.

**Why does accepting my feedback require a live answer from the store directory?**

The store ID helps route a complaint to the right outlet. That matters. But the customer can tell you what happened before you know who should handle it.

## How I would handle a missing store

Imagine I type “Indiranagar, Bengaluru” and two outlets match. I would much rather have someone ask me which one I meant than have the software quietly pick one. Here is how I would design that flow.

- **Serve the last known directory.** Cache the public city and store lists with a refresh interval and a [limit on how long stale data may be used](https://www.rfc-editor.org/rfc/rfc5861). Keep a “Store missing?” option for new or renamed outlets.
- **Let me type the location.** If the lookup stalls, offer a text field alongside Retry. Preserve everything I have already entered.
- **Accept the report with an unresolved store.** Allow the submission API to save the typed location with an empty store ID. Issue a reference number once the report is saved. Route ambiguous cases to a support queue for review.

That last step is easy to miss. A text box is useless if the backend still rejects every submission without a store ID.

## The test I would add to the release suite

In a test environment, let OPTIONS return 204 with the correct CORS headers. Hold the city GET open. Leave the submission service healthy.

Now try to submit feedback.

I would expect to enter a location manually, submit once, receive a reference number and find exactly one report in the support queue. Then release the delayed GET and verify that the late response leaves my typed location intact.

In production I would measure **time to the first selectable city** and **the percentage of sessions that reach a usable location field within five seconds**, including the manual fallback. Five seconds is a starting target I would test. Sessions where the field never becomes usable belong in the denominator.

The browser had recorded a page load in 247 milliseconds. As a customer, I was still waiting for the first city.

And the one place I could think of to report the problem was the very form that had it.
