"use strict";
// Only complete chapters are destinations. A gesture chooses a page, never
// an offset. The native document remains scrollable for links and accessibility.
(() => {
  const root = document.documentElement;
  const header = document.querySelector("header");
  const pages = [...document.querySelectorAll(".stops>div,.highlights,.question,.finale")];
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const modal = document.querySelector("dialog");
  const clamp = (i) => Math.max(0, Math.min(pages.length - 1, i));
  const viewer = document.querySelector(".model-view iframe");
  const panel = viewer.parentElement;
  const blocked = () =>
    modal.open ||
    document.querySelector("nav.open") ||
    document.fullscreenElement ||
    panel.classList.contains("expanded");
  let stops = [],
    selected = 0,
    from = 0,
    tween = 0,
    settleTimer,
    measureFrame;
  function measure() {
    const top = header.getBoundingClientRect().bottom;
    stops = pages.map((el) => Math.round(scrollY + el.getBoundingClientRect().top - top));
  }
  function closest() {
    return stops.reduce((a, y, i) => (Math.abs(y - scrollY) < Math.abs(stops[a] - scrollY) ? i : a), 0);
  }
  const stage = document.querySelector(".stage");
  function position(y) {
    window.scrollTo({ top: y, behavior: "instant" });
    // Render at this frame's exact fraction, without waiting a second RAF
    // or quantizing the camera to whole document pixels.
    stage.dispatchEvent(new CustomEvent("chapterposition", { detail: y }));
  }
  function land(i) {
    cancelAnimationFrame(tween);
    tween = 0;
    clearTimeout(settleTimer);
    selected = from = clamp(i);
    position(stops[selected]);
    root.classList.remove("gliding");
  }
  function seek(i, instant = false) {
    i = clamp(i);
    if (tween && selected === i && !instant) return;
    clearTimeout(settleTimer);
    cancelAnimationFrame(tween);
    const start = scrollY,
      dist = stops[i] - start;
    const origin = closest();
    from = tween ? selected : origin;
    selected = i;
    if (Math.abs(dist) <= 1 || motion.matches || instant) {
      land(i);
      return;
    }
    root.classList.add("gliding");
    const product = pages[origin].matches(".stops > div") && pages[i].matches(".stops > div");
    const distance = Math.abs(dist) / Math.max(1, stops[1]);
    const duration = Math.max(170, Math.min(940, (product ? 650 : 465) * Math.pow(distance, 0.46)));
    const began = performance.now();
    const tick = (now) => {
      const t = Math.min(1, Math.max(0, (now - began) / duration));
      if (t === 1) {
        land(i);
        return;
      }
      // Immediate pickup and a short, decisive arrival. No following spring.
      const k = t * (0.72 + t * (1.56 - 1.28 * t));
      position(start + dist * k);
      tween = requestAnimationFrame(tick);
    };
    tween = requestAnimationFrame(tick);
  }
  function step(direction) {
    if (tween) {
      if (direction === Math.sign(from - selected)) seek(from);
      return;
    }
    const nearest = closest();
    seek(nearest + direction);
  }
  // On short screens or at high browser zoom, overflowing text scrolls inside
  // its own page. This never adds extra resting positions to the main document.
  function innerScroll(el, dir) {
    const panel = el.closest(".highlights,.question,.finale");
    if (!panel || panel.scrollHeight <= panel.clientHeight + 2) return false;
    return dir < 0 ? panel.scrollTop > 1 : panel.scrollTop + panel.clientHeight < panel.scrollHeight - 1;
  }
  let lastWheel = -Infinity,
    sign = 0,
    total = 0,
    committed = false;
  // The iframe has its own window. Use the same gesture thresholds and
  // wheel momentum lock on both sides of the chapter boundary.
  const gestures = [];
  function onGesture(type, handler, options) {
    gestures.push([type, handler, options]);
    window.addEventListener(type, handler, options);
  }
  onGesture(
    "wheel",
    (e) => {
      if (
        !e.cancelable ||
        e.ctrlKey ||
        e.metaKey ||
        e.altKey ||
        e.shiftKey ||
        blocked() ||
        Math.abs(e.deltaY) <= Math.abs(e.deltaX)
      )
        return;
      const dir = Math.sign(e.deltaY),
        now = performance.now();
      if (innerScroll(e.target, dir)) return;
      e.preventDefault();
      const gap = now - lastWheel;
      const notch = e.deltaMode !== 0 || (Number.isInteger(e.deltaY) && Math.abs(e.deltaY) >= 48);
      if (gap > 145 || dir !== sign || (notch && gap > 80 && !tween)) {
        total = 0;
        committed = false;
      }
      lastWheel = now;
      sign = dir;
      if (committed) return;
      total += Math.abs(e.deltaY) * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? innerHeight : 1);
      if (total < 13) return;
      committed = true;
      step(dir);
    },
    { passive: false },
  );

  let finger = null;
  onGesture(
    "touchstart",
    (e) => {
      finger = null;
      if (
        blocked() ||
        e.touches.length !== 1 ||
        e.target.closest("input,select,textarea,.orbit,nav,dialog")
      )
        return;
      const p = e.touches[0];
      finger = { x: p.clientX, y: p.clientY, done: false };
    },
    { passive: true },
  );
  onGesture(
    "touchmove",
    (e) => {
      if (!finger || !e.cancelable || blocked()) return;
      if (e.touches.length !== 1) {
        finger = null;
        return;
      }
      if (finger.done) {
        e.preventDefault();
        return;
      }
      const dx = finger.x - e.touches[0].clientX,
        dy = finger.y - e.touches[0].clientY;
      if (Math.abs(dx) > Math.abs(dy) || innerScroll(e.target, Math.sign(dy))) {
        finger = null;
        return;
      }
      e.preventDefault();
      if (Math.abs(dy) < Math.min(34, innerHeight * 0.048)) return;
      finger.done = true;
      step(Math.sign(dy));
    },
    { passive: false },
  );
  for (const name of ["touchend", "touchcancel"])
    onGesture(
      name,
      () => {
        finger = null;
      },
      { passive: true },
    );
  onGesture("keydown", (e) => {
    if (
      e.defaultPrevented ||
      blocked() ||
      e.ctrlKey ||
      e.altKey ||
      e.metaKey ||
      e.target.closest("input,textarea,select,[contenteditable],[role=slider]")
    )
      return;
    if (e.key === " " && e.target.closest("button,a,summary")) return;
    if (e.key === "Home" || e.key === "End") {
      e.preventDefault();
      seek(e.key === "Home" ? 0 : pages.length - 1);
      return;
    }
    const dir = { ArrowDown: 1, ArrowUp: -1, PageDown: 1, PageUp: -1, " ": e.shiftKey ? -1 : 1 }[e.key];
    if (!dir) return;
    if (innerScroll(pages[closest()], dir)) {
      e.preventDefault();
      pages[closest()].scrollBy({
        top: dir * innerHeight * 0.62,
        behavior: motion.matches ? "instant" : "smooth",
      });
      return;
    }
    e.preventDefault();
    if (!e.repeat || !tween) step(dir);
  });
  function syncViewer() {
    const light = root.dataset.theme === "light";
    const origin = location.protocol === "file:" ? "*" : location.origin;
    viewer.contentWindow.postMessage({ kind: "pf-view", active: true, light, lang: root.lang }, origin);
  }
  function attachViewer() {
    if (viewer.contentDocument) {
      for (const args of gestures) viewer.contentWindow.addEventListener(...args);
    }
    syncViewer();
  }
  viewer.addEventListener("load", attachViewer);
  attachViewer();
  new MutationObserver(syncViewer).observe(root, { attributeFilter: ["data-theme", "lang"] });
  addEventListener("message", (event) => {
    if (event.source !== viewer.contentWindow) return;
    // The model may finish decoding after the iframe's load event.
    if (event.data?.kind === "pf-ready") syncViewer();
    // Mobile browsers without the Fullscreen API can still expand in-page.
    if (event.data?.kind === "pf-expand") panel.classList.toggle("expanded");
  });
  document
    .querySelectorAll(".chapter-nav button")
    .forEach((b, i) => b.addEventListener("click", () => seek(i)));
  document.querySelector(".down").addEventListener("click", () => step(1));
  document.querySelector(".signoff a[href='#top']")?.addEventListener("click", (e) => {
    e.preventDefault();
    seek(0);
  });
  function snap() {
    if (tween || blocked()) return;
    const best = closest();
    if (Math.abs(scrollY - stops[best]) > 0.75) seek(best);
    else selected = from = best;
  }
  function reflow() {
    cancelAnimationFrame(measureFrame);
    measureFrame = requestAnimationFrame(() => {
      measure();
      land(selected);
    });
  }
  measure();
  selected = from = closest();
  addEventListener(
    "scroll",
    () => {
      if (tween) return;
      clearTimeout(settleTimer);
      settleTimer = setTimeout(snap, 95);
    },
    { passive: true },
  );
  addEventListener("scrollend", snap);
  addEventListener("resize", reflow);
  addEventListener("pageshow", () => {
    measure();
    snap();
  });
  addEventListener("pagehide", () => land(selected));
  modal.addEventListener("focusin", () => {
    if (tween) land(selected);
  });
  modal.addEventListener("close", snap);
  motion.addEventListener("change", () => land(selected));
})();
