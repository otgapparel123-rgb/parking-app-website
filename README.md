# ParkPact website

One short page that shows the iPhone app, and a small Questions page. Plain HTML and CSS: no build step, no JavaScript, no sign-in, nothing collected.

Charles chose this minimal design on 2026-12-23, with [cognition.ai](https://cognition.ai) as the reference. The longer page it replaced (simulators, calculators, The $3 Hold and Earn with your space) is in git at `2451906`.

## The page

1. The headline and "Coming soon to iPhone", with a link to use ParkPact in a browser.
2. Three iPhone screens: Find a spot, Meet at the curb, Pass it on.
3. "Free. Works with any car."

## Rules

- **Keep it minimal.** One idea per panel, a few everyday words. New detail goes on the Questions page.
- **Say only what's true today.** Paid holds and driveway parking are ideas that aren't approved or built, so they get one answer on the Questions page and nothing more. Never promise a spot, payouts, insurance or guarantees.
- **Download button:** the app isn't in the App Store. When it is, swap "Coming soon to iPhone" for a "Download for iPhone" link. The comment in `index.html` shows where.
- **Screens are real app screenshots** with sample data, 700 px wide WebP in `assets/screens/`. Retake them when the app's look changes. Keep the map credit visible.

## Design

- **Wordmark:** the interlocking P is the first letter, followed by "arkpact" (Charles, 2026-12-23). The P alone is for small places like the browser tab.
- **Colours** are the app's: ink `#161616` on `#F6F6F4`, with light, stone and dark panels. Green appears only inside the app screens.
- **Type:** Public Sans, with Overpass Mono in the footer. Both are self-hosted.
- `node app/scripts/build-app-icons.mjs` draws the logo and icons in `assets/` from `app/src/brand/logo.json`. Don't edit them by hand.

## Run it

Open `index.html`, or run `python3 -m http.server 4173` here and go to `http://localhost:4173`.

## Publish it

The public copy is https://otgapparel123-rgb.github.io/parking-app-website/, published by PJ from the mirror repo `otgapparel123-rgb/parking-app-website`. Merging here doesn't update it: copy this folder to the mirror after the merge.

## Also in this folder

- [`PAID_HOLD_PROPOSAL.md`](PAID_HOLD_PROPOSAL.md) and [`IDEAS.md`](IDEAS.md): PJ's proposals and ideas for the app. Not approved, not built.
- `_headers`: security and cache headers for hosts that read them.

Fonts are under the SIL Open Font License.
