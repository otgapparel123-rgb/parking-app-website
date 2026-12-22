# Agent 01 — Art Direction & Design System

**Project:** ParkPact marketing website · **Owner:** Design Director · **Status:** Ready to implement in vanilla HTML/CSS/JS
**Scope:** This file is the visual source of truth. It does not modify `index.html`, `styles.css`, or `script.js`.

---

## 0. Creative Thesis

**Warm editorial paper meets an electric night radar.**

ParkPact is not another maps utility. It is a category-defining urban mobility brand launching from a simple human pact: *one driver's ending becomes another driver's beginning.* The site should feel like a printed city magazine that learned to pulse — calm, intelligent, typographically fearless, and electric only where the product is alive.

**Five rules that decide every visual argument:**

1. **Paper is the city by day. Night is the city in motion.** Warm off-white chapters carry the human story; near-black violet chapters carry data and the future. Never blur them into mid-grey.
2. **Purple is the action. Green is the signal.** Purple owns identity, CTAs, the orb, and route energy. Signal green appears *only* for something open, live, found, claimed, or returned — never as decoration.
3. **Editorial, not corporate SaaS.** Oversized tight display type, Instrument Serif italic accents, hairline atlas rules, mono metadata, numbered chapters (`01 — THE PROBLEM`). No generic 3-up icon cards, glassmorphism panels, floating blobs, or stock photography.
4. **One electric moment per viewport.** Hero orb, Product phone, Rebate slip, Horizon sky. Everywhere else is quiet paper, ink, and generous space.
5. **Motion proves the product, not the developer.** Three motifs only: **signal** (rings/pulse), **handoff** (route draw/reveal), and **settle** (mask rise/underline). Nothing loops for attention; nothing hijacks the scroll.

**Logo mark:** use the supplied `parking-icon.svg` (purple radial rounded square, white "P", green dot, two faint concentric rings) copied to `assets/parkpact-icon.svg`. The current `assets/icon.svg` is a pink "PA" placeholder — do not use it. The mark is never redrawn, recolored, or given a text substitute. The concentric rings from the icon are the site's recurring graphic motif ("the P. orbit").

### Page colour & energy rhythm

| Order | Chapter | Surface | Lead accent | Signature moment |
|---|---|---|---|---|
| Sticky | Nav | Paper glass | Violet CTA + green active dot | Scroll progress hairline; glass locks in after 24px |
| 01 | Hero | Paper `#F5F1EC` + night radar card | Purple orb → green found state | One-button Find simulator |
| 02 | The Problem | Night `#0B0714` | Night text + green route | Animated "circling the block" data figure |
| 03 | Origin | Paper `#F5F1EC` + paper-2 quote band | Serif italic + violet underline | Pull-quote underline draw + green full stop |
| 04 | How It Works | Paper-2 `#ECE6DE` + night phone stage | Purple stage glow + green success screen | Step tabs choreographed with phone screens |
| 05 | Time Rebate | Paper `#F5F1EC` + white controls + violet ticket | Violet gradient rebate slip | Live receipt that recalculates |
| 06 | Future Horizons | Night `#0B0714` | Violet → teal → dawn sky | Horizon tabs morph the city scene |
| 07 | The Pact + Footer | Paper → violet CTA card → night footer | Green dot + giant wordmark | Manifesto line reveal; closing wordmark |

**Night chapters** (Problem, Horizons) get a "curb cut": `border-radius: clamp(1.75rem, 4vw, 3rem) clamp(1.75rem, 4vw, 3rem) 0 0;` with the page's paper background showing in the top corners. Bottom edge stays square. Do not add drop shadows to full-bleed chapters.

---

## 1. Colour System

### 1.1 Tokens & usage

| Token | Hex | Role | Contrast notes |
|---|---|---|---|
| `--paper` | `#F5F1EC` | Default light canvas | Ink `17.6:1`, muted `5.99:1` |
| `--paper-2` | `#ECE6DE` | Sand band, quote band, Product chapter, slider track | Ink `15.2:1`; never for small muted text below `#5F5968` |
| `--white` | `#FFFFFF` | Control panel, cards, light buttons | — |
| `--ink` | `#0A0A0B` | Headlines, body, footer, dark UI text | `19.8:1` on white |
| `--ink-2` | `#26232B` | Long-form body copy, secondary headings | `13.8:1` on paper |
| `--muted` | `#5F5968` | Captions, helper text, inactive labels | `5.99:1` on paper; AA for small text |
| `--line` | `rgba(10,10,11,.12)` | Hairlines, dividers, card borders | Non-text |
| `--line-strong` | `rgba(10,10,11,.24)` | Outline buttons, focus-adjacent control edges | Non-text |
| `--violet-900` | `#2A0B7A` | Violet text on tinted surfaces, gradient depth | `14.7:1` on white |
| `--violet-700` | `#3D0FA8` | Gradient end, dark purple panels | White `11.46:1` |
| `--violet-600` | `#6B2FEB` | **Primary brand purple**: links, active states, focus ring, CTA mid-stop | White `6.5:1`; on paper `5.78:1` |
| `--violet-500` | `#7B3FF2` | CTA gradient top stop, orb highlight | White `5.48:1` |
| `--violet-400` | `#9A6BFF` | Bloom, glow, rules on dark, large display only | White is only `3.55:1` → never white small text on it |
| `--violet-100` | `#E6DCFF` | Tinted chips, soft highlights | Violet-900 `10.9:1` |
| `--violet-050` | `#F0EAFF` | Quiet tinted panels, "Now" horizon chips | Violet-700 `9.4:1` |
| `--signal` | `#3EE08F` | **Open / live / found / returned**; dots, routes, success orb | Ink `11.56:1`; white only `1.71:1` → always pair with `#05170D` or ink text |
| `--signal-ink` | `#086B3F` | Green text and icons on light surfaces | `5.86:1` on paper; `5.83:1` on signal-soft |
| `--signal-soft` | `#DDF7EA` | Open-state pills, positive callouts | Use signal-ink text |
| `--night` | `#0B0714` | Problem, Horizons, footer canvas | Night text `18.3:1` |
| `--night-2` | `#181126` | Night cards, horizon inactive panels, phone bezel | Night text `16.9:1` |
| `--night-3` | `#221835` | Hover/raised night surface | — |
| `--night-text` | `#F7F4FF` | Primary text on night | — |
| `--night-muted` | `#A99CC2` | Secondary text on night | `7.79:1` on night; `7.17:1` on night-2 |
| `--night-violet` | `#B79AFF` | Links, italic accents, active outlines on night | `8.61:1` on night; `7.92:1` on night-2 |
| `--night-line` | `rgba(255,255,255,.12)` | Borders and dividers on night | Non-text |
| `--night-line-strong` | `rgba(255,255,255,.24)` | Outline controls on night | Non-text |

