# ParkPact — Hero Copy Deck

**Agent:** 02 — Hero Copy Lead  
**Scope:** Sticky nav, mobile menu, hero, one-tap simulator, trust strip, ticker  
**Voice:** Confident, warm, human, metropolitan. A little poetic, always clear.  
**App link:** `https://parking-app-chz.pages.dev/`

> **Production notes**
> - All strings below are final copy, not placeholders. Curly apostrophes (`’`), em dashes (`—`), ellipses (`…`) and arrows (`↗`, `↓`) are intentional; use them as written.
> - Spelling follows the brief: **curb** + **metres**. If the site is US-only, find-and-replace `metres` → `meters`.
> - Recommended IDs are used throughout (`#simulator`, `#the-idea`, etc.). Align them with the final `index.html`.
> - Only this file was created. `index.html`, `styles.css` and `script.js` were not touched.

---

## 0. Chosen hero at a glance

```text
People-powered parking

Tap once.
Find parking.
Be home for dinner.

When drivers leave a curb spot, they open it for someone nearby.
Less circling. More of your day — and the last 100 metres, handled.

[ Open ParkPact ↗ ]    [ Try the tap ↓ ]
Free to use. Opens the ParkPact app.    2-second concept demo.
```

---

## 1. Sticky nav & mobile menu

### 1.1 Sticky nav (desktop / tablet)

**Landmark:** `<nav aria-label="Primary">`

| Slot | Exact copy | Target | Notes |
|---|---|---|---|
| Skip link | `Skip to main content` | `#main-content` | First focusable element; visible on focus. |
| Wordmark | `ParkPact` | `#top` | Icon is decorative (`aria-hidden="true"`). Accessible name: `ParkPact — back to top`. |
| Link 1 | `The idea` | `#the-idea` | Origin / manifesto section. |
| Link 2 | `How it works` | `#how-it-works` | The people-powered mechanism. |
| Link 3 | `The future` | `#the-future` | The inspiring future of parking. |
| Link 4 (optional) | `Questions` | `#questions` | Include only if an FAQ section ships. |
| Nav CTA | `Open app` + `↗` | `https://parking-app-chz.pages.dev/` | Arrow is decorative. Accessible name: `Open app (opens in a new tab)`. |

**Desktop CTA markup guidance:** visible label `Open app` + decorative arrow + `<span class="sr-only"> (opens in a new tab)</span>`. If the app opens in the same tab, drop the hidden phrase. Opens in a new tab is recommended so the manifesto stays open behind it.

### 1.2 Mobile menu

**Toggle:** `<button aria-expanded="false" aria-controls="mobile-menu">`

| Slot | Exact copy | Notes |
|---|---|---|
| Toggle — closed | `Menu` | Visible text label. If the design is icon-only, use `aria-label="Open menu"`. |
| Toggle — open | `Close` | Same button, label swaps. If icon-only, `aria-label="Close menu"`. |
| Hidden heading | `Site menu` | `<h2 class="sr-only">`, labels the menu dialog/panel. |
| Visual kicker | `Where to?` | Small eyebrow at the top of the sheet. |
| Link 1 | `The idea` | Closes menu, scrolls to `#the-idea`. |
| Link 2 | `How it works` | Closes menu, scrolls to `#how-it-works`. |
| Link 3 | `The future` | Closes menu, scrolls to `#the-future`. |
| Link 4 (optional) | `Questions` | Only if the FAQ ships. |
| Secondary action | `Try the tap` + `↓` | Closes menu, scrolls to `#simulator`, then starts/restarts the simulation per 3.10. Arrow decorative. |
| Primary action | `Open ParkPact` + `↗` | Full-width button/link to the app. Accessible name: `Open ParkPact (opens in a new tab)`. |
| Microcopy | `Free to use. No sign-up on this site.` | Directly under the primary action. |
| Sign-off | `Tap once. Find parking.` | Small brand line at the bottom of the sheet. |

### 1.3 Nav behavior & accessibility notes

