"use strict";
(() => {
  const grid = document.querySelector("#collection");
  const all = [...grid.querySelectorAll("a")];
  const filters = [...document.querySelectorAll(".gallery-filters button")];
  let cards = all;

  // Intrinsic dimensions let us place lazy images without waiting for a download.
  function arrange() {
    const style = getComputedStyle(grid);
    const columns = Number(style.getPropertyValue("--columns"));
    const gap = parseFloat(style.columnGap);
    const width = (grid.clientWidth + gap) / columns - gap;
    const ends = Array(columns).fill(0);
    for (const card of cards) {
      const c = ends.indexOf(Math.min(...ends));
      const img = card.firstElementChild;
      const ratio = Number(img.getAttribute("height")) / Number(img.getAttribute("width"));
      const height = width * (card.classList.contains("render-backdrop") ? Math.max(0.56, ratio) : ratio);
      Object.assign(card.style, {
        left: c * (width + gap) + "px",
        top: ends[c] + "px",
        width: width + "px",
        height: height + "px",
      });
      ends[c] += height + gap;
    }
    grid.style.height = Math.max(...ends) - gap + "px";
    grid.classList.add("arranged");
  }
  function selectFilter(kind) {
    grid.dataset.filter = kind;
    for (const button of filters) button.setAttribute("aria-pressed", button.value === kind);
    cards = all.filter((card) => {
      card.hidden = !!kind && kind !== card.dataset.kind;
      return !card.hidden;
    });
    arrange();
  }
  selectFilter(filters.find(button => button.value === location.hash.slice(1))?.value || "");
  new ResizeObserver(arrange).observe(grid);
  for (const filter of filters) {
    filter.onclick = () => {
      selectFilter(filter.value);
      const url = new URL(location.href);
      url.hash = filter.value;
      history.replaceState(history.state, "", url);
    };
  }

  const loupe = document.querySelector("#loupe");
  const stage = loupe.querySelector(".photo-stage");
  const scrub = loupe.querySelector("#scrub");
  const series = { orbit: [1, 36], rise: [1, 48], spin: [1, 36], tour: [1, 96], layers: [97, 145] };
  let current, start, orbitSheet;

  // Keep one tile per shot. Only request individual frames when the slider moves.
  function scrubFrame() {
    const seq = cards[current].dataset.series;
    const n = scrub.valueAsNumber;
    if (seq === "orbit") {
      if (!orbitSheet) {
        orbitSheet = new Image();
        orbitSheet.onload = () => {
          if (loupe.open && cards[current].dataset.series === "orbit") scrubFrame();
        };
        orbitSheet.src = "assets/assembly-orbit.webp?v=laminate1";
      }
      if (!orbitSheet.naturalWidth) return;
      let canvas = stage.querySelector("canvas");
      if (!canvas) {
        canvas = document.createElement("canvas");
        canvas.className = "render-backdrop";
        canvas.width = orbitSheet.naturalWidth / 6;
        canvas.height = orbitSheet.naturalHeight / 6;
        stage.replaceChildren(canvas);
      }
      const { width, height } = canvas;
      const ctx = canvas.getContext("2d");
      ctx.clearRect(0, 0, width, height);
      ctx.drawImage(
        orbitSheet,
        ((n - 1) % 6) * width,
        Math.floor((n - 1) / 6) * height,
        width,
        height,
        0,
        0,
        width,
        height,
      );
      return;
    }
    const prefix = seq === "spin" ? "spin/reader-" : seq === "rise" ? "tour/rise-" : "tour/frame-";
    const version = seq === "rise" || (seq === "tour" && n <= 48) ? "laminate1" : "gloss3";
    stage.firstElementChild.src =
      "assets/" + prefix + String(n).padStart(seq === "spin" ? 2 : 3, "0") + ".webp?v=" + version;
  }
  scrub.oninput = scrubFrame;
  function show(index) {
    current = (index + cards.length) % cards.length;
    const card = cards[current];
    const img = new Image();
    img.alt = "";
    img.draggable = false;
    if (card.classList.contains("render-backdrop")) img.className = "render-backdrop";
    img.src = card.href;
    stage.replaceChildren(img);
    loupe.querySelector("#caption").textContent = card.firstElementChild.alt;
    loupe.querySelector("#number").textContent = current + 1 + " / " + cards.length;
    const seq = card.dataset.series;
    scrub.hidden = !seq;
    if (seq) {
      [scrub.min, scrub.max] = series[seq];
      scrub.value = seq === "tour" ? 49 : seq === "layers" ? 120 : 1;
    }
  }
  grid.addEventListener("click", (e) => {
    const card = e.target.closest("a");
    if (!card || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    show(cards.indexOf(card));
    loupe.showModal();
  });
  loupe.querySelector(".dismiss").onclick = () => loupe.close();
  loupe.querySelector(".prev").onclick = () => show(current - 1);
  loupe.querySelector(".next").onclick = () => show(current + 1);
  loupe.onkeydown = (e) => {
    if (e.target === scrub) return;
    if (e.key === "ArrowLeft") show(current - 1);
    if (e.key === "ArrowRight") show(current + 1);
  };
  stage.onpointerdown = (e) => {
    start = e.isPrimary && e.button === 0 ? e : null;
  };
  stage.onpointercancel = () => {
    start = null;
  };
  stage.onpointerup = (e) => {
    if (!start || start.pointerId !== e.pointerId) return;
    const dx = e.clientX - start.clientX;
    const dy = e.clientY - start.clientY;
    if (Math.abs(dx) > Math.max(45, Math.abs(dy))) show(current - Math.sign(dx));
    else if (start.target === stage && e.target === stage && Math.hypot(dx, dy) < 8) loupe.close();
    start = null;
  };
  loupe.onclose = () => stage.replaceChildren();
})();
