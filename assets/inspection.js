"use strict";

// The viewport offset is a fraction of the canvas. Resizing or entering
// fullscreen keeps the same point under the centre of the viewer.
function inspectionCamera(canvas, redraw) {
  const box = document.querySelector("#camera");
  const slider = box.querySelector("input");
  const percent = box.querySelector("#fit");
  const hand = box.querySelector("#pan");
  const view = { zoom: 1, panX: 0, panY: 0, moving: false };
  let pointer;
  function update() {
    percent.textContent = slider.value + "%";
    slider.setAttribute("aria-valuetext", percent.textContent);
    const progress = (slider.valueAsNumber - slider.min) / (slider.max - slider.min);
    slider.style.setProperty("--progress", progress * 100 + "%");
    hand.setAttribute("aria-pressed", view.moving);
    canvas.classList.toggle("moving", view.moving);
    redraw();
  }
  function reset() {
    slider.value = 100;
    Object.assign(view, { zoom: 1, panX: 0, panY: 0, moving: false });
    update();
  }
  function pan(x, y) {
    const limit = Math.max(.4, view.zoom * .5);
    view.panX = Math.max(-limit, Math.min(limit, x));
    view.panY = Math.max(-limit, Math.min(limit, y));
  }
  slider.oninput = () => {
    const old = view.zoom;
    view.zoom = slider.valueAsNumber / 100;
    pan(view.panX * view.zoom / old, view.panY * view.zoom / old);
    update();
  };
  percent.onclick = reset;
  hand.onclick = () => {
    view.moving = !view.moving;
    canvas.style.cursor = "";
    update();
  };
  function language(zh) {
    slider.setAttribute("aria-label", zh ? "缩放模型" : "Model zoom");
    box.setAttribute("aria-label", zh ? "视图控制" : "View controls");
    percent.title = zh ? "恢复 100% 并居中" : "Reset zoom and centre";
    hand.title = zh ? "切换平移工具，也可按住右键拖动" : "Pan tool · You can also right-drag";
    for (const el of [hand, percent]) el.setAttribute("aria-label", el.title);
  }
  // Only the model canvas consumes right clicks. Other buttons, links and the
  // rest of the page retain their normal context menu and touch gestures.
  canvas.oncontextmenu = e => e.preventDefault();
  document.addEventListener("pointerdown", e => {
    if (e.target !== canvas && !e.target.closest("#projected")) return;
    if (!e.isPrimary || (e.button !== 2 && !(view.moving && e.button === 0))) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    pointer = { id: e.pointerId, x: e.clientX, y: e.clientY, fromX: view.panX, fromY: view.panY };
    canvas.setPointerCapture(e.pointerId);
    canvas.style.cursor = "grabbing";
  }, true);
  canvas.addEventListener("pointermove", e => {
    if (view.moving || pointer) e.stopImmediatePropagation();
    if (pointer?.id !== e.pointerId) return;
    pan(pointer.fromX + (e.clientX - pointer.x) / innerWidth,
        pointer.fromY + (e.clientY - pointer.y) / innerHeight);
    redraw();
  });
  for (const type of ["pointerup", "pointercancel", "lostpointercapture"]) {
    canvas.addEventListener(type, e => {
      if (pointer?.id !== e.pointerId) return;
      e.stopImmediatePropagation();
      pointer = null;
      canvas.style.cursor = "";
    });
  }
  box.hidden = false;
  language(document.documentElement.lang === "zh-CN");
  return { view, reset, language };
}

// Scene 03 is 275 mm long with a 25.4 mm PET backing. Rasterise the actual
// stroke in material space, then keep only the area connected to the plug.
// The same mask clips all layers of the mesh and drives the simulated OLED.
function cutStrip(previous, path) {
  const width = 1925, height = 178, size = width * height;
  const sx = width / 275, sy = height / 25.4;
  const surface = document.createElement("canvas");
  surface.width = width;
  surface.height = height;
  const ctx = surface.getContext("2d");
  ctx.lineWidth = 2.5;
  ctx.lineCap = ctx.lineJoin = "round";
  ctx.beginPath();
  for (const [x, y] of path) ctx.lineTo(x * sx, (12.7 - y) * sy);
  ctx.stroke();
  const line = ctx.getImageData(0, 0, width, height).data;
  const data = new Uint8Array(size);
  const queue = new Int32Array(size);
  const protectedEnd = Math.ceil(5.35 * sx);
  for (let i = 0; i < size; ++i) {
    if (previous && !previous.data[i]) data[i] = 1;
    else if (line[4*i+3] && i % width >= protectedEnd) data[i] = 2;
  }
  let end = 0;
  function visit(i) {
    if (data[i]) return;
    data[i] = 255;
    queue[end++] = i;
  }
  visit(0);
  for (let k = 0; k < end; ++k) {
    const i = queue[k];
    if (i % width) visit(i - 1);
    if (i % width !== width - 1) visit(i + 1);
    if (i >= width) visit(i - width);
    if (i + width < size) visit(i + width);
  }
  // A stray tap or a line ending inside the film cannot separate a piece.
  if (!data.includes(0)) return null;
  const sensors = Array(8).fill(true);
  for (let i = 0; i < size; ++i) {
    if (data[i] === 255) continue;
    data[i] = 0;
    const x = (i % width + .5) / sx;
    const y = 12.7 - (Math.floor(i / width) + .5) / sy;
    const index = Math.round((x - 54.5) / 30);
    // Do not simulate an intact pad if any of its 18 mm face was cut away.
    if (sensors[index] && (x - 54.5 - index * 30) ** 2 + y * y <= 81) sensors[index] = false;
  }
  // A fine blue edge makes the cut legible against either backdrop.
  for (let i = 0; i < size; ++i) {
    if (!data[i]) continue;
    const x = i % width;
    if ((x > 0 && !data[i-1]) || (x < width-1 && !data[i+1]) ||
        (i >= width && !data[i-width]) || (i+width < size && !data[i+width])) data[i] = 128;
  }
  return { width, height, data, sensors };
}