**Atmosphere-only colours** (allowed *only* inside Horizon sky layers, never for UI or text): `--sky-midnight: #0E2A3F`, `--sky-teal: #0B6B56`, `--sky-dawn: #F5E9DC`.

### 1.2 CSS tokens

```css
:root {
  /* Light surfaces & ink */
  --paper: #F5F1EC;      --paper-2: #ECE6DE;     --white: #FFFFFF;
  --ink: #0A0A0B;        --ink-2: #26232B;       --muted: #5F5968;
  --line: rgba(10,10,11,.12); --line-strong: rgba(10,10,11,.24);

  /* Violet */
  --violet-900: #2A0B7A; --violet-700: #3D0FA8;  --violet-600: #6B2FEB;
  --violet-500: #7B3FF2; --violet-400: #9A6BFF;  --violet-100: #E6DCFF;
  --violet-050: #F0EAFF;

  /* Signal green */
  --signal: #3EE08F;     --signal-ink: #086B3F;  --signal-soft: #DDF7EA;
  --signal-ink-on: #05170D;
  --signal-glow: rgba(62,224,143,.38);

  /* Night */
  --night: #0B0714;      --night-2: #181126;     --night-3: #221835;
  --night-text: #F7F4FF; --night-muted: #A99CC2; --night-violet: #B79AFF;
  --night-line: rgba(255,255,255,.12);
  --night-line-strong: rgba(255,255,255,.24);

  /* Atmosphere (Horizon sky layers only) */
  --sky-midnight: #0E2A3F; --sky-teal: #0B6B56; --sky-dawn: #F5E9DC;

  /* Gradients */
  --gradient-action: linear-gradient(180deg, #7B3FF2 0%, #6B2FEB 46%, #5A25D9 100%);
  --gradient-orb: radial-gradient(circle at 32% 24%, #9A6BFF 0%, #6B2FEB 48%, #3D0FA8 100%);
  --gradient-orb-found: radial-gradient(circle at 32% 24%, #7CF4B8 0%, #3EE08F 46%, #0FA65F 100%);
  --gradient-slip: linear-gradient(140deg, #7B3FF2 0%, #6B2FEB 36%, #3D0FA8 100%);
  --gradient-progress: linear-gradient(90deg, #9A6BFF 0%, #6B2FEB 55%, #3EE08F 100%);
  --gradient-horizon-line: linear-gradient(90deg, transparent 0%, #9A6BFF 18%, #6B2FEB 48%, #3EE08F 88%, transparent 100%);
}
```

### 1.3 Usage ratios (painted area, full page)

- **Warm neutrals — ~55%:** paper, paper-2, white. Paper is the default; white only for elevated controls/cards; paper-2 at most one chapter plus quote band.
- **Night / ink — ~28%:** Problem, Horizons, footer, plus the hero radar card and product phone stage. Text ink does not count against this budget.
- **Purple — ~12%:** primary buttons, orb, active markers, rebate slip, violet glow. Large purple fills only on the rebate slip and final CTA card.
- **Signal green — ~5%:** dots, open-spot pins, route lines, success state, positive results. If green is not communicating state, remove it.
- **No fifth accent.** No orange, pink, cyan, or gradient text. Warm peach only exists inside `.sky--later`.

### 1.4 Contrast rules

- Body and UI text: minimum `4.5:1`; large display (≥24px or ≥18.66px bold) may use `3:1`, but only `--violet-400` is approved for that exception.
- **Never** set white small text on `#9A6BFF` or on `#3EE08F`. Button bases use `--gradient-action` where every stop is ≥`5.48:1` with white.
- Green text on light is always `--signal-ink` (`#086B3F`), never `--signal` itself.
- State is never colour alone: open = green dot **and** the word "Open"; active nav = green dot **and** `aria-current`; errors = icon + text.
- Decorative hairlines and atlas grids are exempt; form/control boundaries need at least `--line-strong` or a violet focus ring.

---

## 2. Typography

### 2.1 Pairing

| Role | Family | Why |
|---|---|---|
| Display & numerals | **Bricolage Grotesque** (variable, wght 200–800, wdth 75–100, opsz 12–96) | Heavy, contemporary, editorial grotesque with just enough ink-trap character to feel designed rather than default. At 800 with tight tracking it gives ParkPact a launch-site voice; at 96% width it feels engineered for the city. |
| Body & UI | **DM Sans** (variable, opsz 9–40, wght 100–1000) | The app's own geometric-humanist voice. Keeps nav, buttons, phone UI, and body copy directly connected to the product. |
| Editorial accent | **Instrument Serif** — Italic 400 only | One italic word or line per section adds warmth ("the human part") and gives the site its magazine DNA. Never used for body copy or buttons. |
| Data / labels | **DM Mono** — 400, 500 | Chapter numbers, eyebrows, coordinates, source notes, slider values, ticket fine print. The "instrument panel" voice of the brand. |

