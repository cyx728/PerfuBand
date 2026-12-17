"use strict";
const $ = (q, el = document) => el.querySelector(q);
const $$ = (q, el = document) => Array.from(el.querySelectorAll(q));
const icon = (k) => $(".i-" + k, $("#symbols").content).outerHTML;
const motion = matchMedia("(prefers-reduced-motion: reduce)");
const num = (n) => String(n).padStart(2, "0");
const menu = $("#menu"),
  nav = $("#pages"),
  dialog = $("dialog"),
  surface = $(".surface");
function navOpen(open) {
  menu.setAttribute("aria-expanded", open);
  nav.classList.toggle("open", open);
  if (open) $("a", nav).focus({ preventScroll: true });
}
menu.onclick = () => navOpen(!nav.classList.contains("open"));
document.addEventListener("click", (e) => {
  if (!menu.contains(e.target)) navOpen(false);
});
document.addEventListener("focusin", (e) => {
  if (!e.target.closest("header")) navOpen(false);
});
document.addEventListener("keydown", (e) => {
  if (nav.classList.contains("open") && e.key === "Escape") {
    navOpen(false);
    menu.focus();
  }
});
matchMedia("(max-width:895px)").addEventListener("change", () => navOpen(false));

function openSheet(html) {
  navOpen(false);
  surface.innerHTML = html;
  dialog.showModal();
  dialog.scrollTop = 0;
}
$(".exit").onclick = () => dialog.close();
dialog.onclick = (e) => {
  if (e.target === dialog || e.target.closest("a")) dialog.close();
};
dialog.onclose = () => {
  if (!dialog.open) surface.replaceChildren();
};
$$("[data-image]").forEach((button) => {
  button.onclick = () => {
    const img = button.previousElementSibling;
    openSheet('<h2 class="sr" id="dialog-title"></h2><img src="' + img.src + '" alt="">');
    $("#dialog-title").textContent = img.alt;
  };
});

// The 36 views are independent Cycles renders. Load them only when the viewer is near.
const cache = new Map();
function frame(index) {
  index = ((index % 36) + 36) % 36;
  if (!cache.has(index)) {
    const image = new Image();
    image.src = "assets/spin/reader-" + num(index + 1) + ".webp";
    cache.set(index, image);
  }
  return cache.get(index);
}
function turntable(host) {
  host.innerHTML = `<div class="spinner"><div class="orbit" role="slider" tabindex="0" aria-label="Reader rotation" aria-valuemin="0" aria-valuemax="350" aria-valuenow="0">
    <img width="1120" height="850" alt="Rotatable 63 mm reader" draggable="false" src="assets/spin/reader-01.webp">
    </div><div class="spin-control"><button aria-label="Rotate left">${icon("prev")}</button><span>${icon("orbit")} Drag to rotate</span><button aria-label="Rotate right">${icon("next")}</button></div></div>`;
  const target = $(".orbit", host),
    picture = $("img", host);
  let x = 0,
    position = 0,
    drag = null,
    raf,
    rate = 0,
    lastTime,
    version = 0;
  function draw() {
    const i = ((Math.round(x) % 36) + 36) % 36;
    if (i === position) return;
    position = i;
    const image = frame(i),
      id = ++version;
    function display() {
      if (id === version) picture.src = image.src;
    }
    if (image.complete) display();
    else image.addEventListener("load", display, { once: true });
    target.setAttribute("aria-valuenow", i * 10);
    target.setAttribute("aria-valuetext", i * 10 + " degrees");
  }
  function prime() {
    for (let i = 0; i <= 18; i++) {
      frame(i);
      frame(-i);
    }
  }
  const near = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        prime();
        near.disconnect();
      }
    },
    { rootMargin: "180px" },
  );
  near.observe(target);
  function jump(to) {
    cancelAnimationFrame(raf);
    x = Math.round(to);
    draw();
  }
  const [previous, next] = $$("button", host);
  previous.onclick = () => jump(x - 1);
  next.onclick = () => jump(x + 1);
  target.onkeydown = (e) => {
    const to = { ArrowRight: x + 1, ArrowUp: x + 1, ArrowLeft: x - 1, ArrowDown: x - 1, Home: 0, End: 35 }[
      e.key
    ];
    if (to != null) {
      e.preventDefault();
      jump(to);
    }
  };
  target.onpointerdown = (e) => {
    if (!e.isPrimary || e.button !== 0) return;
    cancelAnimationFrame(raf);
    rate = 0;
    drag = { id: e.pointerId, start: e.clientX, base: x, px: e.clientX, t: e.timeStamp };
    target.setPointerCapture(e.pointerId);
  };
  target.onpointermove = (e) => {
    if (!drag || drag.id !== e.pointerId) return;
    const step = target.clientWidth / 32;
    x = drag.base + (e.clientX - drag.start) / step;
    if (e.timeStamp > drag.t) rate = ((e.clientX - drag.px) * 1000) / step / (e.timeStamp - drag.t);
    drag.px = e.clientX;
    drag.t = e.timeStamp;
    draw();
  };
  function coast(now) {
    if (!target.isConnected) return;
    const dt = Math.min(0.03, (now - lastTime) / 1000);
    lastTime = now;
    x += rate * dt;
    rate *= Math.exp(-dt * 8);
    draw();
    if (Math.abs(rate) > 1 && !motion.matches) raf = requestAnimationFrame(coast);
    else x = Math.round(x);
  }
  target.onpointerup =
    target.onpointercancel =
    target.onlostpointercapture =
      (e) => {
        if (drag?.id !== e.pointerId) return;
        if (!motion.matches && e.type === "pointerup" && e.timeStamp - drag.t < 75) {
          lastTime = performance.now();
          rate = Math.min(52, Math.max(-52, rate));
          raf = requestAnimationFrame(coast);
        } else x = Math.round(x);
        drag = null;
      };
}
if ($(".spin-host")) turntable($(".spin-host"));

