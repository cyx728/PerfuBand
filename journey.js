"use strict";
(() => {
  const steps = 48;
  const stage = document.querySelector(".stage");
  const launch = stage.querySelector(".launch");
  const heroImage = launch.querySelector(".sweep img");
  const studio = stage.querySelector(".studio");
  const canvas = studio.querySelector("canvas");
  const ctx = canvas.getContext("2d");
  const dots = Array.from(stage.querySelectorAll(".chapter-nav button"));
  const captions = Array.from(stage.querySelectorAll(".captions section"));
  const stops = Array.from(document.querySelectorAll(".stops > div"));
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const saver = navigator.connection?.saveData;
  const portrait = matchMedia("(max-width:720px) and (orientation:portrait)");
  const tallImage = matchMedia("(max-width:620px) and (orientation:portrait)");
  const smooth = (x) => x * x * (3 - 2 * x);
  const clamp = (x, min = 0, max = 1) => Math.min(max, Math.max(min, x));
  const limited = () => reduce.matches || saver;
  let height, fromWidth, fromY, toWidth, offset;
  let target = 0,
    shown = 0,
    wanted = 0,
    painted = -1,
    active = 0,
    raf = 0;
  const decoded = new Map(),
    loading = new Set(),
    failed = new Set();
  let queue = [],
    direction = 1;
  const capacity = navigator.deviceMemory <= 4 || portrait.matches ? 12 : 18;
  // Data saver uses stills. Slow networks skip intermediate views but always
  // request the exact end frame of each shot.
  const slow = /(^|-)2g|3g/.test(navigator.connection?.effectiveType || "");
  const framePath = (index) =>
    "assets/tour/" +
    (tallImage.matches && index < steps ? "rise-" : "frame-") +
    String(index + 1).padStart(3, "0") +
    ".webp";

  function paintNearest() {
    let best = -1,
      distance = Infinity;
    for (const i of decoded.keys()) {
      const delta = Math.abs(i - wanted);
      if (delta < distance) {
        best = i;
        distance = delta;
      }
    }
    if (best < 0 || best === painted) return;
    if (painted >= 0 && distance >= Math.abs(painted - wanted)) return;
    const tall = decoded.get(best).naturalWidth === 1000 && decoded.get(best).naturalHeight === 960;
    if ((canvas.width === 1000) !== tall) {
      canvas.width = tall ? 1000 : 1600;
      canvas.height = 960;
    }
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(decoded.get(best), 0, 0, canvas.width, canvas.height);
    painted = best;
  }

  function pump() {
    while (loading.size < (limited() ? 1 : 4) && queue.length) {
      const index = queue.shift();
      if (decoded.has(index) || loading.has(index) || failed.has(index)) continue;
      loading.add(index);
      const img = new Image();
      img.decoding = "async";
      img.fetchPriority = index === wanted ? "auto" : "low";
      const path = framePath(index);
      img.src = path;
      img
        .decode()
        .then(() => {
          if (path !== framePath(index)) {
            if (wanted === index) queue.unshift(index);
            return;
          }
          decoded.set(index, img);
          if (decoded.size > capacity) {
            let farthest = index;
            for (const k of decoded.keys()) {
              if (Math.abs(k - wanted) > Math.abs(farthest - wanted)) farthest = k;
            }
            decoded.delete(farthest);
          }
          if (Math.abs(index - wanted) < Math.abs(painted - wanted) || painted < 0) requestDraw();
        })
        .catch(() => failed.add(index))
        .finally(() => {
          loading.delete(index);
          pump();
        });
    }
  }
  // Rebuild the short queue on direction changes. Do not decode the whole tour.
  function prime(i) {
    queue = [i];
    if (!limited()) {
      const stride = slow ? 2 : 1;
      for (let d = 1; d <= 8; d++) {
        queue.push(i + direction * d * stride);
        if (d <= 3) queue.push(i - direction * d * stride);
      }
    }
    queue = queue.filter((n) => n >= 0 && n <= steps * 3);
    pump();
  }
  const live = stage.querySelector(".realtime");
  let render = null,
    pending = false,
    disabled = false,
    tiltX = 0,
    tiltY = 0;
  function fallback() {
    render = null;
    pending = false;
    disabled = true;
    live.style.opacity = "0";
    painted = -1;
    if (!limited() || wanted) prime(wanted);
    requestDraw();
  }
  async function prepare() {
    if (render || pending || disabled || limited() || slow || !window.createPerfuBand) return;
    pending = true;
    try {
      render = await window.createPerfuBand(live);
      pending = false;
      if (!render) {
        fallback();
        return;
      }
      queue = [];
      decoded.clear();
      painted = -1;
      requestDraw();
    } catch (error) {
      console.warn("Using prerendered views", error);
      fallback();
    }
  }
  live.addEventListener("webglcontextlost", fallback);
  stage.addEventListener(
    "pointermove",
    (event) => {
      if (event.pointerType !== "mouse" || !render || limited() || target > 0 || event.buttons) return;
      tiltX = (event.clientX / innerWidth - 0.5) * 0.115;
      tiltY = (0.5 - event.clientY / innerHeight) * 0.08;
      requestDraw();
    },
    { passive: true },
  );
  stage.addEventListener("pointerleave", () => {
    if (tiltX || tiltY) {
      tiltX = tiltY = 0;
      requestDraw();
    }
  });
  function draw() {
    raf = 0;
    shown = limited() ? Math.round(target) : target;
    const useGPU = render && !limited();
    const step = slow ? 2 : 1;
    const index = Math.round((shown * steps) / step) * step;
    if (index !== wanted) {
      direction = index > wanted ? 1 : -1;
      wanted = index;
      if (!useGPU) prime(index);
    }
    if (useGPU) {
      const tilt = 1 - smooth(clamp(shown * 1.9));
      try {
        render(shown, tallImage.matches, Math.max(fromWidth, toWidth), tilt * tiltX, tilt * tiltY);
      } catch (error) {
        fallback();
        return;
      }
    } else {
      if (wanted && !decoded.size && !loading.size && !failed.has(wanted)) prime(wanted);
      paintNearest();
    }
    const chapter = Math.round(shown);
    if (chapter !== active) {
      active = chapter;
      dots.forEach((button, i) => {
        if (i === chapter) button.setAttribute("aria-current", "step");
        else button.removeAttribute("aria-current");
      });
      launch.inert = chapter !== 0;
    }
    const available = useGPU || (painted >= 0 && shown > 0);
    const reveal = available ? smooth(clamp(shown * 4)) : 0;
    const zoom = clamp(shown);
    const width = fromWidth + (toWidth - fromWidth) * zoom;
    const y = fromY + (height * 0.485 - fromY) * zoom;
    const pan = portrait.matches ? (width - innerWidth) * 0.43 * clamp(shown - 1) : 0;
    const current = useGPU ? live : canvas;
    current.style.transform =
      "translate(-50%,-50%) translate(" +
      pan +
      "px," +
      (y - height / 2) +
      "px) scale(" +
      width / toWidth +
      ")";
    current.style.setProperty("--fade", 9 * smooth(zoom) + "%");
    studio.style.setProperty("--bloom", reveal);
    studio.style.opacity = available ? 1 : 0;
    live.style.opacity = useGPU ? 1 : 0;
    canvas.style.opacity = useGPU ? 0 : 1;
    heroImage.style.visibility = available ? "hidden" : "";
    launch.style.opacity = 1 - reveal;
    captions.forEach((el, i) => {
      const diff = i + 1 - shown;
      el.style.opacity = available ? smooth(clamp(1 - Math.abs(diff) * 2.23)) : 0;
      el.style.transform = "translateY(" + clamp(diff, -1, 1) * 28 + "px)";
    });
  }
  function requestDraw() {
    if (!raf) raf = requestAnimationFrame(draw);
  }
  function update(y = scrollY, immediate = false) {
    const raw = clamp((y - offset) / height, 0, 3);
    const next = Math.abs(raw - Math.round(raw)) * height < 1 ? Math.round(raw) : raw;
    if (next !== target) {
      target = next;
      if (immediate) {
        cancelAnimationFrame(raf);
        draw();
      } else requestDraw();
    }
  }
  function measure() {
    const first = stops[0].getBoundingClientRect();
    const hero = stage.querySelector(".sweep").getBoundingClientRect();
    const box = stage.getBoundingClientRect();
    height = first.height;
    offset = first.top + scrollY - document.querySelector("header").getBoundingClientRect().height;
    fromWidth = hero.width;
    fromY = hero.top + hero.height / 2 - box.top;
    toWidth = canvas.offsetWidth;
    update();
    requestDraw();
  }
  const resize = new ResizeObserver(measure);
  [stage, stage.querySelector(".sweep"), stage.querySelector(".pitch")].forEach((el) => resize.observe(el));
  stage.addEventListener("chapterposition", (e) => update(e.detail, true));
  addEventListener(
    "scroll",
    () => {
      if (!document.documentElement.classList.contains("gliding")) update();
    },
    { passive: true },
  );
  addEventListener("pageshow", measure);
  reduce.addEventListener("change", () => {
    queue = [];
    if (limited()) {
      painted = -1;
      decoded.clear();
    } else prepare();
    requestDraw();
  });
  tallImage.addEventListener("change", () => {
    failed.clear();
    if (!render && wanted < steps) {
      decoded.clear();
      painted = -1;
      if (!limited() || wanted) prime(wanted);
    }
    measure();
  });
  measure();
  if (!limited() && !slow) prepare();
  else if (slow && !limited()) prime(0);
})();