**Fallback stacks**

```css
--font-display: "Bricolage Grotesque", "DM Sans", "Avenir Next", "Segoe UI", system-ui, sans-serif;
--font-sans: "DM Sans", "Avenir Next", "Segoe UI", system-ui, -apple-system, Roboto, Helvetica, Arial, sans-serif;
--font-serif: "Instrument Serif", "Iowan Old Style", "Palatino Linotype", Georgia, "Times New Roman", serif;
--font-mono: "DM Mono", ui-monospace, SFMono-Regular, Consolas, "Liberation Mono", Menlo, monospace;
```

Load *latin subsets only* (the page is English). Download the five `.woff2` files into `assets/fonts/` and self-host; do not link `fonts.googleapis.com` at runtime.

**Google Fonts CSS2 source (verified 21 Dec 2026):**
`https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,200..800&family=DM+Sans:opsz,wght@9..40,100..1000&family=DM+Mono:wght@400;500&family=Instrument+Serif:ital@0;1&display=swap`

| Local file | Family / style | Current latin woff2 URL |
|---|---|---|
| `assets/fonts/bricolage-grotesque-latin-var.woff2` | Bricolage Grotesque, normal, 200–800, 75–100% | `https://fonts.gstatic.com/s/bricolagegrotesque/v10/3y996as8bTXq_nANBjzKo3IeZx8z6up5L-iNGQ.woff2` |
| `assets/fonts/dm-sans-latin-var.woff2` | DM Sans, normal, 100–1000 | `https://fonts.gstatic.com/s/dmsans/v17/rP2Hp2ywxg089UriCZOIHQ.woff2` |
| `assets/fonts/dm-mono-400-latin.woff2` | DM Mono, normal, 400 | `https://fonts.gstatic.com/s/dmmono/v16/aFTU7PB1QTsUX8KYthqQBA.woff2` |
| `assets/fonts/dm-mono-500-latin.woff2` | DM Mono, normal, 500 | `https://fonts.gstatic.com/s/dmmono/v16/aFTR7PB1QTsUX8KYvumzEYOtbQ.woff2` |
| `assets/fonts/instrument-serif-italic-latin.woff2` | Instrument Serif, italic, 400 | `https://fonts.gstatic.com/s/instrumentserif/v5/jizHRFtNs2ka5fXjeivQ4LroWlx-6zAjjH7M.woff2` |

```css
@font-face {
  font-family: "Bricolage Grotesque";
  src: url("assets/fonts/bricolage-grotesque-latin-var.woff2") format("woff2");
  font-weight: 200 800; font-stretch: 75% 100%; font-style: normal; font-display: swap;
}
@font-face {
  font-family: "DM Sans";
  src: url("assets/fonts/dm-sans-latin-var.woff2") format("woff2");
  font-weight: 100 1000; font-style: normal; font-display: swap;
}
@font-face {
  font-family: "DM Mono";
  src: url("assets/fonts/dm-mono-400-latin.woff2") format("woff2");
  font-weight: 400; font-style: normal; font-display: swap;
}
@font-face {
  font-family: "DM Mono";
  src: url("assets/fonts/dm-mono-500-latin.woff2") format("woff2");
  font-weight: 500; font-style: normal; font-display: swap;
}
@font-face {
  font-family: "Instrument Serif";
  src: url("assets/fonts/instrument-serif-italic-latin.woff2") format("woff2");
  font-weight: 400; font-style: italic; font-display: swap;
}
```

- Preload **only** `bricolage-grotesque-latin-var.woff2` and `dm-sans-latin-var.woff2` with `<link rel="preload" as="font" type="font/woff2" crossorigin>`.
- Google may rotate gstatic hashes; if a direct URL 404s, re-fetch the CSS2 URL with a desktop Chrome user-agent and take the `/* latin */` block. Do not fall back to runtime Google Fonts links.
- Use `font-synthesis: none` so italics and weights are never faked.

### 2.2 Exact type scale