const scenes = [
  ["System", "tide", "A flexible pressure strip for the inside of a prosthetic socket or brace."],
  ["Strip", "foil", "Eight numbered points. Each has a separate signal path to the reader."],
  ["Reader", "spin", "Rotate the reader to see the OLED screen, two buttons, USB-C port and strip connector."],
  [
    "Layers",
    "assembly",
    "A separate battery, controller and flexible strip make the sensor assembly replaceable.",
  ],
];
function showroom() {
  openSheet(`<div class="viewer"><h2 id="dialog-title">A closer look.</h2><div class="exhibit"></div>
  <div class="segments" aria-label="Choose a view" role="group">${scenes.map((a) => "<button>" + a[0] + "</button>").join("")}</div>
  <p aria-live="polite"></p></div>`);
  const views = $$(".segments button", surface),
    box = $(".exhibit");
  function show(i) {
    views.forEach((b, j) => b.setAttribute("aria-pressed", i === j));
    const [label, file, desc] = scenes[i];
    if (file === "spin") turntable(box);
    else box.innerHTML = '<img src="assets/' + file + '.webp" alt="' + label + '">';
    $(".viewer p").textContent = desc;
  }
  views.forEach((b, i) => (b.onclick = () => show(i)));
  show(0);
}
$$("[data-view]").forEach((b) => (b.onclick = showroom));
const rail = $(".rail");
if (rail) {
  const [prev, next] = $$(".highlights .arrows button");
  function update() {
    prev.disabled = rail.scrollLeft <= 2;
    next.disabled = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 2;
  }
  rail.addEventListener("scroll", update, { passive: true });
  new ResizeObserver(update).observe(rail);
  function move(dir) {
    const tiles = $$(".tile");
    rail.scrollBy({
      left: dir * (tiles[1].offsetLeft - tiles[0].offsetLeft),
      behavior: motion.matches ? "instant" : "smooth",
    });
  }
  prev.onclick = () => move(-1);
  next.onclick = () => move(1);
  $$("[data-story]").forEach(
    (b) =>
      (b.onclick = () => {
        const tile = b.parentElement;
        openSheet(
          '<div class="story-body"><img alt="" src="' +
            $("img", tile).src +
            '"><h2 id="dialog-title">' +
            $("h3", tile).innerHTML +
            "</h2>" +
            $("template", tile).innerHTML +
            "</div>",
        );
      }),
  );
}

