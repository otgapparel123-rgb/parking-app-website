# ParkPact — Ideas for the Next App Chapter

> **North star:** Any car. Any phone. Any block. One tap.
>
> ParkPact should feel like a superpower for someone in a 2012 Honda Pilot, a leased Nissan, a rental, or a neighbor’s borrowed car — not a perk for people who can afford a computer on wheels.

This document is the handoff to the app task force. It separates **what is in the app today**, **what the website already imagines**, and **what to build next**.

---

## 1. The inclusion principle: the phone is the computer

Most “smart parking” ideas quietly assume the car is connected. ParkPact shouldn’t. The car only needs to park; the phone in the driver’s pocket does the thinking.

**Product rule:** if a feature would stop working because the car is old, basic, rented or borrowed, redesign the feature.

- No sensors, no transponders, no dash hardware, no OBD dongle, no car-brand account.
- Works on the phone’s browser as an installable PWA — no app-store gate, no new phone required.
- Every car gets the same one-tap experience: a 2009 Honda Pilot, a 2016 Nissan, a lease, a rental, a company van, an EV.
- Accessibility is part of inclusion: large text, strong contrast, screen-reader labels, thumb-friendly controls, low-bandwidth loading and plain-language copy.
- Trust is part of inclusion: a spot that someone posts should be a real signal, not a lottery ticket.

**Website already says it:** “No Tesla? No problem.” band in the app section, trust strip “Any car counts,” FAQ “Do I need a Tesla or a ‘connected’ car?”, ticker “No Tesla required. Your Honda Pilot counts.”, and the “Any car. Zero hardware.” card in Next for the app.

**The flagship paid-hold idea is now on the website:** “The $3 Hold” lives inside the Meet ParkPact section, with an interactive simulator and FAQ. The app task force should treat the numbers below as a starting design, not final pricing.

---

## 2. Here now — protect and sharpen these

| Feature | Why it matters | Next refinement |
|---|---|---|
| **One-tap Find parking** | The whole promise in one thumb press. | Make the first tap feel instant: scan radius feedback, clear “looking…” state, helpful empty state when no one nearby is leaving. |
| **I’m leaving** | Turns every departing driver into a source. | One thumb, three windows (now / 2 min / 5 min), gentle honesty nudge. Add “Hold it for someone” when a nearby driver taps “I’m coming.” Consider a home-screen shortcut or lock-screen widget later. |
| **Hold for a nearby driver** (first five minutes free) | Lets a leaving driver commit to waiting for a specific arriver. | Two-tap contract: driver A “I’ll hold it,” driver B “I’m coming.” Auto-release if nobody confirms by 10:00. |
| **Live nearby spot map** | Shows real openings while there’s still time to turn. | Rough circle first, exact curb when close (already in the design preview) to protect the spot and the leaver. |
| **3D approach view** | Ends the last 100 meters with confidence. | Always pair the green gap with text (“Your spot”); never rely on colour alone. Phone-only rendering, no car compute. |
| **Claim → confirm handoff** | One spot, one claim. No double-booking. | Make failure gentle: if a spot disappears, offer the next-best opening and a one-tap “still looking.” |
| **Helper points & streaks** | Rewards the good-neighbour act. | Show the human thank-you: “Jordan earned +10 because you confirmed.” Consider block-level streaks and simple, non-cash rewards. |
| **Move-by alerts, meter timer, find-my-car** | Keeps ParkPact useful after the handoff. | Explain the value in one line at the parked screen; make saved-spot privacy device-first where possible. |

---

## 3. Build next — high-impact, zero-hardware ideas

### 3.1 Paid holds — the flagship next feature

**One-line pitch:** Five minutes free. Three dollars to hold. Real money for the neighbour who saves your spot.

**How it works (proposed):**