| Token | CSS value | px range | Family / weight | Line-height | Tracking | Use |
|---|---|---|---|---|---|---|
| `--fs-hero` | `clamp(3.4rem, 7.2vw + 1rem, 7rem)` | 54–112 | Bricolage 800, `font-stretch: 96%`, `font-variation-settings: "opsz" 96` | `.88` | `-.055em` | H1 only |
| `--fs-h2` | `clamp(2.5rem, 5.2vw + .5rem, 5.5rem)` | 40–88 | Bricolage 800, opsz 72 | `.93` | `-.045em` | Section titles |
| `--fs-h3` | `clamp(1.75rem, 1.6vw + 1rem, 2.75rem)` | 28–44 | Bricolage 700, opsz 48 | `1.05` | `-.03em` | Feature / horizon / pull-out titles |
| `--fs-h4` | `clamp(1.25rem, .6vw + 1rem, 1.5rem)` | 20–24 | DM Sans 700 | `1.2` | `-.02em` | Card titles, step names |
| `--fs-quote` | `clamp(2.25rem, 4.8vw + .25rem, 4.5rem)` | 36–72 | Instrument Serif 400 italic | `1.02` | `-.015em` | Origin pull-quote only |
| `--fs-lead` | `clamp(1.125rem, .5vw + 1rem, 1.375rem)` | 18–22 | DM Sans 450 (fallback 400) | `1.5` | `-.01em` | Hero subhead, section intros |
| `--fs-body` | `1.0625rem` (`1rem` ≤768px) | 16–17 | DM Sans 400 | `1.65` | `0` | Body copy |
| `--fs-small` | `.9375rem` | 15 | DM Sans 400/500 | `1.55` | `0` | Card copy, helper text |
| `--fs-caption` | `.8125rem` | 13 | DM Sans 400 | `1.45` | `0` | Captions, footnotes |
| `--fs-eyebrow` | `.75rem` | 12 | DM Mono 500, uppercase | `1.2` | `.12em` | Chapter eyebrows, section labels |
| `--fs-mono` | `.8125rem` | 13 | DM Mono 400/500 | `1.5` | `.01em` | Metadata, source notes, units |
| `--fs-button` | `.9375rem` (lg `.0625rem` = 17px) | 15–17 | DM Sans 700 | `1` | `-.01em` | Pill labels |
| `--fs-nav` | `.875rem` | 14 | DM Sans 600 | `1` | `0` | Nav links |
| `--fs-stat` | `clamp(4rem, 8vw + 1rem, 8.5rem)` | 64–136 | Bricolage 800, opsz 96, stretch 94% | `.82` | `-.06em` | Problem stats, result numbers |
| `--fs-footer-mark` | `clamp(5.5rem, 18vw, 18rem)` | 88–288 | Bricolage 800, stretch 94% | `.75` | `-.07em` | Footer wordmark (decorative) |

**Rules**

- `.accent` = Instrument Serif italic 400, `font-size: 1.06em; line-height: .8; letter-spacing: -.02em;` coloured `--violet-600` on light and `--night-violet` on dark. **Maximum one accent per heading, never in body, labels, buttons, or numbers.** Planned placements: "Find *parking.*" (hero), "out of *sight.*" (Problem), "The Last *100 Metres*" (Origin), "already *there.*" (Product), "longer *year?*" (Rebate), "the space *back.*" (Horizon 03), "Pass it *on.*" (Pact).
- Headings: `text-wrap: balance;` body: `text-wrap: pretty;`. Hero and major H2s may use deliberate `<br>` at ≥1024px inside `.line` spans; do not force breaks that orphan single words on mobile.
- Measures: body `62–68ch` (Origin paragraphs 1–2), tightening to `52ch` for later paragraphs per Agent 03; lead `44–50ch`; H2 visually `12–18ch`; H3 `18–24ch`. Never centre body paragraphs longer than 2 lines.
- Eyebrows are **never** plain floating uppercase text. Build the `.chapter-mark` component: `[2px × 24px violet rule] 01 — THE PROBLEM`; DM Mono 500 12px, `.12em`, muted on paper / night-muted on night.
- Numbers in live outputs (calculator, sliders, simulator status) use `font-variant-numeric: tabular-nums` with DM Mono for units/symbols. Never let live numbers change layout width.
- Text selection: `::selection { background: var(--violet-600); color: #fff; }`; on night `background: var(--signal); color: var(--signal-ink-on);`.

---

## 3. Space, Shape, Depth, Grid

### 3.1 Spacing & layout tokens

```css
:root {
  --s-1: .25rem;  --s-2: .5rem;   --s-3: .75rem;  --s-4: 1rem;
  --s-5: 1.25rem; --s-6: 1.5rem;  --s-8: 2rem;    --s-10: 2.5rem;
  --s-12: 3rem;   --s-16: 4rem;   --s-20: 5rem;   --s-24: 6rem;
  --s-32: 8rem;   --s-40: 10rem;

  --container: 80rem;                         /* 1280px */
  --gutter: clamp(1.125rem, 4vw, 2rem);       /* 18 → 32px */
  --grid-gap: clamp(1rem, 1.8vw, 1.5rem);     /* 16 → 24px */
  --section-y: clamp(5rem, 9vw, 10rem);       /* 80 → 160px */
  --nav-h: 4.75rem;                           /* 76px; 64px mobile */
  --measure: 66ch;
  --measure-tight: 52ch;
  --tap: 2.75rem;                             /* 44px minimum target */
}
```

- `.wrap { width: min(100% - 2 * var(--gutter), var(--container)); margin-inline: auto; }`
- 12-column grid: `display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: var(--grid-gap);`
- **Section cadence:** default vertical padding `var(--section-y)`. Hero uses `padding-top: calc(var(--nav-h) + clamp(2.5rem, 6vw, 5.5rem))`. Night chapters get an extra `clamp(1rem, 2vw, 1.5rem)` inner top padding beyond `--section-y`. Adjacent sections never share a border; colour change + whitespace is the divider.
- **Hero grid:** copy spans columns 1–7; radar card spans 8–12 (align-self: center). The H1 max `7rem` is tuned to fit "Find parking." inside 7 columns at 1280px.
- **Breakpoints:** `1280px` (container edge), `1023px` (stack split layouts, release sticky columns), `767px` (single column, mobile type minima, mobile nav), `479px` (tightest padding, stat sizes, hide leader-line decorations). Mobile-first CSS; only these four.
- **Z-index:** grid/background `0`, content `1`, sticky in-section rail `10`, nav `50`, mobile menu `60`, skip link `70`.

### 3.2 Radius

| Token | Value | Use |
|---|---|---|
| `--r-sm` | `14px` | Chips, small inner controls |
| `--r-md` | `20px` | Slider panel inner tiles, map cards |
| `--r-lg` | `28px` | Standard cards (24px ≤767px) |
| `--r-xl` | `36px` | Phone stage, rebate card, horizon viewport, CTA card |
| `--r-2xl` | `48px` | Large cinematic panels; phone screen is `44px` |
| `--r-chapter` | `clamp(1.75rem, 4vw, 3rem)` | Night chapter top corners (`curb cut`) |
| `--r-pill` | `999px` | Every button, tab thumb, filter, badge |

