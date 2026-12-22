"use strict";
(() => {
  const steps = 48;
  const stage = document.querySelector(".stage");
  const launch = stage.querySelector(".launch");
  const sweep = launch.querySelector(".sweep");
  const heroImage = sweep.querySelector("img");
  const wordmark = launch.querySelector("h1");
  const pitch = launch.querySelector(".pitch");
  const studio = stage.querySelector(".studio");
  const brace = studio.querySelector(".brace-fit");
  const strip = brace.querySelector(".curve");
  strip.addEventListener("load", requestDraw);
  const canvas = studio.querySelector("canvas");
  const ctx = canvas.getContext("2d");
  const captions = Array.from(stage.querySelectorAll(".captions section"), (section) => ({
    heading: section.querySelector("h2"),
    copy: section.querySelector("p"),
  }));
  const firstStop = document.querySelector(".stops > div");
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
    raf = 0;
  const decoded = new Map(),
    loading = new Set(),
    failed = new Set();
  let queue = [],
    direction = 1;
  const capacity = navigator.deviceMemory <= 4 || portrait.matches ? 12 : 18;
  // Data saver uses stills. Slow networks skip intermediate views but always
  // request the exact end frame of each shot.
  const network = navigator.connection?.effectiveType || "";
  const slow = /2g|3g/.test(network);
  const framePath = (index) =>
    "assets/tour/" +
    (tallImage.matches && index < steps ? "rise-" : "frame-") +
    String(index + 1).padStart(3, "0") +
    (index < steps ? ".webp?v=laminate1" : ".webp?v=gloss3");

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
    if (!limited() && !pending) {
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
    tiltY = 0,
    aimX = 0,
    aimY = 0,
    lastTilt = 0;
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
    // On 3G the single mesh costs less than a complete tour of fallback images.
    if (render || pending || disabled || limited() || network.endsWith("2g") || !window.createPerfuBand) return;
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
      aimX = (event.clientX / innerWidth - 0.5) * 0.115;
      aimY = (0.5 - event.clientY / innerHeight) * 0.08;
      requestDraw();
    },
    { passive: true },
  );
  function center() {
    if (aimX || aimY) {
      aimX = aimY = 0;
      requestDraw();
    }
  }
  stage.addEventListener("pointerleave", center);
  addEventListener("blur", center);

  // Only the pointer is damped. Scrolling and reversing use the exact camera pose.
  function trackPointer() {
    if (shown >= 0.55 || limited()) {
      tiltX = tiltY = aimX = aimY = lastTilt = 0;
      return;
    }
    if (shown > 0 || (tiltX === aimX && tiltY === aimY)) return;
    const now = performance.now();
    const dt = lastTilt ? Math.min(now - lastTilt, 48) : 16;
    const blend = 1 - Math.exp(-dt / 52);
    tiltX += (aimX - tiltX) * blend;
    tiltY += (aimY - tiltY) * blend;
    if (Math.max(Math.abs(aimX - tiltX), Math.abs(aimY - tiltY)) < 0.00025) {
      tiltX = aimX;
      tiltY = aimY;
      lastTilt = 0;
    } else {
      lastTilt = now;
      requestDraw();
    }
  }

  // Crossfade only at the shared first pose. Never trail the moving model.
  let handoff = [];
  function present(available, useGPU, seated) {
    const firstPose = useGPU && shown === 0;
    if (!firstPose && handoff.length) {
      handoff.forEach((animation) => animation.cancel());
      handoff = [];
    }
    if (firstPose && live.style.opacity !== "1" && heroImage.animate) {
      const timing = { duration: 260, easing: "cubic-bezier(.22, .65, .35, 1)" };
      handoff = [
        heroImage.animate({ opacity: [1, 0] }, timing),
        studio.animate({ opacity: [0, 1] }, timing),
      ];
    }
    studio.style.opacity = available ? 1 : 0;
    live.style.opacity = useGPU ? 1 - seated : 0;
    canvas.style.opacity = useGPU ? 0 : 1 - seated;
    brace.style.opacity = seated;
    if (brace.inert !== (seated < 1)) brace.inert = seated < 1;
    heroImage.style.opacity = available ? 0 : 1;
  }

  function placeText(el, diff, range, travel) {
    const fade = smooth(clamp(Math.abs(diff) / range));
    el.style.opacity = 1 - fade;
    el.style.transform = fade && fade < 1 ? "translateY(" + Math.sign(diff) * travel * fade + "px)" : "";
  }

  function draw() {
    raf = 0;
    shown = limited() ? Math.round(target) : target;
    const useGPU = render && !limited();
    const proximity = clamp(1 - Math.abs(shown - 1));
    // The real-time strip reaches the rendered pose before the brace appears.
    // With only the flat fallback frames, allow more time for the dissolve.
    const fit = smooth(clamp(proximity / .78));
    const fade = useGPU ? (proximity - .78) / .2 : (proximity - .48) / .46;
    const seated = strip.complete && strip.naturalWidth ? smooth(clamp(fade)) : 0;
    trackPointer();
    const step = slow ? 2 : 1;
    const index = Math.round((shown * steps) / step) * step;
    if (index !== wanted) {
      direction = index > wanted ? 1 : -1;
      wanted = index;
      if (!useGPU && seated < 1) prime(index);
    }
    if (useGPU && seated < 1) {
      const tilt = 1 - smooth(clamp(shown * 1.9));
      try {
        render(shown, tallImage.matches, Math.max(fromWidth, toWidth), tilt * tiltX, tilt * tiltY, fit);
      } catch (error) {
        fallback();
        return;
      }
    } else if (seated < 1) {
      if (wanted && !decoded.size && !loading.size && !failed.has(wanted)) prime(wanted);
      paintNearest();
    }
    const available = useGPU || seated === 1 || (painted >= 0 && shown > 0);
    const reveal = available ? smooth(clamp(shown / 0.4)) : 0;
    const zoom = clamp(shown);
    const layers = portrait.matches ? smooth(clamp(shown - 2)) : 0;
    const fitWidth = Math.min(innerWidth * 1.02, height * (height < 410 ? .84 : 1.04));
    brace.style.setProperty("--fit-width", fitWidth + "px");
    const originalWidth = (fromWidth + (toWidth - fromWidth) * zoom) * (1 - .09 * layers);
    const width = originalWidth + (fitWidth - originalWidth) * fit;
    const y = fromY + (height * 0.485 - fromY) * Math.max(zoom, fit);
    // The R4 reader sits on the left. Leave room on its right for the detached plug.
    const pan = portrait.matches
      ? Math.max(0, width - innerWidth) * (0.22 - 0.47 * layers) * clamp(shown - 1) * (1 - fit)
      : 0;
    const current = useGPU ? live : canvas;
    current.style.transform =
      "translate(-50%,-50%) translate(" +
      pan +
      "px," +
      (y - height / 2) +
      "px) scale(" +
      width / toWidth +
      ")";
    current.style.setProperty("--fade", 9 * smooth(zoom) * (1 - fit) + "%");
    studio.style.setProperty("--bloom", reveal);
    present(available, useGPU, seated);
    sweep.style.opacity = 1 - reveal;
    placeText(wordmark, available ? -shown : 0, 0.44, 20);
    placeText(pitch, available ? -shown : 0, 0.32, 12);
    captions.forEach(({ heading, copy }, i) => {
      const diff = i + 1 - shown;
      placeText(heading, available ? diff : 1, 0.5, 18);
      placeText(copy, available ? diff : 1, 0.4, 12);
    });
  }
  function requestDraw() {
    if (!raf) raf = requestAnimationFrame(draw);
  }
  function update(y = scrollY, immediate = false) {
    // Keep all four camera poses continuous. The independent viewer then
    // scrolls over the final exploded view without advancing the camera.
    const lastPose = captions.length;
    const raw = clamp((y - offset) / height, 0, lastPose + 1);
    const page = Math.abs(raw - Math.round(raw)) * height < 1 ? Math.round(raw) : raw;
    stage.style.opacity = 1 - smooth(clamp((page - lastPose) / 0.75));
    stage.inert = page >= lastPose + 0.5;
    launch.inert = page >= 0.5;
    const next = Math.min(page, lastPose);
    if (next !== target) {
      target = next;
      if (immediate) {
        cancelAnimationFrame(raf);
        draw();
      } else requestDraw();
    }
  }
  function measure() {
    const first = firstStop.getBoundingClientRect();
    const hero = sweep.getBoundingClientRect();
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
  [stage, sweep, pitch].forEach((el) => resize.observe(el));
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
  prepare();
  if (!pending && !limited()) prime(0);
})();
