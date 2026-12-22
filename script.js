/* ==========================================================================
   ParkPact — interactions
   Vanilla JS, no dependencies, no tracking, no sign-in.
   ========================================================================== */
(() => {
  "use strict";

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const prefersReduced = () => reducedMotion.matches;
  const scrollBehavior = () => (prefersReduced() ? "auto" : "smooth");

  /* ----------------------------------------------------------------------
     Header: scrolled state, scroll progress, scroll spy
     ---------------------------------------------------------------------- */
  const header = $("#site-header");
  const scrollBar = $("#scroll-bar");
  let scrollTicking = false;

  function updateScrollUI() {
    const scrollY = window.scrollY || window.pageYOffset || 0;
    if (header) header.classList.toggle("is-scrolled", scrollY > 24);
    if (scrollBar) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(100, Math.max(0, (scrollY / max) * 100)) : 0;
      scrollBar.style.width = pct.toFixed(2) + "%";
    }
    scrollTicking = false;
  }

  function requestScrollUI() {
    if (!scrollTicking) {
      scrollTicking = true;
      window.requestAnimationFrame(updateScrollUI);
    }
  }

  window.addEventListener("scroll", requestScrollUI, { passive: true });
  window.addEventListener("resize", requestScrollUI);
  updateScrollUI();

  // Scroll spy for the desktop nav
  const navLinks = $$("[data-nav]");
  const spySections = navLinks
    .map((link) => {
      const id = link.getAttribute("href");
      return id && id.startsWith("#") ? document.querySelector(id) : null;
    })
    .filter(Boolean);

  let activeSpy = "";
  function setActiveNav(id) {
    if (!id || id === activeSpy) return;
    activeSpy = id;
    navLinks.forEach((link) => {
      const isCurrent = link.getAttribute("href") === "#" + id;
      link.classList.toggle("is-current", isCurrent);
      if (isCurrent) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }

  if ("IntersectionObserver" in window && spySections.length) {
    const spyObserver = new IntersectionObserver(
      (entries) => {
        // Pick the section closest to the upper third of the viewport.
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length) setActiveNav(visible[0].target.id);
      },
      { rootMargin: "-38% 0px -52% 0px", threshold: 0 }
    );
    spySections.forEach((section) => spyObserver.observe(section));

    const clearObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting && entry.boundingClientRect.top > window.innerHeight * 0.6) {
            // Section has not entered the reading band yet; nothing to clear.
          }
        });
      },
      { rootMargin: "-38% 0px -52% 0px", threshold: 0 }
    );
    // When the hero is in view, no section owns the nav.
    const hero = $("#top");
    if (hero) clearObserver.observe(hero);
  }

  /* ----------------------------------------------------------------------
     Reveal on scroll
     ---------------------------------------------------------------------- */
  const revealItems = $$("[data-reveal]");
  if ("IntersectionObserver" in window && !prefersReduced()) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -7% 0px", threshold: 0.08 }
    );
    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("in-view"));
  }

  /* ----------------------------------------------------------------------
     Mobile menu (focus trap, Escape, scroll lock)
     ---------------------------------------------------------------------- */
  const menuToggle = $("#menu-toggle");
  const mobileMenu = $("#mobile-menu");
  const menuClose = $("#mobile-menu-close");
  let lastFocusedBeforeMenu = null;
  let menuIsOpen = false;

  function getMenuFocusable() {
    if (!mobileMenu) return [];
    return $$(
      'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])',
      mobileMenu
    ).filter((el) => el.offsetParent !== null || el === document.activeElement);
  }

  function openMenu() {
    if (!mobileMenu || !menuToggle || menuIsOpen) return;
    menuIsOpen = true;
    lastFocusedBeforeMenu = document.activeElement;
    mobileMenu.hidden = false;
    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Close menu");
    const label = $(".menu-toggle-label", menuToggle);
    if (label) label.textContent = "Close";
    document.body.classList.add("menu-open");
    window.requestAnimationFrame(() => {
      const first = $("a, button", mobileMenu);
      if (first) first.focus({ preventScroll: true });
    });
  }

  function closeMenu(returnFocus = true) {
    if (!mobileMenu || !menuToggle || !menuIsOpen) return;
    menuIsOpen = false;
    mobileMenu.hidden = true;
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
    const label = $(".menu-toggle-label", menuToggle);
    if (label) label.textContent = "Menu";
    document.body.classList.remove("menu-open");
    if (returnFocus) {
      const target = lastFocusedBeforeMenu && document.contains(lastFocusedBeforeMenu)
        ? lastFocusedBeforeMenu
        : menuToggle;
      target.focus({ preventScroll: true });
    }
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
      if (menuIsOpen) closeMenu();
      else openMenu();
    });

    if (menuClose) menuClose.addEventListener("click", () => closeMenu());

    mobileMenu.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu();
        return;
      }
      if (event.key !== "Tab") return;
      const focusable = getMenuFocusable();
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });

    // Close when a link is chosen; the link's own action still runs.
    $$("a", mobileMenu).forEach((link) => {
      link.addEventListener("click", () => {
        const isTryTap = link.hasAttribute("data-try-tap");
        closeMenu(!isTryTap);
      });
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 1080 && menuIsOpen) closeMenu(false);
    });
  }

  /* ----------------------------------------------------------------------
     One-tap simulator
     ---------------------------------------------------------------------- */
  const simConsole = $("#sim-console");
  const simulator = $("#simulator");
  const simStage = $("#sim-stage");
  const simHeadline = $("#sim-headline");
  const simSupport = $("#sim-support");
  const simKicker = $(".sim-kicker");
  const simDots = $$("#sim-dots i");
  const simResult = $("#sim-result");
  const simFind = $("#sim-find");
  const simFindLabel = $("#sim-find-label");
  const simOpen = $("#sim-open");
  const simAgain = $("#sim-again");
  const simHint = $("#sim-hint");
  const simLive = $("#sim-live");

  const SIM_FRAMES = [
    "Scanning your block…",
    "Checking the next street…",
    "Looking one block over…",
    "Someone’s pulling out…"
  ];
  const SIM_SUPPORT_SCANNING = "Sweeping nearby blocks for a spot about to open.";
  const SIM_SUPPORT_FOUND = "A driver is pulling out. On ParkPact, drivers open spots like this when they leave.";
  let simState = "idle";
  let simTimers = [];

  function clearSimTimers() {
    simTimers.forEach((timer) => window.clearTimeout(timer));
    simTimers = [];
  }

  function setDots(count) {
    simDots.forEach((dot, index) => dot.classList.toggle("is-on", index < count));
  }

  function resetSimVisuals() {
    if (simResult) {
      simResult.classList.remove("is-in");
      simResult.hidden = true;
    }
    setDots(0);
    if (simOpen) simOpen.hidden = true;
    if (simAgain) simAgain.hidden = true;
    if (simFind) {
      simFind.hidden = false;
      simFind.removeAttribute("aria-disabled");
    }
  }

  function finishSimulation() {
    if (!simConsole) return;
    const findHadFocus = document.activeElement === simFind;
    simState = "found";
    simConsole.dataset.state = "found";
    if (simStage) simStage.setAttribute("aria-busy", "false");
    setDots(4);
    if (simKicker) simKicker.textContent = "Spot found · simulated";
    if (simHeadline) simHeadline.textContent = "Open spot, one block over.";
    if (simSupport) simSupport.textContent = SIM_SUPPORT_FOUND;
    if (simHint) simHint.textContent = "Free to use. Opens the ParkPact app.";
    if (simFind) {
      simFind.hidden = true;
      simFind.removeAttribute("aria-disabled");
    }
    if (simOpen) simOpen.hidden = false;
    if (simAgain) simAgain.hidden = false;
    if (simResult) {
      simResult.hidden = false;
      // Wait one frame so the transition can play.
      window.requestAnimationFrame(() => simResult.classList.add("is-in"));
    }
    if (simLive) {
      simLive.textContent =
        "Simulation complete. Open spot found, one block over. Illustrative time reclaimed: 4 minutes 12 seconds — one more bedtime story, voices and all. Concept simulation, not live data.";
    }
    if (findHadFocus && simOpen) {
      simOpen.focus({ preventScroll: true });
    }
  }

  function startSimulation(isReplay = false) {
    if (!simConsole) return;
    if (simState === "scanning") return;

    clearSimTimers();
    simState = "scanning";
    simConsole.dataset.state = "scanning";
    if (simStage) simStage.setAttribute("aria-busy", "true");
    resetSimVisuals();
    if (simKicker) simKicker.textContent = "Block scan · simulated";
    if (simHeadline) simHeadline.textContent = SIM_FRAMES[0];
    if (simSupport) simSupport.textContent = SIM_SUPPORT_SCANNING;
    if (simHint) simHint.textContent = "Sweeping nearby blocks — this is a simulation.";
    if (simFind) {
      simFind.setAttribute("aria-disabled", "true");
      simFindLabel.textContent = "Scanning…";
    }
    setDots(1);
    if (simLive) {
      simLive.textContent = isReplay
        ? "Simulation restarted. Scanning nearby blocks for an open spot."
        : "Simulation started. Scanning nearby blocks for an open spot.";
    }

    SIM_FRAMES.forEach((frame, index) => {
      if (index === 0) return;
      simTimers.push(
        window.setTimeout(() => {
          if (simState !== "scanning") return;
          if (simHeadline) simHeadline.textContent = frame;
          setDots(index + 1);
        }, index * 500)
      );
    });

    simTimers.push(
      window.setTimeout(() => {
        if (simState === "scanning") finishSimulation();
      }, 2000)
    );
  }

  if (simFind && simConsole) {
    simFind.addEventListener("click", () => {
      if (simFind.getAttribute("aria-disabled") === "true") return;
      startSimulation(false);
    });
  }

  if (simAgain) {
    simAgain.addEventListener("click", () => {
      startSimulation(true);
      if (simFind && !simFind.hidden) simFind.focus({ preventScroll: true });
    });
  }

  // "Try the tap" links (hero + mobile menu)
  $$("[data-try-tap]").forEach((trigger) => {
    trigger.addEventListener("click", (event) => {
      event.preventDefault();
      if (menuIsOpen) closeMenu(false);
      if (!simulator) return;
      const wasScanning = simState === "scanning";
      const wasFound = simState === "found";
      simulator.scrollIntoView({ behavior: scrollBehavior(), block: "center" });
      window.setTimeout(
        () => {
          simulator.focus({ preventScroll: true });
          if (!wasScanning) startSimulation(wasFound);
        },
        prefersReduced() ? 0 : 480
      );
    });
  });

  /* ----------------------------------------------------------------------
     Phone steps (tabs + gentle auto-play until the visitor interacts)
     ---------------------------------------------------------------------- */
  const stepsPanel = $(".steps-panel");
  const stepTabs = $$(".step-tab");
  const stepPanels = $$(".step-panel");
  const phone = $("#phone");
  const phoneScreens = $$(".app-screen");
  const stepOrder = stepTabs.map((tab) => tab.dataset.step);
  let stepIndex = 0;
  let stepsInView = false;
  let stepsAutoStopped = prefersReduced();
  let stepTimer = null;

  function clearStepTimer() {
    if (stepTimer) {
      window.clearTimeout(stepTimer);
      stepTimer = null;
    }
  }

  function syncStepProgress() {
    if (!stepsPanel) return;
    stepsPanel.classList.remove("is-autoplay");
    if (stepsAutoStopped || !stepsInView) return;
    // Force a reflow so the progress bar animation restarts for each step.
    void stepsPanel.offsetWidth;
    stepsPanel.classList.add("is-autoplay");
  }

  function scheduleNextStep() {
    clearStepTimer();
    if (stepsAutoStopped || !stepsInView) return;
    stepTimer = window.setTimeout(() => {
      if (stepsAutoStopped || !stepsInView) return;
      const next = (stepIndex + 1) % stepOrder.length;
      setStep(next, { source: "auto" });
    }, 6500);
  }

  function setStep(index, { source = "user", focusTab = false } = {}) {
    const safeIndex = ((index % stepOrder.length) + stepOrder.length) % stepOrder.length;
    stepIndex = safeIndex;
    const step = stepOrder[safeIndex];

    stepTabs.forEach((tab, i) => {
      const active = i === safeIndex;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", active ? "true" : "false");
      tab.tabIndex = active ? 0 : -1;
      if (active && focusTab) tab.focus({ preventScroll: true });
    });

    stepPanels.forEach((panel, i) => {
      const active = i === safeIndex;
      panel.hidden = !active;
      panel.classList.toggle("is-active", active);
    });

    if (phone) phone.dataset.screen = step;
    phoneScreens.forEach((screen) => {
      screen.classList.toggle("is-active", screen.dataset.screen === step);
    });

    if (source === "user") {
      stepsAutoStopped = true;
      clearStepTimer();
      if (stepsPanel) stepsPanel.classList.remove("is-autoplay");
    } else if (source === "auto") {
      syncStepProgress();
      scheduleNextStep();
    }
  }

  function stopStepsAutoplay() {
    if (!stepsPanel) return;
    if (stepsAutoStopped && !stepTimer) return;
    stepsAutoStopped = true;
    clearStepTimer();
    stepsPanel.classList.remove("is-autoplay");
  }

  stepTabs.forEach((tab, index) => {
    tab.addEventListener("click", () => {
      stopStepsAutoplay();
      setStep(index, { source: "user" });
    });

    tab.addEventListener("keydown", (event) => {
      const key = event.key;
      let next = null;
      if (key === "ArrowRight" || key === "ArrowDown") next = index + 1;
      else if (key === "ArrowLeft" || key === "ArrowUp") next = index - 1;
      else if (key === "Home") next = 0;
      else if (key === "End") next = stepOrder.length - 1;
      if (next === null) return;
      event.preventDefault();
      stopStepsAutoplay();
      setStep(next, { source: "user", focusTab: true });
    });
  });

  if (stepsPanel) {
    stepsPanel.addEventListener("pointerenter", stopStepsAutoplay);
    stepsPanel.addEventListener("focusin", stopStepsAutoplay);
  }

  if ("IntersectionObserver" in window && stepsPanel) {
    const stepsObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          stepsInView = entry.isIntersecting;
          if (stepsInView && !stepsAutoStopped) {
            setStep(stepIndex, { source: "auto" });
          } else if (!stepsInView) {
            clearStepTimer();
            stepsPanel.classList.remove("is-autoplay");
          }
        });
      },
      { threshold: 0.45 }
    );
    stepsObserver.observe(stepsPanel);
  }

  // Initial state (in case the browser restored a different tab state).
  if (stepTabs.length) {
    setStep(0, { source: "init" });
  }

  /* ----------------------------------------------------------------------
     Time rebate calculator
     ---------------------------------------------------------------------- */
  const rebateMinutes = $("#rebate-minutes");
  const rebateFrequency = $("#rebate-frequency");
  const minutesOut = $("#minutes-out");
  const frequencyOut = $("#frequency-out");
  const rebateMain = $("#rebate-main");
  const rebateMainUnit = $("#rebate-main-unit");
  const rebatePayoff = $("#rebate-payoff");
  const rebateEquation = $("#rebate-equation");
  const rebateEqDinners = $("#rebate-eq-dinners");
  const rebateEqMornings = $("#rebate-eq-mornings");
  const rebateEqDays = $("#rebate-eq-days");
  const rebateLive = $("#rebate-live");
  const presetChips = $$(".preset-chip");

  function round1(value) {
    return Math.round(value * 10) / 10;
  }

  function trimNumber(value) {
    return String(round1(value)).replace(/\.0$/, "");
  }

  function formatCount(value) {
    if (value >= 10) return String(Math.round(value));
    return trimNumber(value);
  }

  function formatHours(hours) {
    if (hours < 1) return Math.round(hours * 60) + " minutes";
    return trimNumber(hours) + " hours";
  }

  function setRangeFill(input) {
    const min = Number(input.min);
    const max = Number(input.max);
    const value = Number(input.value);
    const pct = max > min ? ((value - min) / (max - min)) * 100 : 0;
    input.style.setProperty("--pct", pct.toFixed(1) + "%");
  }

  function updateRebate(announce = false) {
    if (!rebateMinutes || !rebateFrequency) return;
    const minutes = Math.max(Number(rebateMinutes.min), Math.min(Number(rebateMinutes.max), Number(rebateMinutes.value)));
    const frequency = Math.max(Number(rebateFrequency.min), Math.min(Number(rebateFrequency.max), Number(rebateFrequency.value)));

    setRangeFill(rebateMinutes);
    setRangeFill(rebateFrequency);
    rebateMinutes.setAttribute("aria-valuetext", minutes + (minutes === 1 ? " minute" : " minutes") + " per search");
    rebateFrequency.setAttribute("aria-valuetext", frequency + (frequency === 1 ? " time" : " times") + " a week");

    if (minutesOut) minutesOut.textContent = minutes + " min";
    if (frequencyOut) frequencyOut.textContent = frequency + "×";

    const totalHours = (minutes * frequency * 52) / 60;
    const backHours = totalHours / 2;

    if (rebateMain && rebateMainUnit) {
      if (backHours < 1) {
        rebateMain.textContent = String(Math.round(backHours * 60));
        rebateMainUnit.textContent = "min";
      } else {
        rebateMain.textContent = trimNumber(backHours);
        rebateMainUnit.textContent = "hrs";
      }
    }

    const dinners = backHours;
    const mornings = backHours / 4;
    const wakingDays = backHours / 16;

    if (rebateEqDinners) rebateEqDinners.textContent = formatCount(dinners);
    if (rebateEqMornings) rebateEqMornings.textContent = formatCount(mornings);
    if (rebateEqDays) rebateEqDays.textContent = formatCount(wakingDays);

    if (rebateEquation) {
      const parkWord = frequency === 1 ? "park" : "parks";
      rebateEquation.textContent =
        minutes + " min × " + frequency + " " + parkWord + " a week × 52 weeks = " + formatHours(totalHours) + " spent searching a year.";
    }

    if (rebatePayoff) {
      if (backHours >= 12) {
        rebatePayoff.textContent =
          "That’s " + Math.round(dinners) + " dinners with the people you love — or " + trimNumber(mornings) + " Saturday mornings that belong to you again.";
      } else if (backHours >= 2) {
        rebatePayoff.textContent =
          "That’s " + Math.round(dinners) + " dinners with the people you love — or a slower Saturday morning, just for you.";
      } else if (backHours >= 1) {
        rebatePayoff.textContent = "That’s a full evening back — dinner, a walk home, and no laps around the block.";
      } else {
        rebatePayoff.textContent =
          "That’s " + Math.max(1, Math.round(backHours * 60)) + " more minutes with the people you love — every single year.";
      }
    }

    presetChips.forEach((chip) => {
      const active = Number(chip.dataset.min) === minutes && Number(chip.dataset.freq) === frequency;
      chip.classList.toggle("is-active", active);
      chip.setAttribute("aria-pressed", active ? "true" : "false");
    });

    if (announce && rebateLive) {
      const backText = backHours < 1 ? Math.round(backHours * 60) + " minutes" : trimNumber(backHours) + " hours";
      rebateLive.textContent =
        "With " + minutes + " minutes per search and " + frequency + " parks a week, you spend " + formatHours(totalHours) +
        " searching a year. Cutting that in half gives you back " + backText + " a year.";
    }
  }

  if (rebateMinutes && rebateFrequency) {
    [rebateMinutes, rebateFrequency].forEach((input) => {
      input.addEventListener("input", () => updateRebate(false));
      input.addEventListener("change", () => updateRebate(true));
    });

    presetChips.forEach((chip) => {
      chip.setAttribute("aria-pressed", "false");
      chip.addEventListener("click", () => {
        rebateMinutes.value = chip.dataset.min;
        rebateFrequency.value = chip.dataset.freq;
        updateRebate(true);
      });
    });

    updateRebate(false);
  }

  /* ----------------------------------------------------------------------
     The $3 Hold simulator
     ---------------------------------------------------------------------- */
  const holdSim = $("#hold-sim");
  const holdTime = $("#hold-time");
  const holdClock = $("#hold-clock");
  const holdPill = $("#hold-pill");
  const holdSummary = $("#hold-summary");
  const holdReceipt = $("#hold-receipt");
  const holdConfirm = $("#hold-confirm");
  const holdLive = $("#hold-live");
  const holdTitle = $("#hold-title");
  const holdChips = $$(".hold-chip");
  const HOLD_WINDOW = 10;
  const HOLD_FREE_LIMIT = 5;
  let holdDone = null; // null | "free" | "paid"

  function formatHoldTime(value) {
    const minutes = Math.floor(value);
    const seconds = Math.round((value - minutes) * 60);
    return minutes + ":" + String(seconds).padStart(2, "0");
  }

  function holdStateCopy(t, done) {
    if (done === "free") {
      return {
        phase: "done-free",
        title: "Handoff complete — free.",
        pill: "Free handoff complete",
        summary: "Maya confirmed at " + formatHoldTime(t) + " — inside the five-minute window. Nobody pays, and Jordan earns thanks and helper points.",
        receipt:
          '<span class="hold-receipt-tag">Handoff complete</span>' +
          '<div class="hold-receipt-row"><span>Maya pays</span><strong>$0</strong></div>' +
          '<p class="hold-receipt-note">Quick handoffs stay free. Jordan earns thanks and helper points.</p>',
        confirm: "Run it again",
        live: "Handoff complete. Maya arrived at " + formatHoldTime(t) + " and paid nothing. Jordan earns helper points."
      };
    }
    if (done === "paid") {
      return {
        phase: "done-paid",
        title: "Handoff complete — paid.",
        pill: "Paid handoff complete",
        summary: "Maya confirmed at " + formatHoldTime(t) + ". She pays $3; Jordan earns $2.40 for holding the spot and ParkPact keeps $0.60.",
        receipt:
          '<span class="hold-receipt-tag">Handoff complete · paid</span>' +
          '<div class="hold-receipt-row"><span>Maya pays</span><strong>$3.00</strong></div>' +
          '<div class="hold-split"><span>Jordan earns <b>$2.40</b></span><span>ParkPact keeps <b>$0.60</b></span></div>',
        confirm: "Run it again",
        live: "Handoff complete. Maya arrived at " + formatHoldTime(t) + " and paid $3.00: Jordan earns $2.40 and ParkPact keeps $0.60."
      };
    }
    if (t >= HOLD_WINDOW) {
      return {
        phase: "expired",
        title: "Nobody confirmed. The hold just ended.",
        pill: "Auto-released",
        summary: "At 10:00 the hold expires, no one is charged, and the spot returns to the map. Jordan is free to go.",
        receipt:
          '<span class="hold-receipt-tag">Auto-released</span>' +
          '<div class="hold-receipt-row"><span>Nobody pays</span><strong>$0</strong></div>' +
          '<p class="hold-receipt-note">The spot disappears from the map at 10:00. No cash changes hands.</p>',
        confirm: "Restart the hold",
        live: "At 10 minutes, nobody confirmed. The hold auto-released; nobody pays and the spot returns to the map."
      };
    }
    if (t >= HOLD_FREE_LIMIT) {
      return {
        phase: "paid",
        title: "The hold is now paid — and Jordan is earning.",
        pill: "Paid hold · $3",
        summary: "Five minutes have passed. Maya pays $3 when she confirms; Jordan earns $2.40 for waiting and ParkPact keeps $0.60.",
        receipt:
          '<span class="hold-receipt-tag">Paid hold · $3</span>' +
          '<div class="hold-receipt-row"><span>Maya pays</span><strong>$3.00</strong></div>' +
          '<div class="hold-split"><span>Jordan earns <b>$2.40</b></span><span>ParkPact keeps <b>$0.60</b></span></div>',
        confirm: "Confirm & pay $3",
        live: "At " + formatHoldTime(t) + ", the hold is paid. Maya pays $3.00: Jordan earns $2.40 and ParkPact keeps $0.60."
      };
    }
    return {
      phase: "free",
      title: "A spot is being held for Maya.",
      pill: "Free hold",
      summary: "Maya is on her way. If she confirms before 5:00, nobody pays — quick handoffs stay free.",
      receipt:
        '<span class="hold-receipt-tag">Free handoff</span>' +
        '<div class="hold-receipt-row"><span>Maya pays</span><strong>$0</strong></div>' +
        '<p class="hold-receipt-note">Jordan earns thanks and helper points for holding the spot.</p>',
      confirm: "Confirm arrival",
      live: "At " + formatHoldTime(t) + ", the hold is still free. If Maya confirms now, she pays nothing."
    };
  }

  function renderHold(announce = false) {
    if (!holdSim || !holdTime) return;
    const t = Math.max(0, Math.min(HOLD_WINDOW, Number(holdTime.value) || 0));
    const copy = holdStateCopy(t, holdDone);

    holdSim.dataset.phase = copy.phase;
    holdTime.style.setProperty("--pct", ((t / HOLD_WINDOW) * 100).toFixed(1) + "%");
    if (holdClock) holdClock.textContent = formatHoldTime(t);
    if (holdPill) holdPill.textContent = copy.pill;
    if (holdTitle) holdTitle.textContent = copy.title;
    if (holdSummary) holdSummary.textContent = copy.summary;
    if (holdReceipt) holdReceipt.innerHTML = copy.receipt;
    if (holdConfirm) holdConfirm.textContent = copy.confirm;

    holdChips.forEach((chip) => {
      const active = holdDone === null && Number(chip.dataset.time) === t;
      chip.classList.toggle("is-active", active);
      chip.setAttribute("aria-pressed", active ? "true" : "false");
    });

    holdTime.setAttribute(
      "aria-valuetext",
      formatHoldTime(t) + " into the hold — " + (copy.phase === "free" ? "free window" : copy.phase === "paid" ? "paid hold" : copy.phase === "expired" ? "auto-released" : "handoff confirmed")
    );

    if (announce && holdLive) holdLive.textContent = copy.live;
  }

  if (holdSim && holdTime) {
    holdTime.addEventListener("input", () => {
      holdDone = null;
      renderHold(false);
    });
    holdTime.addEventListener("change", () => {
      holdDone = null;
      renderHold(true);
    });

    holdChips.forEach((chip) => {
      chip.addEventListener("click", () => {
        holdTime.value = chip.dataset.time || "3";
        holdDone = null;
        renderHold(true);
      });
    });

    if (holdConfirm) {
      holdConfirm.addEventListener("click", () => {
        const t = Number(holdTime.value);
        if (holdDone || t >= HOLD_WINDOW) {
          holdTime.value = "3";
          holdDone = null;
          renderHold(true);
          return;
        }
        holdDone = t < HOLD_FREE_LIMIT ? "free" : "paid";
        renderHold(true);
      });
    }

    renderHold(false);
  }

  /* ----------------------------------------------------------------------\n     Ticker pause / play
     ---------------------------------------------------------------------- */
  const ticker = $("#ticker");
  const tickerToggle = $("#ticker-toggle");
  if (ticker && tickerToggle) {
    const tickerLabel = $(".ticker-toggle-label", tickerToggle);
    tickerToggle.addEventListener("click", () => {
      const paused = ticker.classList.toggle("is-paused");
      tickerToggle.setAttribute("aria-pressed", paused ? "true" : "false");
      tickerToggle.setAttribute("aria-label", paused ? "Play the scrolling text" : "Pause the scrolling text");
      if (tickerLabel) tickerLabel.textContent = paused ? "Play" : "Pause";
    });
  }

  /* ----------------------------------------------------------------------
     Stat count-up
     ---------------------------------------------------------------------- */
  const statNumbers = $$(".stat-num[data-count]");
  function animateStat(el) {
    const target = Number(el.dataset.count);
    if (!Number.isFinite(target)) return;
    if (prefersReduced()) {
      el.textContent = String(target);
      return;
    }
    const duration = 1300;
    const start = performance.now();
    function tick(now) {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = String(Math.round(target * eased));
      if (progress < 1) window.requestAnimationFrame(tick);
      else el.textContent = String(target);
    }
    el.textContent = "0";
    window.requestAnimationFrame(tick);
  }

  if (statNumbers.length && "IntersectionObserver" in window && !prefersReduced()) {
    statNumbers.forEach((el) => (el.textContent = "0"));
    const statObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateStat(entry.target);
            statObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );
    statNumbers.forEach((el) => statObserver.observe(el));
  }

  // If the visitor changes motion preferences mid-session, reveal everything
  // and make sure counters show their final values.
  if (typeof reducedMotion.addEventListener === "function") {
    reducedMotion.addEventListener("change", (event) => {
      if (event.matches) {
        revealItems.forEach((item) => item.classList.add("in-view"));
        statNumbers.forEach((el) => (el.textContent = el.dataset.count));
        stopStepsAutoplay();
      }
    });
  }

  /* ----------------------------------------------------------------------
     Earn with your space — host earnings calculator + founding host list
     ---------------------------------------------------------------------- */
  const earnPrice = $("#earn-price");
  const earnBookings = $("#earn-bookings");
  const earnPriceOut = $("#earn-price-out");
  const earnBookingsOut = $("#earn-bookings-out");
  const earnMonthly = $("#earn-monthly");
  const earnYearly = $("#earn-yearly");
  const earnKeep = $("#earn-keep");
  const earnFee = $("#earn-fee");
  const earnMath = $("#earn-math");
  const earnLive = $("#earn-live");
  const earnPresets = $$("[data-earn-preset]");
  const EARN_HOST_SHARE = 0.73;

  function earnMoney(value) {
    return "$" + Math.round(value).toLocaleString("en-US");
  }

  function earnSetFill(input) {
    if (!input) return;
    const min = Number(input.min);
    const max = Number(input.max);
    const value = Number(input.value);
    const pct = max > min ? ((value - min) / (max - min)) * 100 : 0;
    input.style.setProperty("--pct", pct.toFixed(1) + "%");
  }

  function updateEarn(announce = false) {
    if (!earnPrice || !earnBookings) return;
    const price = Math.max(Number(earnPrice.min), Math.min(Number(earnPrice.max), Number(earnPrice.value)));
    const bookings = Math.max(Number(earnBookings.min), Math.min(Number(earnBookings.max), Number(earnBookings.value)));
    earnSetFill(earnPrice);
    earnSetFill(earnBookings);
    if (earnPriceOut) earnPriceOut.textContent = "$" + price;
    if (earnBookingsOut) earnBookingsOut.textContent = String(bookings);
    const gross = price * bookings;
    const keep = gross * EARN_HOST_SHARE;
    const fee = gross - keep;
    if (earnMonthly) earnMonthly.textContent = earnMoney(keep);
    if (earnYearly) earnYearly.textContent = earnMoney(keep * 12);
    if (earnKeep) earnKeep.textContent = earnMoney(keep);
    if (earnFee) earnFee.textContent = earnMoney(fee);
    if (earnMath) {
      earnMath.innerHTML =
        "$" + price + " × " + bookings + " bookings = <strong>" + earnMoney(gross) + "</strong> a month. You keep <strong>73%</strong> — about <strong>" + earnMoney(keep) + "</strong>.";
    }
    earnPrice.setAttribute("aria-valuetext", price + " dollars per booking");
    earnBookings.setAttribute("aria-valuetext", bookings + " bookings per month");
    earnPresets.forEach((chip) => {
      const active = Number(chip.dataset.price) === price && Number(chip.dataset.bookings) === bookings;
      chip.classList.toggle("is-active", active);
      chip.setAttribute("aria-pressed", active ? "true" : "false");
    });
    if (announce && earnLive) {
      earnLive.textContent =
        "At $" + price + " per booking and " + bookings + " bookings a month, you keep about " + earnMoney(keep) +
        " a month, or " + earnMoney(keep * 12) + " a year.";
    }
  }

  if (earnPrice && earnBookings) {
    [earnPrice, earnBookings].forEach((input) => {
      input.addEventListener("input", () => updateEarn(false));
      input.addEventListener("change", () => updateEarn(true));
    });
    earnPresets.forEach((chip) => {
      chip.addEventListener("click", () => {
        earnPrice.value = chip.dataset.price;
        earnBookings.value = chip.dataset.bookings;
        updateEarn(true);
      });
    });
    updateEarn(false);
  }

  const hostForm = $("#host-form");
  if (hostForm) {
    hostForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!hostForm.reportValidity()) return;
      const name = ($("#host-name") || {}).value || "";
      const contact = ($("#host-contact") || {}).value || "";
      const space = ($("#host-space") || {}).value || "";
      const area = ($("#host-area") || {}).value || "";
      const success = $("#host-form-success");
      const successName = $("#host-success-name");
      const successSpace = $("#host-success-space");
      const successArea = $("#host-success-area");
      if (successName) successName.textContent = name.trim() || "neighbor";
      if (successSpace) successSpace.textContent = space.toLowerCase() || "space";
      if (successArea) successArea.textContent = area.trim() || "your street";
      if (success) success.hidden = false;
      try {
        window.localStorage.setItem("parkpact-host-interest", JSON.stringify({ name: name.trim(), contact: contact.trim(), space, area: area.trim() }));
      } catch (error) {
        /* private mode or storage unavailable — the confirmation still shows */
      }
    });
  }

})();
