# AI for Executives

One-page marketing website for the AI for Executives course: a one-day, in-person
leadership intensive where senior leaders learn where AI is heading, use it
themselves and leave with a 90-day AI plan for their organisation.

The whole site is a single file, `index.html`, with no build step. Fonts load from
Google Fonts; everything else is inline. It shares its look and feel with the
AI for Actuaries site.

## Preview locally

Open `index.html` in a browser, or run `python3 -m http.server` in this folder and
visit http://localhost:8000.

## Hosting on Render

`render.yaml` defines a Render static site (`ai-for-executives`) that publishes
the repository root with no build command. Every push to `main` redeploys it.

## Sign-up emails

Each seat request is emailed to support@ai-for-executives.academy through
[FormSubmit](https://formsubmit.co), a free form-to-email service with no account
to set up. The email has the person's name, email, company, role, chosen city,
date, venue, price and notes, and replying to it replies to the person.

The very first request sends an activation email to that address. Click the link
in it once, and from then on every request is delivered. Until it is activated,
the form shows an error to whoever submits it.

To send requests somewhere else, change the address at the end of `FORM_ENDPOINT`
near the bottom of `index.html`.

## Editing content

Dates, venues and prices live in the `cohorts` array in the script at the bottom
of `index.html`. The curriculum is the `days` array, the plan parts are `pipe`,
the diagnostic example is `rub`, and the FAQ is `faqs`.

## Before going live

- Confirm prices (£1,250 and R18,500 are placeholders) and whether they include VAT.
- Replace the course lead placeholder portrait with a photo.
- Confirm venues and dates: only Sandton Convention Centre is named; the others
  are placeholder descriptions, and none are booked.
- Activate the sign-up emails (see above).
