# AI for Executives

One-page marketing website for the AI for Executives course: a one-day, in-person
leadership intensive where senior leaders learn where AI is heading, use it
themselves and leave with a 90-day AI plan for their organisation.

The site is two pages with no build step: `index.html` (the course) and
`future-of-work.html` (an interactive briefing on how AI is changing work, linked as
"Future of work" in the navigation). Fonts load from Google Fonts; everything else
is inline. It shares its look and feel with the AI for Actuaries site.

## Preview locally

Open `index.html` in a browser, or run `python3 -m http.server` in this folder and
visit http://localhost:8000.

## Hosting on Render

`render.yaml` defines a Render static site (`ai-for-executives`) that publishes
the repository root with no build command. Every push to `main` redeploys it.

## Sign-up emails (Resend)

The form posts each seat request to a small email service in `api/`
(`ai-for-executives-api` on Render). It emails the request to
support@ai-for-executives.academy through [Resend](https://resend.com), with the
person's name, email, company, role, city, date, venue, price and notes. Replying
to the email replies to the person.

The service has no dependencies (`api/server.js`). It accepts posts only from the
origins in `ALLOWED_ORIGINS`, limits each address to 5 requests per 10 minutes and
drops posts that fill the hidden `website` field, which only bots do.

Environment variables on the Render service:

| Variable | Value |
| --- | --- |
| `RESEND_API_KEY` | A Resend API key with sending access. Set this in the Render dashboard; never commit it. |
| `TO_EMAIL` | `support@ai-for-executives.academy` |
| `FROM_EMAIL` | `AI for Executives <bookings@ai-for-executives.academy>` |
| `ALLOWED_ORIGINS` | The site's addresses, comma-separated |

Resend only sends from a domain you have verified. In Resend, add the domain
`ai-for-executives.academy` and add the DNS records it shows at your domain
registrar. Sending works once Resend marks the domain verified.

The service is on Render's free plan, which sleeps when idle. The page pings
`/health` as it loads so the service is awake by the time someone submits.

## Editing content

Dates, venues and prices live in the `cohorts` array in the script at the bottom
of `index.html`. The curriculum is the `days` array, the plan parts are `pipe`,
the diagnostic example is `rub`, and the FAQ is `faqs`.

## Before going live

- Confirm prices (£1,250 and R18,500 are placeholders) and whether they include VAT.
- Replace the course lead placeholder portrait with a photo.
- Confirm venues and dates: only Sandton Convention Centre is named; the others
  are placeholder descriptions, and none are booked.
- Set `RESEND_API_KEY` and verify the domain in Resend (see above).
