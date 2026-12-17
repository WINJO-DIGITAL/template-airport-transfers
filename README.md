# Airport Transfers & Executive Chauffeur — Website Template

A fast, static, single-page template by **WINJO Digital** for UK airport transfer and executive chauffeur businesses.

- **Live preview:** https://template-airport-transfers.vercel.app
- **Stack:** plain HTML5, modern CSS and vanilla JavaScript. No build step, no frameworks.
- **Demo brand:** *Crownline Executive Transfers* — all names, phone numbers, fares and reviews are **example data**. The phone numbers are Ofcom drama numbers.

## Files

| File | Purpose |
| --- | --- |
| `site-config.js` | **The only file you need to edit for a new client.** Business details, colours, feature switches, fleet, routes, reviews, FAQs and more. |
| `index.html` | Page structure, SEO meta tags and `TaxiService` structured data. |
| `styles.css` | Styling. Colours are CSS variables set from `site-config.js`. |
| `app.js` | Renders the config into the page and runs the quote form. No need to edit. |
| `vercel.json` | Clean URLs, security headers and caching. |
| `api/enquiry.js` | Vercel Serverless Function that emails quote requests via Resend (demo mode until configured). |
| `assets/images/` | Local, optimised example photos (hero and fleet). Paths are set in `site-config.js`. |
| `og-image.png` | 1200×630 social share image. |
| `robots.txt`, `sitemap.xml`, `llms.txt` | Search engine and AI search files. |
| `favicon.svg` | Crown icon favicon. |

## Launching a new client (about 10 minutes)

1. Open `site-config.js`.
2. Update `business` (name, phone, WhatsApp, email, area, `siteUrl`).
3. Update `colours` if the client has brand colours.
4. Edit `fleet`, `routes`, `reviews`, `areas`, `airportsCovered` and `faq`.
5. Turn sections on or off with `features` (set to `false` to hide).
6. When the site is a real client's live site, set `templateNotice.show` to `false`.
7. Update the SEO bits in `index.html`: `<title>`, meta description, canonical URL and the `TaxiService` JSON-LD. Update the URLs in `robots.txt`, `sitemap.xml` and `llms.txt`.
8. Only publish genuine reviews and real licence details that the client has confirmed.

## Features

- Executive hero with a 3-step **transfer quote form**: journey type (one-way/return), pickup, destination airport (including custom), date/time, return details, passengers, suitcases, vehicle, optional flight number, then contact details with a live booking summary. Submitting opens WhatsApp with the full summary pre-filled — no backend needed.
- Chauffeur trust bar, fleet showcase with inline SVG vehicle illustrations (no images to break), popular routes with example fixed fares, 4-step process, corporate accounts banner, reviews, areas and airports covered, FAQ accordion (also output as `FAQPage` structured data).
- Sticky mobile bar with **Call / WhatsApp / Book Transfer**.
- Accessible: skip link, labelled fields, keyboard-friendly accordion, visible focus states, reduced-motion support.

## Quote form & email enquiries (Resend)

The quote form's **Request My Quote** button POSTs the journey details as JSON to `/api/enquiry`, which emails the lead to the business through [Resend](https://resend.com). **Send via WhatsApp Instead**, plus the Call and WhatsApp buttons, still work as before. A hidden honeypot field (`_hp`) helps filter out spam bots.

Until the environment variables below are set, the endpoint runs in **demo mode**: it validates the request and returns HTTP 200 `{ "ok": true, "mode": "demo" }` without sending an email.

Set these in **Vercel → Project → Settings → Environment Variables**, then redeploy:

| Variable | Required | Purpose |
| --- | --- | --- |
| `RESEND_API_KEY` | Yes, to send email | Your Resend API key. Keep it secret; never commit it. |
| `ENQUIRY_TO_EMAIL` | Yes, to send email | Inbox that receives leads, e.g. `bookings@client.co.uk`. Comma-separate for several. |
| `ENQUIRY_FROM_EMAIL` | Optional | Sender on a domain verified in Resend, e.g. `Website <bookings@clientdomain.co.uk>`. Defaults to `Website Enquiries <beth.t@example.com>`. |
| `ENQUIRY_BUSINESS_NAME` | Optional | Business name shown in the lead email header. |

Responses: `200 { ok: true, mode: "sent" }` when emailed, `200 { ok: true, mode: "demo" }` in demo mode, `400` with `errors` if validation fails, `405` for non-POST requests, `502` if Resend rejects the send.

Note: `python3 -m http.server` does not run `/api`. To test the function locally use `vercel dev`.

## Photo credits

Example photos are from Wikimedia Commons under CC BY-SA 4.0 and are credited in the footer: Dinkun Chen (S-Class, EQE), Alexander Migl (E-Class) and Ethan Llamas (V-Class). Replace them with the client's own photos in `assets/images/` and update the paths in `site-config.js`.

## Run locally

```bash
npx serve .
# or
python3 -m http.server 8080
```

## Deploy

Import the repo into Vercel as a static project (no framework, no build command). Every push to `main` deploys automatically once connected.