// Without WebGL, use the existing 36-angle orbit for the uncut overview and
// the orthographic R4 render for operations that need an exact location.
async function planInspection(canvas) {
  const sheet = new Image(), plan = new Image();
  sheet.src = "assembly-orbit.webp?v=r4";
  plan.src = "demo.webp?v=r4";
  await Promise.all([sheet.decode(), plan.decode()]);
  const ctx = canvas.getContext("2d");
  const negative = document.createElement("canvas");
  let lastMask;
  function clipStrip(mask) {
    if (lastMask !== mask) {
      lastMask = mask;
      negative.width = mask.width;
      negative.height = mask.height;
      const c = negative.getContext("2d"), image = c.createImageData(mask.width, mask.height);
      for (let i = 0; i < mask.data.length; ++i) image.data[i*4+3] = mask.data[i] ? 0 : 255;
      c.putImageData(image, 0, 0);
    }
    ctx.globalCompositeOperation = "destination-out";
    ctx.drawImage(negative, 0, -12.7, 275, 25.4);
    // Extend only the border texels over the anti-aliased film outline.
    ctx.drawImage(negative, 0, 0, mask.width, 1, 0, -13.6, 275, 1);
    ctx.drawImage(negative, 0, mask.height-1, mask.width, 1, 0, 12.6, 275, 1);
    ctx.drawImage(negative, mask.width-1, 0, 1, mask.height, 274.9, -13.6, 3, 27.2);
    ctx.globalCompositeOperation = "source-over";
  }
  function inspect({view, focus, span, mask, selected, amount, screen, rgb, orbit, yaw, unplug}) {
    const ratio = Math.min(2, devicePixelRatio);
    const width = Math.round(innerWidth * ratio), height = Math.round(innerHeight * ratio);
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    const {zoom, panX, panY} = view;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, width, height);
    ctx.translate(width * (.5 + panX), height * (.5 + panY));
    if (orbit) {
      const angle = (Math.round(-36 * yaw / (2 * Math.PI)) % 36 + 36) % 36;
      const w = sheet.naturalWidth/6, h = sheet.naturalHeight/6;
      const dw = Math.min(width, height*w/h)*zoom, dh = dw*h/w;
      ctx.drawImage(sheet, angle%6*w, Math.floor(angle/6)*h, w, h, -dw/2, -dh/2, dw, dh);
      return [];
    }
    const scale = zoom * width / span;
    ctx.scale(scale, scale);
    ctx.translate(-focus[0], 0);
    // R4 image registration from the centres of pads 01 and 08.
    const ppm = plan.naturalWidth/354, origin = 71*ppm;
    const h = plan.naturalHeight, w = plan.naturalWidth;
    if (unplug) {
      ctx.drawImage(plan, 0, 0, origin, h, -origin/ppm, -270/ppm, origin/ppm, h/ppm);
      ctx.drawImage(plan, origin, 0, w-origin, h, unplug, -270/ppm, (w-origin)/ppm, h/ppm);
    } else ctx.drawImage(plan, -origin/ppm, -270/ppm, w/ppm, h/ppm);
    if (mask) {
      ctx.save();
      ctx.translate(unplug,0);
      clipStrip(mask);
      ctx.restore();
    }
    if (screen) ctx.drawImage(screen, (251-origin)/ppm, -37/ppm, 194/ppm, 96/ppm);
    ctx.beginPath();
    ctx.arc(-13.34, -.16, .45, 0, Math.PI*2);
    ctx.fillStyle = "rgb(" + rgb.map(v => Math.round(255*v/32)).join(",") + ")";
    ctx.fill();
    if (selected >= 0) {
      ctx.beginPath();
      ctx.arc(54.5 + 30*selected + unplug, 0, 8.7, 0, 2*Math.PI);
      ctx.fillStyle = "rgba(20,105,255," + (.1 + .36*amount) + ")";
      ctx.strokeStyle = "#3185ff";
      ctx.lineWidth = .65;
      ctx.fill();
      ctx.stroke();
    }
    const hits = [];
    function hit(x, y, id) {
      hits.push({ id, x: innerWidth*(.5+panX) + (x-focus[0])*scale/ratio,
        y: innerHeight*(.5+panY) - y*scale/ratio, r: Math.max(11, 9*scale/ratio) });
    }
    hit(-53.5, 7, "sw1");
    hit(-53.5, -7, "sw2");
    hit(-31.5, -1.22, "screen");
    for (let i = 0; i < 8; ++i) if (!mask || mask.sensors[i]) hit(54.5 + 30*i + unplug, 0, i);
    return hits;
  }
  return { inspect, flat: true };
}