- Toggle labels and `aria-expanded` change together (`Menu` / `Close`). `Escape` closes the menu and returns focus to the toggle; focus is trapped inside the open sheet and body scroll is locked.
- In-page links close the menu, scroll to the section, and move focus to the section (`tabindex="-1"`). The backdrop is `aria-hidden="true"` and carries no copy.
- Mark the section currently in view with `aria-current="location"` (no extra copy).
- The visible label always begins the accessible name; decorative arrows live in `aria-hidden="true"` spans.
- `#top` should sit on the page wrapper or hero; `#main-content` on `<main>`.

---

## 2. Hero

### 2.1 Eyebrow

**Exact copy:** `People-powered parking`

Small mark/star beside it is decorative. Set in caps via CSS if the design calls for it; keep source casing as written.

### 2.2 H1 — chosen

```text
Tap once.
Find parking.
Be home for dinner.
```

- **Why this one:** The first two lines deliver the product and the app tagline verbatim; the third turns a parking moment into a human one. “Dinner” is specific, universal and a little poetic, and it sets up the simulator payoff (“voices and all”) and the ticker (“More dinner on the table”).
- **Build:** One `<h1>` containing three block spans (or `<br>` between lines). Optional accent color/italic on line 3 only. No character-by-character animation and no `aria-label`; screen readers should hear the three natural sentences in sequence.

### 2.3 H1 alternatives — chosen line plus three strong options

The chosen line (A) is repeated for side-by-side comparison; B–D are ready-to-test alternatives.

| # | 3-line H1 | Why it works / when to use |
|---|---|---|
| **A (chosen)** | `Tap once.`<br>`Find parking.`<br>`Be home for dinner.` | Most emotionally specific. Product, tagline and human payoff in eight words. Best for launch. |
| **B** | `Tap once.`<br>`Find parking.`<br>`Go live your day.` | Uses the app tagline verbatim and lands on the broadest benefit. Best low-risk A/B control and strongest for daytime commuters/errands. |
| **C** | `You’re almost there.`<br>`Someone’s leaving.`<br>`You’re already parked.` | Tells the people-powered mechanism as a tiny story. Strongest for cold traffic who have never heard of ParkPact. |
| **D** | `Good parking`<br>`isn’t luck.`<br>`It’s people.` | Most manifesto-like and shortest. Best for a brand-led campaign or social cutdown, but relies more on the subhead to explain the product. |

*Line 1 of option D intentionally has no period; the sentence runs into line 2.*

### 2.4 Subhead

**Exact copy:**

> When drivers leave a curb spot, they open it for someone nearby. Less circling. More of your day — and the last 100 metres, handled.

**Word count:** 24 words (under the 28-word limit; the em dash is not a word).

- Keep the full text together in one `<p>`. Optional visual emphasis on `Less circling. More of your day` via a `<span>`, but do not reorder the sentences.
- The plain-language explanation of the people-powered model comes first; the poetic payoff second.

### 2.5 Hero CTAs

| Priority | Visible label | Element / target | Accessible name | Helper text under button |
|---|---|---|---|---|
| **Primary** | `Open ParkPact` + `↗` | `<a href="https://parking-app-chz.pages.dev/" target="_blank" rel="noopener">` | `Open ParkPact (opens in a new tab)` | `Free to use. Opens the ParkPact app.` |
| **Secondary** | `Try the tap` + `↓` | `<a href="#simulator">`, progressively enhanced to scroll and start the simulation | `Try the tap` | `2-second concept demo.` |

**Rules**

- Arrows are decorative (`aria-hidden="true"`); the new-tab hint is an `sr-only` span inside the primary link.
- If the app opens in the same tab, drop `(opens in a new tab)` from the accessible name and keep the copy otherwise unchanged.
- Render both helper lines as small, muted text directly beneath their buttons, still meeting 4.5:1 contrast. Do not merge them into one run-on line.
- **“Try the tap” behavior:** with JS, scroll to `#simulator`, move focus to the simulator region (`tabindex="-1"`), then start the scan if the simulator is idle or in its found state. If it is already scanning, just scroll and focus. Without JS, the anchor jumps to the simulator and the visitor presses `Find parking`.
- Use the exact app URL for every app link in the nav, hero, mobile menu and simulator.

