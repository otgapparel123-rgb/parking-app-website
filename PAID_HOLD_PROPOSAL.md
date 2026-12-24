# The $3 Hold — product proposal for approval

> **Status:** Proposal only. Awaiting Charles's approval before any `app/` or backend code is written.
>
> **One line:** Five minutes free. Three dollars to hold. Real money for the neighbor who saves your spot.
>
> **The simulator is no longer on the website** (the minimal page replaced it on 2026-12-23). It is in git at `2451906`, in `website/`. How it worked: https://otgapparel123-rgb.github.io/parking-app-website/ → scroll to **The $3 Hold** (inside section 03) → drag the 0–10 minute slider or tap **Quick · 3 min**, **Taking longer · 7 min**, **No-show · 10 min**.

---

## 1. The problem it solves

Today a driver leaving a spot can signal “I’m leaving,” and a nearby driver can claim it. But there is no commitment on either side:

- The leaving driver has no reason to wait more than a few seconds.
- The arriving driver can take several minutes and arrive to find the spot gone.
- Nobody is rewarded for the favor of waiting.

The $3 Hold turns that moment into a simple, fair contract.

---

## 2. The mechanic (as built in the website simulator)

| Time into the hold | State | What happens | Money |
|---|---|---|---|
| **0:00 – 5:00** | **Free hold** | Jordan (leaving) taps “I’ll hold it.” Maya (nearby) taps “I’m coming.” Jordan waits while Maya heads over. | If Maya confirms before 5:00: **Maya pays $0**. Jordan earns thanks + helper points. |
| **5:00 – 10:00** | **Paid hold** | At 5:00 the hold becomes paid. Maya can still confirm; the price is shown clearly. | On confirmation: **Maya pays $3**. **Jordan earns $2.40 (80%)**. **ParkPact keeps $0.60 (20%)**. |
| **10:00** | **Auto-release** | Nobody confirmed by 10:00. The hold expires, the spot disappears from the held state and returns to the map. Jordan is free to go. | **Nobody pays.** No stale pins, no hard feelings. |

**Boundary rules shown in the simulator:**
- **4:30** is still free.
- **5:00** is the first paid moment ($3 / $2.40 / $0.60).
- **9:30** is still a paid hold.
- **10:00** auto-releases; no charge.

The copy on the old site repeatedly said **example pricing** and **proposed**, so nobody mistook this for a live paid feature yet.

---

## 3. Why each person says yes

- **Arriving driver (Maya):** “If I’m quick, parking still costs me nothing. If I’m running late, $3 locks in a real spot and a person who is actually waiting for me.”
- **Leaving driver (Jordan):** “I was leaving anyway. Waiting a few extra minutes for a neighbor is a favor — and after five minutes it’s worth $2.40.”
- **ParkPact:** Earns $0.60 per completed paid hold, while making the handoff more reliable and giving drivers a reason to keep the network dense.

---

## 4. Proposed app behavior (for discussion — not implemented yet)

No code has been written in `app/` or `supabase/` for this. This is the behavior I would implement **after approval**:

1. **Leaving driver choice:** after “I’m leaving,” optionally **“Hold it for someone.”**
2. **Arriving driver claim:** nearby driver taps **“I’m coming”** (replaces/extends today’s claim flow for held spots).
3. **Timers:** server-authoritative 5:00 free window and 10:00 auto-release, so two phones never disagree.
4. **Live state:** both drivers see the same countdown, current price and status: `Free hold` → `Paid hold · $3` → `Completed` or `Auto-released`.
5. **Clear consent at 5:00:** both sides see the price and the 80/20 split before the paid hold begins. No surprise charges.
6. **Confirmation:** arriving driver confirms at the curb; payment is captured; holder payout is credited; receipt shows the split.
7. **No-show:** at 10:00 the hold auto-releases, nobody is charged, and the spot becomes available again.
8. **Fallback:** if the spot is gone, the holder leaves early, or payment fails, the arriving driver is not stranded — show the next open spot and never charge for a failed handoff.

### Key design rules
- The phone is the computer: no car hardware, no sensors, no connected-car requirement. A Honda Pilot and an EV get the same experience.
- The free window must be generous and obvious. Nobody should feel tricked into paying.
- Payment is only captured on a **confirmed handoff** (or as explicitly agreed when the paid hold starts — see open question 4).
- Every screen shows “posted signs always win” wherever street rules appear.

---

## 5. Open questions for Charles (need a decision before app work)

1. **Price:** is **$3** the right default for the first release? Flat everywhere, or city/time-based later?
2. **Free window:** is **5:00** right? Longer for dense downtowns or accessible spots?
3. **Auto-release:** is **10:00** the right maximum hold?
4. **When is Maya charged?** Proposal shown on the old site: the hold becomes *paid* at 5:00, and the $3 is captured on confirmed handoff. Alternative: authorize/charge at 5:00 to keep the paid hold, with no-show terms. Which do we want?
5. **Split:** is **80/20** ($2.40 / $0.60) the right starting split?
6. **Payouts:** in-app wallet, instant transfer, or monthly payout? Any tax/legal steps for paying drivers in each market?
7. **Cancel rules:** if Maya cancels at 6:00, does she pay anything? If Jordan must leave early, is Maya charged? (Proposal: nobody pays unless the handoff is confirmed.)
8. **Free handoffs still earn helper points?** (Proposal: yes — keep free holds attractive too.)
9. **Scope:** should the first release be native app only (`app/`), or also web (`mobile/`)?
10. **Legal check — charging for public curb spots:** some cities may restrict charging for public street/curb spots (as opposed to private driveways and lots). Before charging a hold fee on public curb spots, check the local rules in each launch city and confirm whether The $3 Hold launches on all spots or starts with private-hosted spaces. (Added from the PR #52 gate review.)

Once these are answered, the implementation can be split cleanly into a timer/state PR, a payments/payout PR, and a UI PR.

---

## 6. What was built on the old website

Removed from the site on 2026-12-23. All of it is in git at `2451906`, in `website/`.

- **Interactive simulator** with free / paid / no-show scenarios, boundary-accurate outputs, live region for screen readers, keyboard-friendly native slider, and mobile layout down to 320 px.
- **Illustration and receipts:** `assets/art/paid-hold.svg`; receipt lines showing exactly who pays and who earns.
- **Copy across the site:** “The $3 Hold” block inside section 03, FAQ entries (“How does a paid hold work?”, “What is ‘I’m leaving’?”, “Is this the future — or what works today?”), ticker line, and the earlier “No Tesla? No problem.” inclusion band.
- **Deeper idea bank:** see `IDEAS.md` (paid hold spec, Block Circles, Street rules decoded, Time Ledger, trust, AI concierge, Block Captain kit, experiments and guardrails).

---

## 7. Approval checklist for Charles

- [ ] Website story, design and copy are approved.
- [ ] The $3 Hold mechanic (free 5:00 → paid $3 → auto-release 10:00) is approved in principle.
- [ ] Price, free window, auto-release, split and payout approach are confirmed (or delegated back with answers).
- [ ] Legal check done on charging for public curb spots in the launch city/cities.
- [ ] Green light to implement in `app/` (and optionally `mobile/`) in a follow-up PR.

**Website questions or fixes:** comment on the website PR in `charlesonogwu/parking-app` or reply in T3.
**Product decisions:** comment on the “Proposal: The $3 Hold” issue or reply to Charles's T3 thread.