1. **Offer:** A driver about to leave taps “I’m leaving,” then chooses **“Hold it for someone.”**
2. **Claim:** A nearby driver taps **“I’m coming.”** The spot is now held for them and shown as held on the map.
3. **Free window (0:00–5:00):** If the arriving driver confirms at the curb before 5:00, the handoff is free. Nobody pays. The driver who held the spot earns thanks and helper points.
4. **Paid hold (5:00–10:00):** At 5:00 the hold converts to a paid hold (example price: **$3**). When the arriving driver confirms, $3 is collected and split **80/20**: **$2.40 to the driver who held the spot**, **$0.60 to ParkPact**.
5. **Auto-release (10:00):** If nobody confirms by 10:00, the hold automatically expires, nobody pays, the spot returns to the map, and the holder is free to leave.

**Why each side says yes:**
- **Arriving driver:** I can lock in a real spot for $3 if I’m running late; if I’m quick, it costs me nothing.
- **Leaving driver:** I can do a neighbour a favour and earn $2.40 for a few extra minutes — a real reason to wait instead of driving off.
- **ParkPact:** The platform earns $0.60 per completed paid hold while making the network more reliable for everyone.

**Design details to protect the idea:**
- Show the clock and the price clearly at every moment: “Free for 5:00” → “$3 hold” → “Auto-releases at 10:00.”
- Make the free window generous and visible; nobody should feel tricked into paying.
- Charge only on confirmed handoff, never just for claiming. If the hold expires, nobody pays.
- Show the holder their earnings before they commit: “Hold 5+ minutes → earn $2.40.”
- Keep the receipt human and transparent: “Maya paid $3.00 · Jordan earned $2.40 · ParkPact kept $0.60.”
- Handle the edge cases: arriving driver cancels, holder has to leave early, spot is gone, payment fails. Always fall back to the next open spot and a free release.
- Use example pricing on the website until final pricing and payments are live. Label the feature **“Proposed”**, not available now.

**Open questions for the task force:**
- Is $3 the right default, or should the price vary by city, time and demand? Should it be a preset tip (e.g. $2 / $3 / $5) chosen by the arriving driver?
- Should the free window be 5 minutes everywhere, or longer for dense downtowns / accessible spots?
- What happens if the arriving driver is 30 seconds away at 5:00 — a short grace ping before charging?
- Payout mechanics: in-app wallet, instant transfer, or monthly payout? What are the legal/tax requirements per market?
- Should the holder earn a small helper-point bonus on free handoffs too? (Yes, to keep free holds attractive.)
- Can a driver hold a spot for a **specific person** (a friend or Block Circle member) under the same rules?

### 3.2 Block Circles
Private, trusted groups for the places people already belong to: apartment buildings, schools, faith groups, gyms, game-day crews, street associations.
- Members see each other’s “I’m leaving” openings first.
- Invite by link or QR poster in a lobby, noticeboard or shop window. No app-store install.
- Why it wins: density. A parking network only works when enough people on the same block are on it.
- Existing groundwork in the app repo: branches `kas/private-groups`, `kas/block-invites`, `kas/collab-workflow`.

### 3.3 Street rules, decoded
Street signs are badly designed on purpose, and every city writes them differently.
- Show the real rule in plain language before the driver pulls in: sweeping window, meter limit, permit zone, alternate-side rules.
- Warn before the sweeper, not after the ticket.
- Use free/open city data where available; never pretend to have coverage that isn’t there.
- Existing groundwork: `kas/city-packs`, `kas/nyc-curb-index`, `kas/nyc-asp-status`, `kas/city-data-api`.

### 3.4 The Time Ledger
A personal, shareable tally of minutes and evenings returned.
- After each confirmed handoff: “You got 6 minutes back. That’s 42 minutes this month.”
- Monthly recap card sized for sharing: “ParkPact gave me back 3 dinners and 1 Saturday morning this month.”
- Feeds the website’s Time Rebate idea with real, optional, privacy-light numbers.

### 3.5 Trust that travels
A stranger’s “I’m leaving” is only useful if it’s true.
- Lightweight reliability built from confirmed handoffs, not a credit score.
- Small, human nudges: “Only tap I’m leaving when you’re really going.”
- Reward accurate signals; make it easy to flag a spot that was gone.

### 3.6 The parking concierge (AI, but useful)
- Natural language: “Find parking near the restaurant at 7, close to the entrance, not on street-cleaning side.”
- The assistant returns a plan, not a wall of pins: best spot now, backup block, move-by time, walk to the door.
- Runs on the phone, so it works in any car. No hallucinated spots: if the network is quiet, say so.