---

## 3. One-tap simulator

**Region:** `<section id="simulator" role="region" aria-labelledby="sim-title" aria-describedby="sim-note" tabindex="-1">`  
**Radar graphic:** `aria-hidden="true"` (the text status carries all meaning).

### 3.1 Persistent module copy

| Element | Exact copy | Notes |
|---|---|---|
| Module heading (visible, small label) | `One-tap simulator` | `<h2 id="sim-title">`. |
| Status badge (top-right) | `Concept simulation` | Always visible, in every state, including found. Non-interactive capsule; optional info dot is decorative. |
| Footnote (`id="sim-note"`) | `Concept simulation, not live parking data. Runs without GPS or location access.` | Always visible directly beneath the module. Never collapse, truncate or hide it. |
| Radar center label (decorative) | `You` | Idle and scanning states. Inside the `aria-hidden` radar. |
| Radar pin label (decorative) | `Open spot` | Found state only. Inside the `aria-hidden` radar. |
| Progress dots | *(no text)* | Four decorative dots (`aria-hidden="true"`), one per scanning frame. |

### 3.2 State timeline

| Phase | Timing | Radar | Primary control | Live region |
|---|---|---|---|---|
| **Idle** | Before tap | Still, no sweep | `Find parking` (enabled) | Empty |
| **Scan 1** | 0.0–0.5s | Sweep starts; dot 1 of 4 lights | `Scanning…` (`aria-disabled="true"`) | Start message injected at 0.0s |
| **Scan 2** | 0.5–1.0s | Sweeping; dot 2 of 4 | `Scanning…` | Unchanged |
| **Scan 3** | 1.0–1.5s | Sweeping; dot 3 of 4 | `Scanning…` | Unchanged |
| **Scan 4** | 1.5–2.0s | Sweeping; dot 4 of 4 | `Scanning…` | Unchanged |
| **Found** | At 2.0s; holds until action | Sweep stops; pin + `Open spot` appear | `Open ParkPact` + `Run it again` | Completion message injected at 2.0s |
| **Replay** | On `Run it again` | Resets to Scan 1 | `Scanning…` | Restart message injected |
| **Pure reset** (optional) | On `Reset` | Resets to Idle | `Find parking` | Reset message injected |

Total scan is **2.0 seconds**: four visible status frames at 500 ms each, then the found state at 2.0s. Do not reveal the pin, spot copy or time card before 2.0s. If timing changes, keep the 500 ms cadence and update the “2-second” helper copy and live-region timing together.

### 3.3 Idle state

| Field | Exact copy |
|---|---|
| Status headline | `Ready when you are.` |
| Supporting line | `Press Find parking to sweep the nearby blocks and see what one tap sets in motion.` |
| Primary button | `Find parking` |
| Time-reclaimed card | Hidden; reserve its final height so the module does not jump when results appear. |

### 3.4 Scanning states (~0.5s intervals)

**Primary button (all four frames):** `Scanning…` — disabled with `aria-disabled="true"` (not native `disabled`, so keyboard focus is retained); JS ignores clicks/Enter/Space while scanning.

**Constant supporting line (all four frames):** `Sweeping nearby blocks for a spot about to open.`

| Frame | Time | Changing status headline | Progress dots | Time card |
|---|---|---|---|---|
| 1 | 0.0–0.5s | `Scanning your block…` | 1 of 4 | Hidden |
| 2 | 0.5–1.0s | `Checking the next street…` | 2 of 4 | Hidden |
| 3 | 1.0–1.5s | `Looking one block over…` | 3 of 4 | Hidden |
| 4 | 1.5–2.0s | `Someone’s pulling out…` | 4 of 4 | Hidden |

- Headlines are short on purpose: each is visible for only half a second. Do not add extra lines or changing sub-copy to scanning frames.
- Visible scan headlines are ordinary DOM text, **not** a live region (see 3.8).

### 3.5 Found state

