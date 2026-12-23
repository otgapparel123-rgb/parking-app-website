<p align="center">
  <img src="assets/icon-192.png" width="88" height="88" alt="ParkPact app icon">
</p>

<h1 align="center">ParkPact — The future of parking is one tap</h1>

<p align="center"><strong>Tap once. Find parking. Be home for dinner.</strong></p>

<p align="center">
  The launch website for <a href="https://parking-app-chz.pages.dev/">ParkPact</a> — the people-powered parking app that connects drivers leaving a curb spot with drivers looking for one nearby.<br>
  Built for every car. No Tesla required. Your Honda Pilot counts.
</p>

![ParkPact social card](assets/og-image.png)

---

## What this is

A fast, free, no-sign-in, zero-dependency marketing site that explains where ParkPact came from, shows the app in action, and paints a hopeful, ambitious picture of the future of parking. It is deliberately **more than an app landing page**: it is an interactive editorial experience.

Browsing the site never requires an account, email, location or payment. Every primary CTA opens the live app in a new tab. The one-tap simulator is a clearly labelled concept demo that runs without GPS. The only form is a host sign-up demo in the Earn section that sends and saves nothing, because hosting isn’t built.

### The story, section by section

| # | Section | What it does |
|---|---|---|
| — | **Hero + one-tap simulator** | “Tap once. Find parking. Be home for dinner.” Press the oversized Find button and watch a 2-second simulated block scan reveal an open spot and “time reclaimed” (4 min 12 sec — one more bedtime story). |
| 01 | **The last 100 meters** | The problem, with verified numbers: 17 hrs/year searching (U.S. average, INRIX 2017), 107 hrs in New York City, and about 30% of downtown traffic cruising for a curb spot (Shoup, 2007). |
| 02 | **Where it came from** | The origin story: a small, familiar frustration → the founding question → a working app built in collaboration with Claude. |
| 03 | **Meet ParkPact + any car band + The $3 Hold** | Four-step interactive phone demo (Find → Nearby → Approach → Parked), the inclusive promise “No Tesla? No problem.”, a bento of real app features, and **The $3 Hold** spotlight (proposed) with its paid-hold simulator. |
| 04 | **The time rebate** | A live calculator that turns minutes lost searching into hours, dinners and Saturday mornings you could get back. |
| 05 | **Earn with your space** | A host-earnings calculator for driveways, church/club lots, office/shop lots and event-night spaces: hosts keep 73% of each booking (ParkPact 27%), with presets, sliders and a host sign-up demo (sends and saves nothing). Labelled “Proposed, not available yet”. |
| — | **Manifesto** | “Nobody grew up dreaming of circling the block.” |
| 06 | **FAQ + footer** | Straight answers, including how paid holds work, how hosting works, and whether you need a connected car (you don’t), plus the final CTA. |

The former “Horizons · future concepts” section (The Breathing Curb, Curb Relay, The Curbside Conductor, The 15-Minute Curb, The Dinner Clock) has been removed. The $3 Hold (inside the Meet ParkPact section) and Earn with your space are the proposals on the page. Neither is built.

## Design

The site wears the app's look, **Curb Sign** (`app/design/curb-sign.html`, tokens in `app/global.css`), so the website and the app read as one brand:

- **The logo is the interlocking P** (Charles, 2026-12-22), black on light and light on dark, next to “parkpact” in lower case, as on the app's sign-in. `node app/scripts/build-app-icons.mjs` draws `assets/logo.svg`, `logo-light.svg`, `favicon.svg`, `parkpact-icon.svg` and the PNG icons from the one path in `app/src/brand/logo.json`. Don't edit them by hand.
- **Black and white:** ink `#161616` on `#F6F6F4`, white cards; dark sections use the app's dark mode (`#121313`, `#1A1B1B`, text `#ECECEA`). Black buttons on light, light buttons on dark. No gradients, glows or sheen.
- **Green only for parking:** curb green `#0B6B3E` (`#4CC38A` on dark) for open spots, the **P** sign and the curb plates. Red `#B42318` only for no-parking and cancel. Emphasised words are grey, not coloured.
- **Curb plates** (`.plate`, `.ptag`): the app's street-sign signature, e.g. the hero's Find / Share / Meet and the green **P** pins on the demo maps.
- **Type:** Public Sans (variable) for everything, Overpass for plates and the **P**, Overpass Mono for small labels. Calmer weights than before (600–700 for headlines), no italics.

`assets/og-image.png` is the 1200×630 share card in the same look.

## Run it locally

No build step, no npm install, no framework.

- **Simplest:** double-click `index.html`.
- **Optional local server** (recommended for testing headers/manifest):
  ```bash
  npx serve .
  # or
  python -m http.server 4173
  ```
  Then open `http://localhost:4173`.

## Deploy for free

Everything is static and works at a repository root or subpath.

- **Cloudflare Pages / Netlify:** connect the repo or drag-and-drop this folder. Build command: none. Output directory: `/`.
- **GitHub Pages:** push to a repo, then Settings → Pages → Deploy from branch → `main` / root.
- No environment variables, no keys, no backend, no accounts needed for visitors.

### Changing the app link

Every CTA uses the live app URL `https://parking-app-chz.pages.dev/`. To point the site at a different build or custom domain, replace that URL in `index.html` (all CTA `href`s and the JSON-LD `SoftwareApplication.url`). The design-preview link is `https://kas-design-preview.parking-app-chz.pages.dev/design-preview/`.

Optional security and caching headers for Cloudflare Pages / Netlify live in [`_headers`](_headers).

## Files