Nothing is square except hairlines, screens, and full-bleed chapter edges. Nested radii: inner radius = outer radius − padding (e.g., rebate card `36px` with `10px` padding → inner panels `26px`).

### 3.3 Shadow & depth

```css
:root {
  --shadow-card: 0 1px 2px rgba(10,10,11,.04), 0 24px 48px -28px rgba(10,10,11,.26);
  --shadow-lift: 0 2px 4px rgba(10,10,11,.05), 0 36px 64px -28px rgba(10,10,11,.34);
  --shadow-action: inset 0 1px 0 rgba(255,255,255,.28), 0 12px 28px -10px rgba(107,47,235,.55);
  --shadow-action-hover: inset 0 1px 0 rgba(255,255,255,.36), 0 18px 36px -12px rgba(107,47,235,.62);
  --shadow-orb: inset 0 2px 0 rgba(255,255,255,.28), inset 0 -20px 40px rgba(20,6,64,.45), 0 28px 70px -18px rgba(107,47,235,.65);
  --shadow-orb-found: inset 0 2px 0 rgba(255,255,255,.45), inset 0 -18px 36px rgba(4,56,30,.28), 0 28px 70px -18px rgba(62,224,143,.55);
  --shadow-phone: 0 80px 120px -40px rgba(0,0,0,.7), 0 40px 80px -28px rgba(107,47,235,.42), inset 0 0 0 1px rgba(255,255,255,.16), inset 0 0 0 3px rgba(0,0,0,.65);
  --shadow-slip: 0 32px 64px -24px rgba(61,15,168,.55), 0 12px 24px -12px rgba(10,10,11,.22);
}
```

- Light cards use `--shadow-card`; only interactive/hovered cards use `--shadow-lift`. Night cards (`--night-2`) use a 1px border and an inset top highlight (`inset 0 1px 0 rgba(255,255,255,.06)`) instead of a drop shadow.
- No glass blur except the sticky nav and small overlays. No neumorphism. No 3D perspective on cards. One depth idea per object: card = border+shadow; orb = glow+inset; phone = bezel stack.

### 3.4 Background motifs

1. **Atlas grid** — 64–72px 1px grid, masked by a radial gradient so it disappears before text columns. Light: `rgba(10,10,11,.055)`; night: `rgba(255,255,255,.055)`.
   ```css
   .atlas-grid::before {
     content: ""; position: absolute; inset: 0; pointer-events: none;
     background-image:
       linear-gradient(to right, currentColor 1px, transparent 1px),
       linear-gradient(to bottom, currentColor 1px, transparent 1px);
     background-size: 72px 72px; color: rgba(10,10,11,.055);
     -webkit-mask-image: radial-gradient(75% 65% at 65% 35%, #000 15%, transparent 78%);
             mask-image: radial-gradient(75% 65% at 65% 35%, #000 15%, transparent 78%);
   }
   .on-night .atlas-grid::before { color: rgba(255,255,255,.06); background-size: 64px 64px; }
   ```
2. **Violet bloom** — `radial-gradient(52% 46% at 72% 32%, rgba(107,47,235,.35), transparent 70%)` over night; on paper keep under `.22` opacity and behind graphics only.
3. **P. orbit** — 2–5 concentric 1px rings echoing the icon, 6–8% white on night, 6% ink on paper; use inside radar card, phone stage, Horizon orb, and footer seal. Never behind paragraph text.
4. **Atlas ticks & coordinates** — DM Mono 11px corner labels like `40.7128° N` only inside graphic panels (radar, phone stage, horizon). They are seasoning, not copy; `aria-hidden="true"`.
5. **Grain (optional)** — 100–140px inline SVG `feTurbulence` tile at 3–4% opacity on paper chapters only; no fixed full-page overlay (scroll jank).

---

## 4. Component Treatments

### 4.1 Sticky nav

- **Structure:** `<header class="site-nav">` sticky top 0, z-50, full width. Inner `.wrap` is a 3-zone grid: logo lockup | centred links | CTA.
- **Height:** 76px desktop, 64px mobile; add `padding-top: env(safe-area-inset-top)`.
- **Resting state (top of page):** transparent background, transparent 1px bottom border.
- **Stuck state (`.is-stuck`, scrollY > 24):** `background: rgba(245,241,236,.84); -webkit-backdrop-filter: blur(18px) saturate(1.4); backdrop-filter: blur(18px) saturate(1.4); border-bottom: 1px solid rgba(10,10,11,.08); box-shadow: 0 8px 24px -18px rgba(10,10,11,.22);` transition 200ms ease-out. Because the glass is always paper-coloured, the nav stays readable over night chapters without theme switching.
- **Logo lockup:** real icon SVG at 34px inside a 34px box (no extra rounded background; the SVG is the rounded square) + "ParkPact" DM Sans 800 19px, tracking -.03em, ink. Links to `#top`.
- **Desktop links:** Problem, Origin, How it works, Time Rebate, Horizons — DM Sans 600 14px, ink-2, 44px tall hit areas, 28px gap. No underline animation. Active section (IntersectionObserver, rootMargin `-45% 0px -50% 0px`) gets a 6px signal-green dot before the label and `aria-current="true"`; dot scales 0→1 over 180ms. Hover: ink.
- **CTA:** primary pill small (42px high), label "Open the app" + 16px arrow-up-right. On ≤479px keep CTA visible but shorten padding to 16px; do not hide the conversion action behind the menu.
- **Scroll progress:** `.nav-progress` 2px absolute bottom, full width, `background: var(--gradient-progress)`, `transform-origin: 0 50%`, `transform: scaleX(var(--scroll, 0))`, updated in a rAF-throttled passive scroll handler. No layout reads per frame beyond `documentElement.scrollHeight`.
- **Mobile (≤767px):** logo | compact CTA | 44px circular menu button (two 18px ink rules, transforms to X). Menu is a full-screen paper panel (`position: fixed; inset: 0; z-index: 60`), top padding `calc(64px + env(safe-area-inset-top) + 24px)`. Links are Bricolage 700 36px, tracking -.03em, each with a DM Mono 12px index (`01`–`05`) and a hairline row; staggered 40ms fade/rise. Bottom: full-width primary pill + microcopy "Free to open. No sign-in on this site." Toggle `aria-expanded`, `aria-controls`, lock body scroll, trap focus, close on Esc/backdrop/link click, return focus to trigger.
- **Skip link:** first focusable element; pill, violet bg, white text; visible on focus at top 12px.