| Element | Exact copy | Notes |
|---|---|---|
| Status headline | `Open spot, one block over.` | |
| Supporting line | `A driver is pulling out. On ParkPact, drivers open spots like this when they leave.` | |
| Radar pin (decorative) | `Open spot` | Appears with a soft pop/pulse; no confetti. |
| Time-reclaimed label | `Time reclaimed` | |
| Time-reclaimed value | `4 min 12 sec` | Large display type. Accessible long form: `4 minutes 12 seconds`. |
| Emotional payoff line | `One more bedtime story — voices and all.` | Sits directly under the value; this is the heart of the found state. |
| Basis / fine print | `Illustrative example: 5 minutes circling becomes 48 seconds to park.` | Small text inside the time card. The maths is explicit: 5:00 − 0:48 = 4:12. |
| Primary action | `Open ParkPact` + `↗` | Link to the app, new tab. Accessible name: `Open ParkPact (opens in a new tab)`. |
| Secondary action | `Run it again` | Replay button (see 3.6). |
| Action helper text | `Free to use. Opens the ParkPact app.` | Small text directly under the two buttons. |
| Persistent badge + footnote | `Concept simulation` / `Concept simulation, not live parking data. Runs without GPS or location access.` | Both remain visible in the found state. |

**Time-card presentation:** Reveal the card with a short fade/slide. Do not count up from zero — a rolling counter implies 4:12 is elapsing on screen. For screen readers, pair an `sr-only` “4 minutes 12 seconds” with an `aria-hidden="true"` visual “4 min 12 sec” so the abbreviation is never read as “min” / “sec”.

### 3.6 Reset and replay

| Control | Visible label | Action | Live-region message | Focus after activation |
|---|---|---|---|---|
| **Replay (recommended)** | `Run it again` | Resets from Found and immediately runs the four scanning frames again (2.0s) | `Simulation restarted. Scanning nearby blocks for an open spot.` | Move focus to the primary control (`Scanning…`), which stays focusable via `aria-disabled="true"`, so focus never falls to `<body>`. |
| **Pure reset (optional)** | `Reset` | Returns to Idle without auto-starting | `Simulation reset. Ready when you are.` | Move focus to `Find parking`. |

Ship **one** of these, not both. Recommended: `Run it again` (one click = one more demo). If a pure reset is required, replace `Run it again` with `Reset` and pair it with the reset announcement above.

### 3.7 Controls & accessible names

| State | Control | Visible label | Markup | Accessible name / description |
|---|---|---|---|---|
| Idle | Primary | `Find parking` | `<button type="button">` | `Find parking`; `aria-describedby="sim-note"` |
| Scanning | Primary | `Scanning…` | Same button element, `aria-disabled="true"` | `Scanning…`; `aria-describedby="sim-note"`; activation ignored |
| Found | Primary | `Open ParkPact` + `↗` | `<a href="https://parking-app-chz.pages.dev/" target="_blank" rel="noopener">` | `Open ParkPact (opens in a new tab)` |
| Found | Secondary | `Run it again` | `<button type="button">` | `Run it again`; `aria-describedby="sim-note"` |
| Found (optional) | Reset | `Reset` | `<button type="button">` | `Reset`; `aria-describedby="sim-note"` |

**Build rules**

- Lock the primary control’s width so `Find parking` → `Scanning…` → `Open ParkPact` does not shift the layout. Keep it the largest, most tappable control in the module (minimum 56px tall).
- Set `aria-busy="true"` on the results area while scanning and `false` when found.
- Arrows and all radar labels/icons are `aria-hidden="true"`; the new-tab hint is an `sr-only` span.
- Keep one state in the DOM at a time (or use `hidden` on inactive state panels) so screen-reader reading order matches what is visible.
- On completion, if focus is still on the primary slot, carry it to `Open ParkPact` rather than dropping it on `<body>`. If the visitor moved focus elsewhere during the 2 seconds, leave focus alone; the live region announces the result.

### 3.8 `aria-live` messages

Use one dedicated, visually hidden live region that stays mounted and empty on load:

```html
<p id="sim-live" class="sr-only" role="status" aria-live="polite" aria-atomic="true"></p>
```

| Event | When | Exact message |
|---|---|---|
| **Start** | Scan begins from Idle (via `Find parking`, or hero `Try the tap` while Idle) | `Simulation started. Scanning nearby blocks for an open spot.` |
| **Complete** | 2000 ms after Start | `Simulation complete. Open spot found, one block over. Illustrative time reclaimed: 4 minutes 12 seconds — one more bedtime story, voices and all. Concept simulation, not live data.` |
| **Replay** | `Run it again` pressed (or hero `Try the tap` while Found) | `Simulation restarted. Scanning nearby blocks for an open spot.` |
| **Pure reset** (optional) | `Reset` pressed | `Simulation reset. Ready when you are.` |

**Build rules**

- Inject the Start message at 0.0s and the Complete message at 2.0s. Do **not** send the four 500 ms scan frames through the live region; 500 ms updates queue up and chatter over the result.
- Start and Replay use different wording, so replaying never sets identical text and fails to announce.
- The Complete message spells out “4 minutes 12 seconds” in full and ends with the transparency reminder.

### 3.9 Transparency microcopy — where it appears

| Where | Exact copy |
|---|---|
| Module badge (always visible) | `Concept simulation` |
| Module footnote (always visible) | `Concept simulation, not live parking data. Runs without GPS or location access.` |
| Hero secondary helper | `2-second concept demo.` |
| Found time-card basis line | `Illustrative example: 5 minutes circling becomes 48 seconds to park.` |
| Trust strip item 4 | `Simulation, not GPS.` / `The one-tap demo runs right here — no location access.` |

Never hide the badge or footnote behind a tooltip, hover state or collapse. Avoid the word “live” for anything inside the simulator; call the spot “simulated” anywhere it is labelled outside the radar.

### 3.10 Motion, timing & focus notes

- **Reduced motion:** keep the four text frames and 2.0s timing, but replace radar sweep/rotation and pin bounce with simple fades or instant swaps; no count-up on the time value.
- **Timers:** drive frames from a start timestamp and clear them on reset/unmount. If the tab is hidden mid-scan, finish promptly on return rather than leaving `Scanning…` stuck.
- **Hero `Try the tap`:** smooth-scroll (instant under reduced motion), focus `#simulator`, then start if Idle or restart if Found; leave an in-progress scan alone. The mobile-menu `Try the tap` action behaves the same way.
- **Keyboard:** native buttons handle Enter/Space. During scanning the primary control keeps focus via `aria-disabled="true"`; guard its click handler against repeat activation.
- **Pointer:** cursor shows progress during scanning; no double-fire on fast taps.

---

## 4. Trust / proof strip

**Placement:** directly beneath the hero and above the ticker.  
**Accessible heading:** `<h2 id="trust-title" class="sr-only">Good to know</h2>`; wrap in `<section aria-labelledby="trust-title">` with a `<ul>` of four items. Each item is a `<strong>` lead followed by a muted supporting line. Icons (if used) are decorative and `aria-hidden="true"`.

| # | Lead (visible, bold) | Support line (visible, muted) | Decorative icon direction (optional) |
|---|---|---|---|
| 1 | `Free to use.` | `Open the app and go.` | Check mark / spark |
| 2 | `No sign-up here.` | `No forms. No email. Just the app.` | Form / envelope with slash |
| 3 | `People-powered.` | `Spots are opened by drivers who are leaving.` | Two drivers / swap arrows |
| 4 | `Simulation, not GPS.` | `The one-tap demo runs right here — no location access.` | Radar / location pin |

**Why these are safe:** every item is a product fact or behaviour from the brief — free to use, no sign-up on this site, drivers open spots when leaving, and the simulator needs no location. There are no user counts, ratings, time-saved statistics or popularity claims.

**Layout note:** 4 columns on desktop, 2×2 on tablet, 1 or 2 columns on mobile. Keep the strip lightweight: no boxes heavier than the hero CTAs, no testimonial styling. If pricing ever changes, update item 1 first.