const qs = Number(new URLSearchParams(location.search).get("points"));
let count = Number.isInteger(qs) && qs >= 1 && qs <= 8 ? qs : 8;
function trim(host) {
  host.innerHTML = `<div class="trimmer"><output aria-live="polite"></output>
  <div class="strip"><img src="assets/demo.webp" width="3120" height="540" alt="Top view of the reader and strip">
  <div class="points" role="group" aria-label="Last point to retain">${Array.from({ length: 8 }, (_, i) => '<button aria-label="Keep through point ' + num(i + 1) + '"><span>' + num(i + 1) + "</span></button>").join("")}</div></div>
  <div class="trim-control"><button aria-label="Remove one point">${icon("minus")}</button><input type="range" min="1" max="8" step="1" aria-label="Points to keep"><button aria-label="Add one point">${icon("plus")}</button></div>
  <button class="reset">Reset</button></div>`;
  $$(".points button", host).forEach((b, i) => (b.onclick = () => setCount(i + 1)));
  const [minus, plus] = $$(".trim-control button", host);
  minus.onclick = () => setCount(count - 1);
  plus.onclick = () => setCount(count + 1);
  $(".reset", host).onclick = () => setCount(8);
  $("input", host).oninput = (e) => setCount(e.target.valueAsNumber);
  setCount(count);
}
function setCount(n) {
  count = Math.max(1, Math.min(n, 8));
  // R2's 260 mm orthographic frame starts at -181. Point 01 is nearest the reader on the right.
  const stop = count === 8 ? 0 : (181 - 23.7 - (count - 0.5) * 19.5) / 2.6;
  $$(".trimmer").forEach((el) => {
    $(".strip", el).style.setProperty("--cut", stop + "%");
    const label = count + " of 8 points retained";
    $("output", el).textContent = label;
    $("input", el).value = count;
    $("input", el).setAttribute("aria-valuetext", label);
    $$(".points button", el).forEach((b, i) => {
      b.setAttribute("aria-pressed", i === count - 1);
      b.classList.toggle("lost", i >= count);
    });
    const [minus, plus] = $$(".trim-control button", el);
    minus.disabled = count === 1;
    plus.disabled = count === 8;
  });
}
if ($("#bench")) trim($("#bench"));

$(".nav-contact").onclick = () => {
  const address = "perfuband_contact@163.com";
  openSheet(`<div class="contact">
    <h2 id="dialog-title">Contact us</h2>
    <img src="assets/tide.webp" width="3000" height="1200"
      alt="A flexible eight-point strip curves to the left of the sea-green PerfuBand reader">
    <div class="contact-email">
      <a href="mailto:${address}">${address}</a>
      <button type="button" aria-label="Copy email address">
        <svg class="i" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <rect x="8" y="8" width="12" height="13" rx="2.5"/>
          <path d="M15.5 5v-.5A2.5 2.5 0 0 0 13 2H5.5A2.5 2.5 0 0 0 3 4.5v9A2.5 2.5 0 0 0 5.5 16H6"/>
        </svg>
      </button>
    </div>
    <p class="copy-status" role="status"></p>
  </div>`);
  const link = $(".contact-email a", surface);
  const status = $(".copy-status", surface);
  $(".contact-email button", surface).onclick = async () => {
    try {
      await navigator.clipboard.writeText(address);
      status.textContent = "Email address copied";
    } catch {
      if (!link.isConnected) return;
      const range = document.createRange();
      range.selectNodeContents(link);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = "Email address selected. Copy it manually.";
    }
  };
};

function selector(buttons, panels, change) {
  function select(i) {
    buttons.forEach((b, j) => b.setAttribute("aria-pressed", i === j));
    panels.forEach((el, j) => (el.hidden = i !== j));
    if (change) change(i);
  }
  buttons.forEach((b, i) => (b.onclick = () => select(i)));
  return select;
}
selector($$(".pins button"), $$(".callouts p"));
if ($(".pipeline")) {
  const [prev, next] = $$(".pipeline .arrows button");
  let index = 0;
  const select = selector($$(".nodes button"), $$(".pipeline article"), (i) => {
    index = i;
    prev.disabled = !i;
    next.disabled = i === 7;
  });
  prev.onclick = () => select(index - 1);
  next.onclick = () => select(index + 1);
}
if ($(".filter")) {
  const buttons = $$(".filter button"),
    tests = $$("tbody tr"),
    categories = buttons.map((button) => button.textContent.trim());
  selector(buttons, [], (i) => {
    tests.forEach((test) => (test.hidden = i !== 0 && test.dataset.category !== categories[i]));
    $(".filter output").textContent = tests.filter((test) => !test.hidden).length + " of " + tests.length;
  });
}
if ($(".stepper")) {
  const [minus, plus] = $$(".stepper button");
  let extra = 0;
  function adjust(n) {
    extra = Math.max(0, Math.min(99, n));
    minus.disabled = extra === 0;
    plus.disabled = extra === 99;
    $(".stepper span").textContent = extra;
    $(".estimate output").textContent = "¥" + (900 + 220 * extra).toLocaleString("en-US");
    $(".estimate p").textContent = "1 reader · " + (extra + 2) + " strips";
  }
  minus.onclick = () => adjust(extra - 1);
  plus.onclick = () => adjust(extra + 1);
}