### 4.2 Pill buttons & links

All buttons are `<a>` when navigating, `<button type="button">` when acting. Base: `border-radius: 999px; display: inline-flex; align-items: center; justify-content: center; gap: 10px; font: 700 15px/1 var(--font-sans); letter-spacing: -.01em; min-height: 48px; padding: 0 24px; text-decoration: none; white-space: nowrap; transition: transform 160ms var(--ease-out), box-shadow 200ms var(--ease-out), background-color 160ms, border-color 160ms;`

| Variant | Height / padding | Colour | Depth | Use |
|---|---|---|---|---|
| **Primary** `.btn--primary` | 52px (lg 56 / sm 42), `0 26px` | `--gradient-action`, white text | `--shadow-action`; hover `translateY(-2px)`, `--shadow-action-hover`, brightness 1.03; active `translateY(0) scale(.97)` 90ms | "Open the app", CTA cards |
| **Light** `.btn--light` (on violet/night) | 52px, `0 26px` | white bg, ink text | `0 14px 30px -12px rgba(0,0,0,.35)`; hover `translateY(-2px)` | CTA inside violet slip / closing card |
| **Outline dark** `.btn--outline-night` | 48px, `0 22px` | transparent, `--night-text`, 1px `--night-line-strong` | hover bg `rgba(255,255,255,.08)`, border `.36` alpha | Secondary on night |
| **Outline light** `.btn--outline` | 48px, `0 22px` | `rgba(255,255,255,.55)` bg, ink, 1px `--line-strong` | hover bg white, `translateY(-2px)` | "See how it works" on paper |
| **Signal** `.btn--signal` | 52px, `0 24px` | `--signal` bg, `--signal-ink-on` text | `0 14px 30px -12px rgba(62,224,143,.55)` | Simulator found/claim, positive action only |
| **Text link** `.link-arrow` | 44px hit, 0 padding | violet-600 on light / night-violet on dark; 600 15px | 16px arrow shifts `translate(3px,-3px)` on hover; 1px underline grows from left via background-size | "See how it works", "Reset to average", footer links |

- **Label arrow:** inline SVG 18×18, stroke 2, `stroke-linecap: round`; on `.btn:hover` the arrow moves `translate(2px,-2px)` over 160ms. Primary button also gets a single sheen pass: `::after` white 22% gradient strip, `translateX(-140%) → 140%` over 520ms on hover (paused for reduced motion).
- **Disabled:** only while the simulator is scanning. Use `aria-disabled="true"`/`disabled` with a visible busy state, not opacity 0.55 (the orb shows "Scanning").
- **Focus-visible (global):** `outline: 3px solid var(--violet-600); outline-offset: 3px;` on paper; `outline-color: var(--night-violet)` on night. Never remove outlines; never rely on box-shadow alone.
- **Touch targets:** 44px minimum; inline text links inside paragraphs are exempt but get `padding-block: 6px` where layout allows.

### 4.3 Cards, panels, chips

- `.card` — white, 1px `--line`-ish border (`rgba(10,10,11,.08)`), radius `--r-lg`, padding `clamp(1.5rem, 3vw, 2.25rem)`, `--shadow-card`.
- `.card--night` — `--night-2`, 1px `--night-line`, inset top highlight, no drop shadow, padding same.
- `.card--tint` — `--violet-050` on paper or `rgba(154,107,255,.10)` on night, no shadow, no border; use for helper callouts and horizon fact chips.
- `.card--interactive` — only for `<a>`/`<button>` cards. Hover: `translateY(-3px)`, border-color `rgba(107,47,235,.35)`, `--shadow-lift`, 200ms ease-out. Non-interactive cards never move.
- Card content order: mono meta row / eyebrow → title (H3/H4) → body 15–17px → optional `.link-arrow`. No icon-in-a-rounded-square headers; use numerals, dots, or the real icon only.
- **Chips / pills** (non-button): height 30–32px, pill, padding `0 12px`, DM Mono 500 11–12px uppercase `.08em` or DM Sans 600 13px (pick one per chip type, not mixed). Variants: neutral (`--paper-2` bg, ink-2), violet (`--violet-050` bg, violet-700), signal (`--signal-soft` bg, `--signal-ink`, 6px green dot), night (`rgba(255,255,255,.08)` bg, night-text, 1px night-line). A dot is always accompanied by text.
- **Data source note:** DM Mono 400 12px, muted/night-muted, line-height 1.55, prefixed with a 12px violet rule or "SOURCE —". Keep source notes visible beneath any stat; do not hide them in tooltips.
- **Hairline ledger:** use 1px `--line`/`--night-line` horizontal rules between rows with 24–32px vertical padding instead of wrapping every item in a card.

### 4.4 Phone mockup

