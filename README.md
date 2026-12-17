# Pattaya Real Stats

A static, single-page website for real Pattaya tourism data, costs, season guidance and a shortlist of places to visit — with live operator and booking links.

**Live site:** https://teetrende-art.github.io/pattaya-stats/

## What is included

- Hero with a real Pattaya Bay photo and a floating 2025 arrivals stat.
- Data desk with 2025 visitor/guest arrivals, international arrivals, tourism revenue, a top-source-market chart, and the 2026 year-to-date Chonburi slowdown.
- Six listings: Sanctuary of Truth, Nong Nooch Tropical Garden, Ramayana Water Park, Tiger Park Pattaya, Art in Paradise, and Underwater World Pattaya. Filters, official links and ticket/booking links.
- Stay price ladder and Booking.com/Agoda search links.
- Visit-plan request form with local validation and a prefilled `mailto:` handoff.
- Quick trip calculator using 2026 per-person budget ranges.
- 2026 season watch with a monthly rainfall chart and high-season dates.
- Sources, method, affiliate disclosure, photo credits, favicon, manifest, robots and sitemap.

## Run locally

From this folder:

```bash
python3 -m http.server 8000
```

Open http://localhost:8000/

No build step, no frameworks, no runtime dependencies. The only external runtime dependency is the DM Sans font from Google Fonts; the layout falls back to system sans-serif if it is unavailable.

## Deploy

The site is deployed with GitHub Pages from the `main` branch root:

```bash
git init
git add .
git commit -m "Publish Pattaya Real Stats"
git remote add origin https://github.com/teetrende-art/pattaya-stats.git
git push -u origin main
```

Then enable Pages in the repository settings: Source = `main`, Folder = `/ (root)`. The live URL is the GitHub Pages URL for the repository.

To update, edit files, commit, and push. GitHub Pages rebuilds automatically.

## Affiliate links / monetization

This build ships with **direct links only**. No affiliate ID is active.

To add Booking.com tracking:

1. Open `site-config.js`.
2. Set `bookingAid` to your Booking.com Affiliate ID (the value after `?aid=` in your affiliate link).
3. Keep `bookingEmail` set to a mailbox you monitor.
4. Refresh the site. The Booking.com stay button will include `?aid=...`; the status line will switch to “Affiliate links active”.

Booking.com's documented link format is `https://www.booking.com/?aid=YOUR_AID`. Other partners (Klook, GetYourGuide, Agoda) require their own partner-generated links; replace the direct URLs in `index.html` with those links when you have them. Keep the affiliate disclosure visible.

## Booking form

The form validates locally and opens a prefilled email to `bookingEmail`. It does not submit to a server or store data. For a server-side inbox, replace the `mailto:` action/handler with a form endpoint (for example a host's form handling or your own API), and update the confirmation copy.

## Data and accuracy

Data are drawn from the sources listed on the site, including C9 Hotelworks' 2026 market review (citing MOTS), Pattaya Mail, CBRE, pattaya.love, pattaya4you, and official attraction sites. 2026 figures are year-to-date (first nine months) unless stated. Prices and hours change; always verify with the operator. This site is not a travel agent and does not confirm bookings.

Review the data before each publish cycle. The “Updated 17 Dec 2026” label is intentional; change it when the data or sources change.

## Photo credits

- Pattaya Bay: Vyacheslav Argenberg, CC BY 4.0, via Wikimedia Commons.
- Sanctuary of Truth: Luka Krstulović, CC BY-SA 3.0, via Wikimedia Commons.

## Files

- `index.html` — page content and semantic structure.
- `styles.css` — design system, layout, responsive rules.
- `script.js` — filters, form validation/mailto handoff, trip calculator, affiliate tagging.
- `site-config.js` — Booking.com AID, booking email, canonical URL, last-updated label.
- `assets/` — optimized hero and Sanctuary of Truth images (WebP + JPEG).
- `favicon.svg`, `site.webmanifest`, `robots.txt`, `sitemap.xml` — site metadata.