### 3.7 Leaving, predicted
- Use the phone’s motion/geofence (with permission) to notice when a driver is pulling away, then ask a single question: “Leaving?”
- One tap turns the departure into a signal for the next driver.
- Still works without prediction: the manual “I’m leaving” button is always one tap away.

### 3.8 Block Captain kit (growth, not code)
- A free launch pack for one street or building: QR posters, a simple one-page how-to, a short video, and a Block Captain badge.
- Goal: light up one block at a time instead of launching a whole city at once.
- Partner with libraries, community boards, faith groups, campuses and local businesses — places where people already park and already talk to each other.

---

## 4. Further horizons — ideas beyond the site

The website now keeps its spotlight on **The $3 Hold** inside the Meet ParkPact section (no separate Horizons section). These four concepts remain in the idea bank for future exploration:

- **Curb Relay** — verified handoffs chain down the block, so leaving a spot becomes a relay, not a loss.
- **The Curbside Conductor** — an AI conductor coordinates deliveries, buses, residents and bikes in real time.
- **The 15-Minute Curb** — a drop-off bay becomes the centre of neighbourhood life.
- **The Dinner Clock** — cities measure parking by whether dinner arrives warm, using a public Time Returned ledger.

Use these as design north stars. Don’t put them in the app as “available now” until they are real.

---

## 5. What the app task force should test first

| Question | Why it matters | How to test cheaply |
|---|---|---|
| Can a first-time visitor find a spot in under 10 seconds? | One tap is the brand promise. | Usability test with 5 drivers on their own phones, including one older car owner. |
| Do enough people tap “I’m leaving” when they leave? | Supply is the whole network. | Small pilot on one block; measure posts per parked driver and time-to-claim. |
| Do handoffs complete? | A claimed spot isn’t a solved problem. | Track claim → parked confirmation; fix drop-off with reminders and fallback spots. |
| Does it work for non-connected cars? | Inclusion is the differentiator. | No car integrations in onboarding; test with a rental, an older Nissan/Honda and an EV. |
| Do people trust a stranger’s signal? | One false spot can kill a block. | Show helper name, timing and history; measure “spot was gone” reports. |

**North-star metric:** minutes returned per driver per week. Pair it with handoff confirmation rate, weekly active helpers, the share of users who never connect a car, and for paid holds: free-window completion rate, paid-hold conversion rate, average holder earnings, and auto-release rate.

**Paid-hold experiment to run first:** on one busy block, test a $3 default with an 80/20 split. Measure how many claims confirm inside 5:00 (free), how many convert to paid, how often holds expire at 10:00, and whether holders report feeling fairly paid. If too many people race the clock, try a 30-second grace warning at 4:30; if too few holds convert, test a longer free window or let the arriving driver choose $2 / $3 / $5.

---

## 6. Website backlog (when we want more)

- **Sign decoder mini-game:** show a confusing street sign, let visitors tap the plain-language answer; fold into the “Street rules, decoded” card.
- **Real city data explorer:** pick a city and see parking-search hours from verified sources; no accounts, no tracking.
- **Shareable Time Rebate card:** let a visitor download a clean image of their rebate result (generated in-browser, no server).
- **Block Captain sign-up:** if a form is ever added, keep it optional and separate from browsing; the site must stay useful with zero sign-in.
- **Live event mode:** “Parking for the game” one-tap landing pages for venues and neighbourhoods.
- **Install prompt:** optional “Add ParkPact to your home screen” after the visitor opens the app.

---

## 7. Guardrails

- Never say ParkPact guarantees a spot or “works everywhere” — it is people-powered and depends on nearby drivers.
- Always distinguish **app today**, **in development**, **concept**, and **available now**.
- Don’t call the car smart. Call the driver’s phone smart.
- Paid holds are labeled **proposed** and use **example pricing** until payments and payouts are live.
- No paid gate on this website. No forms that collect data (the host sign-up is a demo that sends and saves nothing). No login. No tracking pixels.