- **Placement:** right column of the Product chapter (see §5.4) on a `.phone-stage`; never used in the hero (the hero uses the radar card).
- **Frame:**
  ```css
  .phone {
    --phone-w: clamp(17rem, 24vw, 21.5rem); /* 272–344px */
    width: var(--phone-w); aspect-ratio: 9 / 19.3; padding: .6rem;
    border-radius: 3.35rem; position: relative;
    background: linear-gradient(145deg, #4A4358 0%, #14101C 28%, #0A0A0B 65%, #2A1A45 100%);
    box-shadow: var(--shadow-phone);
  }
  .phone-screen {
    width: 100%; height: 100%; border-radius: 2.75rem; overflow: hidden;
    background: var(--paper); container-type: inline-size; position: relative;
  }
  ```
  Side buttons via two absolutely positioned 3px × 34/56px rounded bars on the right edge (`#2A2435`, inset highlight); left action button optional. Dynamic island: 6.8em × 1.8em, `#050506`, top `.7em`, centred, z-index above screens. Status bar: "9:41" left, simple CSS/SVG signal/battery glyphs right, DM Sans 700 ~1.05em, padding `1.1em 1.5em .3em`.
- **Scaling:** every element inside `.phone-screen` uses `em` and `.app-ui { font-size: 4.2cqw; }` (≈14px at 344px). This keeps the mockup crisp at all widths without transforms or duplicated media queries.
- **Screen transitions:** four `.app-screen` layers inside the screen; `.is-active` = opacity 1, `transform: none`; inactive = opacity 0, `transform: translateY(.9em)` (next) / `translateY(-.9em)` (previous), `pointer-events: none`; 300ms `--ease-out`. JS sets direction from the previous step index. Use `inert` on inactive screens.
- **Realism cues:** app UI uses paper `#F5F1EC`, ink `#0A0A0B`, violet `--violet-600`, signal `--signal`, DM Sans inside the phone (as the app does); no site nav or site typography inside the phone. The real P. icon renders at 4.5em with radius 28% for the app icon state.
- **Accessibility:** the phone is illustrative; each step's tab/description carries the same information. Either mark the phone stage `aria-hidden="true"` or give it `role="img"` with `aria-label` describing the active screen; never leave focusable controls inside the mockup.
- No 3D tilt, no hover gimmick on the phone. The stage and screen choreography carry it.

### 4.5 Interactive Find orb ("one button")

Used in the hero radar card at `--orb: clamp(10.5rem, 15vw, 13rem)` (168–208px); mobile ≤767px `clamp(9.5rem, 42vw, 11rem)`. Never shrink below 152px — it is the product.

- **Anatomy (stacked in one grid cell):** `.orb-halo` (1.7× orb, radial `rgba(107,47,235,.42) → transparent 68%`, idle breathing 4.2s ease-in-out scale .95↔1.03) → `.orb-rings` (three 1.5px rings at orb diameter, staggered 0/.35/.7s) → `.orb-sweep` (conic-gradient white wedge, masked to a ring) → `.orb-shock` (3px signal ring) → `<button class="orb-button">` with `.orb-sheen` top highlight, 24px glyph, main label DM Sans 800 20–22px white, sub-label DM Mono 500 10px uppercase white/72.
- **Button surface:** idle `--gradient-orb` + `--shadow-orb`; 1px inner rim `inset 0 0 0 1px rgba(255,255,255,.14)`. Hover: brightness 1.05, halo opacity +.15; active/pressed: `scale(.94)` in 90ms.
- **States (`data-state` on `.find-sim`):**

| State | Trigger | Orb appearance | Radar / route | Card / status | Duration |
|---|---|---|---|---|---|
| `idle` | Initial / reset | Purple, label "Find parking", sub "TAP ONCE" | Ambient rings; "YOU" dot; green spot hidden | "Tap the orb. See what opens." | — |
| `scanning` | Click / Enter / Space | Purple, label "Scanning", sub "NEARBY BLOCKS", `aria-busy="true"`, disabled visual state | Rings contract + sweep rotates 360° every 1.2s; radius ring flashes | Status: "Listening for a spot to open…" | 1400ms (250ms reduced motion) |
| `found` | Timer ends | `--gradient-orb-found`, label "Run it again" + replay glyph, sub "SPOT OPEN", ink-green text `#05170D`, `--shadow-orb-found` | Route draws 260px dash offset over 700ms after 150ms delay; green pin pops (spring 420ms); shock ring expands | Spot card rises 16px + fades: pill "SPOT OPEN", title "A driver is leaving on Oak Street.", meta "120 m away · ~2 min walk", line "Follow the green line. Signs and street rules still apply." | Stays until re-run |
| `found` (re-run) | Click orb | Brief 90ms press, then `scanning` | Route retracts instantly, pin fades before scanning begins | Card drops back to idle copy | — |

