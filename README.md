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

## Connect the sign-up form

The form sends each request as JSON (`name`, `email`, `cohort`, `price`, `company`,
`role`, `notes`) to the URL in `FORM_ENDPOINT`, near the bottom of `index.html`.
It is empty by default, so the form shows "Sign-up is not connected yet" until you
set it. Any service that accepts a JSON POST works, such as Formspree or Basin.

## Editing content

Dates, venues and prices live in the `cohorts` array in the script at the bottom
of `index.html`. The curriculum is the `days` array, the plan parts are `pipe`,
the diagnostic example is `rub`, and the FAQ is `faqs`.

## Before going live

- Confirm prices (£1,250 and R18,500 are placeholders) and whether they include VAT.
- Replace the course lead placeholder portrait and add the full biography.
- Confirm venues and dates: only Sandton Convention Centre is named; the others
  are placeholder descriptions, and none are booked.
- Connect the sign-up form.
