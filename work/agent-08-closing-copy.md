# ParkPact — Closing Copy

**Agent 08 · Brand Copywriter · Production-ready**

Closing sequence for the ParkPact marketing site. Voice: bold, warm, human, metropolitan — optimistic about cities and AI, allergic to hype. No sign-up forms; every primary CTA opens the live app.

**Recommended page order:** Mid-page CTA band (immediately after the product section) → FAQ → Closing manifesto → Footer.

**Link targets**

- **Live app:** `https://parking-app-chz.pages.dev/` — used by every primary CTA; open in a new tab.
- **In-page anchors:** `#how-it-works` (product section), `#experience` (interactive demo/tour), `#faq`, `#manifesto`, `#top` (page wrapper or header).
- **FAQ deep links:** `#faq-free`, `#faq-spots`, `#faq-leaving`, `#faq-availability`, `#faq-location`, `#faq-today`.
- Match `#how-it-works` and `#experience` to the final section IDs if another agent has already named them differently.

---

## 1. Closing Manifesto

**Page position:** Final content section before the footer, after the FAQ · `id="manifesto"`

**Eyebrow**

The ParkPact manifesto

**Large statement**

**NOBODY GREW UP<br>DREAMING OF<br>CIRCLING THE BLOCK.**

**Supporting copy**

You came to the city for the dinners, the detours, and the people who save you a seat — not for laps around the same three blocks. So we’re making parking as easy as pressing a button: one driver taps “I’m leaving,” another gets a real heads-up, and your minutes go back to family, friends, and the rest of your life. The future of parking is less searching, more living.

**CTAs**

- **Primary button:** Open ParkPact ↗ → `https://parking-app-chz.pages.dev/` (opens in a new tab)
- **Secondary link:** See how it works → `#how-it-works`

---

## 2. FAQ

**Page position:** After the mid-page CTA band · `id="faq"`

**Eyebrow**

Good to know

**Heading**

Questions? Straight answers.

**Dek**

How it works, what it needs from you, and what it can’t promise yet.

<a id="faq-free"></a>
### 1. Is ParkPact free — and do I need to sign up for this website?

**Yes. ParkPact is free to use, and this site never asks you to sign up.** No form, no email wall, no password — just open the page and explore. The live app handles sign-in separately and may ask you to create an account before you use it.

<a id="faq-spots"></a>
### 2. How does it find spots?

**Drivers tell drivers.** When someone nearby taps “I’m leaving,” ParkPact passes that signal along so you know a spot may be opening up and can head that way. It doesn’t scan the street with secret sensors or hold a bay for you — so a spot isn’t guaranteed to still be free when you arrive.

<a id="faq-leaving"></a>
### 3. What is “I’m leaving”?

**The simplest favor one driver can do another.** When you’re about to pull out, tap “I’m leaving” to let nearby drivers know a spot is opening on your block. Only tap when you’re really going — every honest signal keeps the map worth trusting.

<a id="faq-availability"></a>
### 4. Does it work outside cities — or everywhere?

**It’s built for busy city blocks, but it isn’t fenced in by a city limit.** ParkPact’s reach is people-powered: it can help wherever enough drivers are using it, and in a quiet neighborhood or outside the city with nobody else on the app, there may be no signals to show yet. Open it wherever you are and see what’s live nearby.

<a id="faq-location"></a>
### 5. What happens to my location?

**Your location makes the map local.** ParkPact uses it to show spots opening nearby and to point your “I’m leaving” signal to nearby drivers; your browser or device asks permission before sharing it, and you can still browse this site if you’d rather not. For the specifics on what the live app stores and shares, see its privacy policy.

<a id="faq-today"></a>
### 6. Is this the future — or what works today?

**Both — and we’ll be clear about which is which.** Drivers tapping “I’m leaving” is live in the app today. The bigger vision — cities where parking takes one tap and less of your evening disappears into traffic — is what we’re building toward. Think of today’s ParkPact as a real, people-powered head start, not a self-driving valet.

---

## 3. Footer

**Page position:** Below the closing manifesto.

### Brand column

**ParkPact**

**Tap once. Find parking.**

People-powered parking for anyone who’d rather be there already.

### Link group: Use ParkPact

- [Open ParkPact ↗](https://parking-app-chz.pages.dev/) — opens in a new tab
- [Try the experience](#experience)
- [See how it works](#how-it-works)

### Link group: Explore

- [FAQ](#faq)
- [Manifesto](#manifesto)
- [Back to top](#top)

### Link group: The details

- [Free, no sign-up here](#faq-free)
- [Spots come from drivers](#faq-spots)
- [Location & privacy](#faq-location)

### Tiny legal / source note

ParkPact is people-powered, not a reservation service: spot availability depends on nearby drivers using the app and isn’t guaranteed. The live app may require an account. This site is free, needs no sign-in, and has no sign-up form. Live app: parking-app-chz.pages.dev.

### Copyright line

© 2026 ParkPact. All rights reserved.

### Acknowledgment

Built with Claude.

---

## 4. Mid-Page CTA Band

**Page position:** Immediately after the product section, before the FAQ. Slim horizontal band; no form and no image needed.

**Headline**

STOP SEARCHING. START LIVING.

**One line**

See what nearby drivers are leaving right now — then get on with your day.

**Button**

Open ParkPact ↗ → `https://parking-app-chz.pages.dev/` (opens in a new tab)

---

## 5. Button & ARIA Microcopy

| # | Where it appears | Visible label | Accessible name / `aria-label` | Implementation note |
|---|---|---|---|---|
| 1 | Skip link (first focusable element) | Skip to main content | Skip to main content | No `aria-label` needed; visually hidden until focused. |
| 2 | Primary app CTA (header, mid-page band, manifesto, footer) | Open ParkPact ↗ | `aria-label="Open ParkPact in a new tab"` | External link to the live app with `target="_blank" rel="noopener noreferrer"`; the `↗` glyph is `aria-hidden="true"`. |
| 3 | Mobile navigation toggle | Menu / Close | `aria-label="Open menu"` / `aria-label="Close menu"` | Swap label, accessible name, and `aria-expanded` together; wire `aria-controls` to the nav panel. |
| 4 | Demo “I’m leaving” button | I’m leaving | `aria-label="I’m leaving — share this spot with nearby drivers"` | Active only while the demo is in its “parked” state; announce the confirmation in a polite live region. |
| 5 | Back to top | Back to top ↑ | `aria-label="Back to top"` | The `↑` glyph is `aria-hidden="true"`; links to `#top`. |

---

## Quick integration notes

- **One primary label everywhere:** “Open ParkPact ↗.” Avoid “Sign up,” “Get started,” or “Download” — there is nothing to sign up for or install on this site.
- **Navigation vs. action:** Use `<a>` for the app and in-page anchors; use `<button>` for the menu toggle and the demo’s “I’m leaving” action.
- **Manifesto line breaks:** Keep the three `<br>` breaks on desktop; let the statement wrap naturally on narrow screens. All display headlines can be uppercased in CSS if preferred.
- **No forms:** Every CTA is a link and the footer collects nothing — no newsletter field, no email capture.