---

## 5. Ticker / marquee — transition to “The idea”

### 5.1 Visible sequence

Six segments, looped. Segment 3 deliberately hands off to the origin/manifesto section that follows.

1. `The last 100 metres shouldn’t cost you the evening.`
2. `Less circling. More dinner on the table.`
3. `One driver leaves. Another arrives. That’s the whole idea.`
4. `More time with your people. Less time around the block.`
5. `Parking, powered by people.`
6. `Tap once. Find parking.`

**Separator:** `✦` — decorative, `aria-hidden="true"`, between every segment and after the last one before the loop restarts.

**As one line (source copy):**

```text
The last 100 metres shouldn’t cost you the evening. ✦ Less circling. More dinner on the table. ✦ One driver leaves. Another arrives. That’s the whole idea. ✦ More time with your people. Less time around the block. ✦ Parking, powered by people. ✦ Tap once. Find parking. ✦
```

Total: 43 words across 6 segments.

### 5.2 Accessible text & controls

- Mark the animated track `aria-hidden="true"` and duplicate it exactly once for the seamless loop. Provide this single static, visually hidden copy for assistive tech:

```text
The last 100 metres shouldn’t cost you the evening. Less circling. More dinner on the table. One driver leaves. Another arrives. That’s the whole idea. More time with your people. Less time around the block. Parking, powered by people. Tap once. Find parking.
```

- **Pause/Play control (recommended for WCAG 2.2.2, since the ticker moves for more than five seconds):**
  - Moving state: visible label `Pause`; accessible name `Pause the scrolling text`.
  - Paused state: visible label `Play`; accessible name `Play the scrolling text`.
  - Small, high-contrast control at the edge of the ticker, reachable by keyboard; the ticker also pauses on hover and `focus-within`.
- Under `prefers-reduced-motion: reduce`, do not animate: render the accessible line as static wrapped/centered text with decorative `✦` separators and hide the Pause button.

### 5.3 Motion notes

- Duplicate track + linear infinite translate for a seamless loop. Target a calm, legible pace — roughly 45–60 px/s, about 32–38 seconds per loop on desktop — and favor slower over faster.
- Do not pause mid-word or jump when the user toggles Pause/Play; resume from the same transform position.
- Keep the ticker full-bleed with clipped overflow; never let it cause horizontal page scroll.

---

## 6. Handoff checklist

- [ ] **H1, subhead** and all helper lines use the exact strings above (curly punctuation included).
- [ ] **Subhead is 24 words**, under the 28-word cap.
- [ ] **App URL** is identical on desktop nav CTA, mobile menu CTA, hero primary CTA and simulated `Open ParkPact`.
- [ ] **New-tab pattern:** arrow is decorative; `(opens in a new tab)` is in an `sr-only` span. Drop it consistently if links open in the same tab.
- [ ] **Simulator timing:** 4 × 500 ms frames → Found at 2.0s; no result elements before 2.0s.
- [ ] **Simulator transparency:** `Concept simulation` badge and footnote visible in Idle, all Scanning frames and Found; basis line visible in Found.
- [ ] **Live region:** empty on load; Start, Complete, Replay (and optional Reset) messages only; no per-frame chatter.
- [ ] **Focus:** never dropped to `<body>` on replay or when `Scanning…` becomes `Open ParkPact`; focus lands on `#simulator` when arriving via `Try the tap`.
- [ ] **Reduced motion:** radar sweep, pin bounce, smooth scroll and ticker animation all respect `prefers-reduced-motion`.
- [ ] **Ticker:** second track copy is `aria-hidden`; static accessible copy present; Pause/Play works and remains keyboard reachable.
- [ ] **Trust strip:** four product-fact items, no unverifiable claims; update item 1 if the app is ever no longer free.
- [ ] **IDs exist in final HTML:** `#top`, `#main-content`, `#the-idea`, `#how-it-works`, `#the-future`, `#questions` (optional), `#simulator`, `#sim-title`, `#sim-note`, `#sim-live`, `#trust-title`.