- **Radar card:** `.find-stage` background `--night`, top corners `var(--r-xl)`; inline SVG `viewBox="0 0 520 600"` with 5 vertical + 6 horizontal streets (`rgba(255,255,255,.10)` 1px), blocks `rgba(255,255,255,.025)`, dashed radius circle `r=150` `rgba(154,107,255,.45)`, street labels "OAK ST" / "4TH AVE" in DM Mono 10px `rgba(255,255,255,.38)` `.14em`. Ambient violet bloom behind the orb. Corner tags: top-left "CURB RADAR · 0.5 MI", top-right "DEMO · SIMULATED SPOT"; bottom-left "NO LOCATION ACCESS". These tags are non-negotiable for honesty.
- **Spot card:** absolutely anchored bottom 16–20px inside radar card (left/right 16px), `rgba(11,7,20,.82)` + `backdrop-filter: blur(14px)`, 1px `--night-line`, radius 24px, padding 18–20px, text night-text. On mobile, it may extend below the radar SVG inside the same card with solid `--night-2` background — no overflow clipping of text.
- **JS contract:** `const SCAN_MS = reduceMotion.matches ? 250 : 1400;`, single `setTimeout`, clear on reset; listen for `prefers-reduced-motion` changes. Button `aria-describedby` connects to the status line; status region `aria-live="polite"` announces only final result and scanning start, not every animation tick. In reduced motion: no halo/rings/sweep/shock, route appears fully drawn, spot card fades in with no translate, timing 250ms.
- **Route geometry (example, radar SVG):** YOU at `(212, 258)`; path `M212 258 H148 Q128 258 128 278 V376 Q128 396 148 396 H322 Q342 396 342 376 V318 Q342 298 362 298 H382`; SPOT pin at `(382, 298)`. `stroke: var(--signal); stroke-width: 3.5; stroke-linecap: round; stroke-dasharray: 268;` animate `stroke-dashoffset: 268 → 0`. A wider 12px `rgba(62,224,143,.18)` copy sits beneath as the route glow. All SVG decorative (`aria-hidden="true"`).

### 4.6 Sliders (Time Rebate)

Native `<input type="range">`, fully keyboard- and screen-reader-accessible, styled in CSS. One control per row: label + `<output>` value in DM Mono 500 14px on the right; 44px-high input; tick labels at ends/mid (DM Mono 11px muted); helper line 13px.

```css
.range { -webkit-appearance: none; appearance: none; width: 100%; height: 44px; background: transparent; cursor: pointer; }
.range::-webkit-slider-runnable-track {
  height: 6px; border-radius: 999px;
  background: linear-gradient(90deg, #6B2FEB 0 var(--fill, 50%), #ECE6DE var(--fill, 50%) 100%);
}
.range::-webkit-slider-thumb {
  -webkit-appearance: none; width: 28px; height: 28px; margin-top: -11px; border-radius: 50%;
  background: #fff; border: 2px solid #6B2FEB;
  box-shadow: 0 4px 12px rgba(42,11,122,.25), inset 0 0 0 2px #fff;
  transition: transform 160ms cubic-bezier(.16,1,.3,1), box-shadow 160ms;
}
.range:hover::-webkit-slider-thumb { transform: scale(1.08); }
.range:active::-webkit-slider-thumb { transform: scale(1.14); box-shadow: 0 0 0 8px rgba(107,47,235,.14), 0 4px 12px rgba(42,11,122,.3); }
.range:focus-visible { outline: none; }
.range:focus-visible::-webkit-slider-thumb { box-shadow: 0 0 0 4px #fff, 0 0 0 7px #6B2FEB; }
.range::-moz-range-track { height: 6px; border-radius: 999px; background: #ECE6DE; }
.range::-moz-range-progress { height: 6px; border-radius: 999px; background: #6B2FEB; }
.range::-moz-range-thumb {
  width: 24px; height: 24px; border-radius: 50%; background: #fff; border: 2px solid #6B2FEB;
  box-shadow: 0 4px 12px rgba(42,11,122,.25);
  transition: transform 160ms cubic-bezier(.16,1,.3,1);
}
.range:focus-visible::-moz-range-thumb { box-shadow: 0 0 0 4px #fff, 0 0 0 7px #6B2FEB; }
```

- JS sets `input.style.setProperty('--fill', pct + '%')` on `input`; do not animate the track gradient during drag. Output updates immediately; thumb transitions only.
- No tooltips that follow the thumb. Value lives in the `<output for="...">`; `aria-valuetext` is not needed for plain numeric sliders with a clear label, but include units in the label/helper (e.g., "Minutes I spend searching per trip").
- On dark surfaces, use `--night-2` track and `--signal` fill if a slider ever appears on night; default calculator sliders live on white, so violet fill stays.

### 4.7 Tabs, steppers, segmented controls

- **Canonical tablist:** `role="tablist"` (horizontal for Horizons, vertical for Product steps), each tab a `<button role="tab">` with `id`, `aria-selected`, `aria-controls`, roving `tabindex` (0 active, −1 others). Arrow keys move + activate, Home/End jump. Panels `role="tabpanel"` with `aria-labelledby`, `tabindex="0"` if no focusable content inside (`0` when they contain links).
- **Product step tabs (vertical list):** full-width buttons, text left, grid `48px 1fr`; large DM Mono 500 13px number in a 40px circle, H4 title + 15px description; padding 18px 20px; radius 20px; left rail 2px `--line`, with a 2px violet indicator that slides to the active item, and a 10px marker dot (violet when active; green when the step has been viewed? Keep simple: violet active only). Active: white background, `--shadow-card`, ink title; inactive: transparent, ink-2, hover paper/60. On ≤1023px: horizontal snap strip or 2×2 grid above the stage; on ≤600px use horizontal scroll-snap pills with the step title + number, hiding descriptions, and show the active description under the stage.
- **Horizons tabs (pill segmented):** wrapper `rgba(255,255,255,.06)` bg, 1px `--night-line`, padding 6px, pill radius; buttons 48px high, padding 0 24px, DM Mono 500 12px uppercase `.1em` ("01 NOW", "02 NEXT", "03 LATER"); inactive night-muted; active text ink on a paper thumb. Sliding thumb `.tab-thumb` absolutely positioned behind buttons, `transform: translateX()` + `width` set from `getBoundingClientRect()` on init/resize/click; transition 280ms `--ease-out`; reduced motion: none. Do **not** hide the tab labels behind an icon-only control.
- **Ensure 44px hit areas** even when chips look 32px tall (use padding or `::after` hit expansion).