```text
index.html                  The page (semantic HTML, inline SVG sprite, JSON-LD)
styles.css                  Full design system, phone mockup, responsive layout, reduced-motion rules
script.js                   Simulator, phone steps, calculator, paid-hold simulator, menu, scroll spy
site.webmanifest            Installable site metadata
robots.txt                  Search crawler allow-list
_headers                    Security + cache headers for Pages hosts
IDEAS.md                    Handoff to the app task force: inclusive, zero-hardware product ideas
assets/
  logo.svg / logo-light.svg The interlocking P, for light and dark backgrounds
  favicon.svg / icon-*.png  The app icon (drawn by app/scripts/build-app-icons.mjs)
  og-image.png              1200×630 social share card
  parkpact-icon.svg         The app icon tile, used inside the demos
  fonts/                    Public Sans, Overpass, Overpass Mono (self-hosted woff2)
  art/paid-hold.svg         The $3 Hold illustration
```

[`IDEAS.md`](IDEAS.md) is the companion brief for the app task force. It covers the “phone is the computer” inclusion principle, the paid-hold mechanic in detail, next-step app ideas (Block Circles, Street rules decoded, Time Ledger, trust, AI concierge, predicted leaving, Block Captain kits), metrics and guardrails.

## Interactive features

- **One-tap simulator** — four 500 ms scan frames, then a found state with live-region announcements, keyboard focus management, replay, and a persistent “Concept simulation” label and footnote. Runs without GPS or sign-in.
- **Four-step phone demo** — accessible tablist (arrow keys, Home/End), phone screens for Find, Nearby, Approach and Parked, gentle auto-advance until the visitor interacts or hovers/focuses.
- **Time rebate calculator** — native range sliders, live outputs, three presets, transparent assumptions, `aria-valuetext` and debounced announcements. Outputs update for edge cases, e.g. 2 min × 1/week → 52 min back per year.
- **The $3 Hold simulator** — inside the Meet ParkPact section (`#paid-hold`), drag the 0–10 minute slider or tap the Quick (3 min), Taking longer (7 min) and No-show (10 min) scenarios. Confirm arrival to see a free handoff (under 5:00), a paid hold (5:00–10:00: $3 → $2.40 holder / $0.60 ParkPact), or an auto-release at 10:00. Uses a polite live region and keyboard-friendly native range input.
- **Mobile menu** — focus trap, Escape to close, body scroll lock, close-on-navigate.
- **Earn calculator + host list** — native range sliders for price and monthly bookings, four space-type presets, a 73/27 host/platform split, live region announcements, and a host sign-up demo form that sends and saves nothing.
- **Ticker** — pause/play control (WCAG 2.2.2), pauses on hover/focus, static wrapped text under reduced motion.
- **Motion** — reveal-on-scroll, stat count-up and floats all respect `prefers-reduced-motion`.
- **No-JS resilience** — all content and the phone/static state are visible; only the enhancements need JavaScript.

## Research sources

- INRIX Research, “Searching for Parking Costs Americans $73 Billion a Year” (2017): 17 hours/year average, $345 per driver, and city figures (New York 107, Los Angeles 85, San Francisco 83). <https://inrix.com/press-releases/parking-pain-us/>
- Donald Shoup, “Cruising for Parking,” *ACCESS* No. 30, Spring 2007: about 30% of downtown traffic cruising on average; Westwood, Los Angeles average search 3.3 minutes / half a mile (about 2.5 laps around the block). <https://accessmagazine.org/spring-2007/cruising-parking/>

Both figures are averages with wide variation by city and block; the site says so. App feature descriptions follow the live app README and the design-preview notes. The 3D approach view and sample names/places come from the ParkPact design preview and are labelled as sample content.

**Paid hold example pricing:** $3 per hold, split 80% ($2.40) to the driver holding the spot and 20% ($0.60) to ParkPact. First five minutes free; auto-release at 10:00 if nobody confirms. These figures are illustrative product design, not live pricing — the feature is labelled “Proposed.” The full mechanic and open questions are in [`IDEAS.md`](IDEAS.md).

## Accessibility & quality checks

Verified in Chrome via Puppeteer at 1440, 1280, 1024, 820, 768, 390, 360 and 320 px:

- 24/24 scripted interaction checks pass (simulator idle → scanning → found → replay, Try the tap, all four phone steps, keyboard tab nav, calculator defaults/presets/edge case, fifth Horizons section removed, The $3 Hold inside the app section, updated nav and numbering, ticker, FAQ, mobile menu open/Escape/navigate, mobile simulator).
- 13/13 paid-hold simulator checks pass: free window at 3:00 and 4:30, paid conversion at 5:00, still paid at 9:30, auto-release at 10:00, free and paid confirmations, 80/20 receipt values, reset/replay, live region messages, mobile layout and 320 px overflow.
- axe-core accessibility audit: **0 violations** across desktop initial, post-interaction, mobile-menu-open and all four paid-hold states (WCAG 2.0/2.1 A/AA + best-practice rules).
- Served with the production CSP and security headers in `_headers`: 0 console errors, 14 requests, manifest and fonts load.
- No console errors or failed requests.
- No horizontal overflow at any tested width from 320 to 1920 px.
- No duplicate IDs, broken in-page anchors, missing images, missing icon symbols, or unlabeled buttons.
- Self-hosted fonts load locally; the site has zero external runtime dependencies.

## Credits

- App, brand and design direction: ParkPact, built in collaboration with Claude.
- Website copy, build and interactions: built in collaboration with Claude.
- Logo: the interlocking P by Charles; icons drawn from it by `app/scripts/build-app-icons.mjs`.
- Fonts: Public Sans, Overpass and Overpass Mono under the SIL Open Font License (via Fontsource).

---

<p align="center"><strong>Tap once. Find parking.</strong><br>© 2026 ParkPact. Made for the people waiting for you.</p>
