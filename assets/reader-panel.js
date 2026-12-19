"use strict";
// The GL texture, magnifier and reader dialog share a single physical display.
function readerPanel(canvas, onChange, onRescan) {
  const {Monitor, Keys, frame, reading, source, FRAME_MS, DOUBLE_MS, HOLD_MS} = PerfuBandReader;
  const $ = s => document.querySelector(s);
  const m = new Monitor(), keys = new Keys(m);
  m.onRescan = onRescan;
  const monitor = $("#monitor"), panel = $("#reader-panel");
  const image = $("#monitor canvas"), large = $(".enlarged canvas");
  const ctx = image.getContext("2d"), copy = large.getContext("2d");
  const bitmap = ctx.createImageData(128,64);
  const sw = Array.from(document.querySelectorAll("[data-sw]"));
  const chords = document.querySelectorAll("[data-chord]");
  const deviceChord = $("#device-chord");
  const held = new Map();
  const settings = $("#reader-settings");
  const targets = {sw1:$("#device-sw1"), sw2:$("#device-sw2")};
  let zh = false, enabled = true, visible = false, frameTimer;
  let start = performance.now(), historyFrame = -1, lastFrame, lastLabel, lastRGB, boot = true;
  // OLED startup is independent of the demo's measurement and history clocks.
  const SPLASH_MS = 500;
  let splashEnd = start + SPLASH_MS;
  const say = (en, cn) => zh ? cn : en;

  function description() {
    if (boot) return "PerfuBand v0.2";
    if (m.info) return (m.info === 2 ? "Bluetooth LE" : "Wi-Fi") + " · " + m.name;
    if (!m.count) return say("No connected pads", "没有接入的测点");
    const label = reading((m.pressure ? m.p : m.mv)[m.focus], m.pressure);
    return [String(m.focus+1).padStart(2,"0"), label + (m.pressure ? " kPa" : " mV"),
      m.plot ? "12s" : say("Bars","条形图"), m.compare ? "CMP" : "MAP", source(m),
      m.status === "MAP" ? "" : m.status, m.count+"/8"].filter(Boolean).join(" · ");
  }
  function paint(force = false) {
    const now = performance.now(), ms = now - start;
    boot = now < splashEnd;
    const pixels = frame(m, ms, boot);
    const changed = !lastFrame || pixels.some((v,i) => lastFrame[i] !== v);
    if (changed) {
      const d = bitmap.data;
      for (let i=0; i<8192; ++i) {
        const lit = pixels[i], off = i*4;
        d[off] = lit ? 162 : 2;
        d[off+1] = lit ? 234 : 12;
        d[off+2] = lit ? 255 : 16;
        d[off+3] = 255;
      }
      ctx.putImageData(bitmap,0,0);
      lastFrame = pixels;
    }
    if ((force || changed) && panel.open) copy.drawImage(image,0,0);
    const led = m.led(now), rgb = led.join(","), label = description();
    if (force || changed || lastRGB !== rgb || lastLabel !== label) {
      lastRGB = rgb; lastLabel = label;
      const color = m.status === "NA" && led[2] ? "#367fff" : "rgb("+led.map(v=>Math.round(255*v/32)).join(",")+")";
      document.documentElement.style.setProperty("--led",color);
      monitor.setAttribute("aria-label",say("Simulated OLED","模拟屏幕")+" · "+label);
      large.setAttribute("aria-label",label);
      onChange();
    }
  }

  function setInputs(values) {
    m.setStrip(values);
    paint();
  }
  function advance() {
    const ms = performance.now()-start;
    if (ms >= SPLASH_MS) {
      m.records = Math.min(40320, Math.floor((ms-SPLASH_MS)/60000));
      // Age the 12 s window when the viewer comes back into view. While
      // hidden its virtual pads cannot change and no GPU work is needed.
      const current = Math.floor((ms-SPLASH_MS)/FRAME_MS);
      const missing = Math.min(m.history[0].length, current-historyFrame);
      for (let i=0; i<missing; i++) m.pushHistory();
      historyFrame = current;
    }
    if (boot || m.info || m.plot || !m.count || m.flashAt !== null) paint();
  }
  function running() {
    clearInterval(frameTimer);
    if (!visible || document.hidden || !enabled) { cancel(); return; }
    advance();
    frameTimer = setInterval(advance,FRAME_MS);
  }
  let first = true;
  const observer = new IntersectionObserver(entries => {
    visible = entries[entries.length-1].isIntersecting;
    if (visible && first) {
      first = false;
      start = performance.now();
      splashEnd = start + SPLASH_MS;
    }
    running();
  });
  observer.observe(canvas);
  document.addEventListener("visibilitychange",running);

  function showPress() {
    for (const b of sw) b.classList.toggle("pressed", keys.keys[+b.dataset.sw-1].down);
    paint(true);
  }
  // Keep all key surfaces on the same clock. Neither a double tap nor a
  // chord is allowed to leak a single-tap action on release.
  let wake;
  function schedule() {
    clearTimeout(wake);
    const now = performance.now();
    keys.tick(now);
    let next = keys.deadline ?? Infinity;
    for (const a of keys.keys) {
      if (a.down && !a.held && !m.info) next = Math.min(next,a.start+HOLD_MS);
      if (a.pending !== null) next = Math.min(next,a.pending+DOUBLE_MS+1);
    }
    if (Number.isFinite(next)) wake = setTimeout(schedule, Math.max(1,next-now));
    showPress();
  }
  function down(id, token) {
    if (!enabled || held.has(token) || keys.keys[id-1].down) return;
    held.set(token,id);
    keys.down(id,performance.now());
    schedule();
  }
  function up(token, abort = false) {
    const id = held.get(token);
    if (!id) return;
    held.delete(token);
    keys.up(id,performance.now(),abort);
    schedule();
  }
  function cancel() {
    held.clear();
    clearTimeout(wake);
    keys.reset();
    showPress();
  }
  function tap(id) {
    const token = "click"+id;
    down(id,token); up(token);
  }
  for (const b of sw) {
    const id = +b.dataset.sw;
    b.oncontextmenu = e => e.preventDefault();
    b.onpointerdown = e => {
      if (e.button !== 0) return;
      e.preventDefault();
      b.setPointerCapture(e.pointerId);
      down(id,e.pointerId);
    };
    b.onpointerup = e => up(e.pointerId);
    b.onlostpointercapture = b.onpointercancel = e => up(e.pointerId,true);
    b.onclick = e => { if (e.detail === 0) tap(id); };
  }
  function tokenFor(e) {
    if (e.metaKey || e.altKey || e.ctrlKey) return;
    if (e.code === "KeyQ") return 1;
    if (e.code === "KeyW") return 2;
    if (["Space","Enter"].includes(e.code)) return +e.target.dataset.sw;
  }
  document.addEventListener("keydown", e => {
    const id = tokenFor(e);
    if (!id) return;
    e.preventDefault();
    if (!e.repeat) down(id,e.code);
  });
  document.addEventListener("keyup", e => {
    if (!held.has(e.code)) return;
    e.preventDefault();
    up(e.code);
  });
  window.addEventListener("blur",cancel);
  function pressBoth() {
    if (!enabled || held.size) return;
    down(1,"rotate1"); down(2,"rotate2");
    up("rotate1"); up("rotate2");
  }
  for (const button of [$("#turn-display"), ...chords]) {
    button.oncontextmenu = e => e.preventDefault();
    button.onpointerdown = e => {
      if (e.button !== 0 || !enabled || held.size) return;
      e.preventDefault();
      button.setPointerCapture(e.pointerId);
      down(1,"both1:"+e.pointerId);
      down(2,"both2:"+e.pointerId);
    };
    function release(e) {
      up("both1:"+e.pointerId,e.type !== "pointerup");
      up("both2:"+e.pointerId,e.type !== "pointerup");
    }
    button.onpointerup = button.onpointercancel = button.onlostpointercapture = release;
    button.onclick = e => { if (!e.detail && !e.pointerType) pressBoth(); };
  }
  $("#limit").oninput = e => {
    m.limit = e.target.valueAsNumber;
    $(".threshold output").textContent = m.limit+" kPa";
    m.updateLight();
    paint(true);
  };
  $("#close-reader").onclick = () => panel.close();
  panel.onclick = e => {
    if (e.target !== panel) return;
    const b = panel.getBoundingClientRect();
    if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom) panel.close();
  };
  let fromHeading = false;
  function announcePanel() {
    if (window !== parent) parent.postMessage({
      kind: "pf-help-state", open: panel.open, restoreFocus: fromHeading
    }, location.protocol === "file:" ? "*" : location.origin);
  }
  function openPanel(heading) {
    if (panel.open) return;
    fromHeading = heading;
    panel.showModal();
    panel.scrollTop = 0;
    $("#close-reader").focus({preventScroll: true});
    copy.drawImage(image,0,0);
    announcePanel();
  }
  settings.onclick = () => openPanel(false);
  panel.addEventListener("close", announcePanel);
  window.addEventListener("message", ({source, data}) => {
    if (source !== parent || data?.kind !== "pf-help") return;
    if (data.open) openPanel(true);
    else panel.close();
  });
  function language(chinese) {
    zh = chinese;
    settings.title = say("Buttons and controls","按键与操作说明");
    settings.setAttribute("aria-label",settings.title);
    $("#reader-title").textContent = settings.title;
    $("#reader-off").textContent = say("Reassemble to use the buttons.","组装后可操作按键。");
    $("#close-reader").setAttribute("aria-label",say("Close","关闭"));
    $("#turn-display").textContent = say("Tap both to rotate 90° · Hold 3 s to rescan","双键短按旋转 90° · 长按 3 秒重新识别");
    for (const button of chords) {
      button.title = say("Tap to rotate 90° · Hold 3 s to rescan","双键短按旋转 90° · 长按 3 秒重新识别");
      button.setAttribute("aria-label",button.title);
    }
    $(".threshold span").textContent = say("CMP threshold","CMP 阈值");
    $("#reader-note").textContent = say("Simulated inputs and network details. No device connection.",
      "数值与网络信息仅用于演示，未连接真实设备。");
    for (const b of sw) {
      b.title = b.dataset.sw === "1" ?
        say("SW1 · Next active pad / Units / Chart · Q","SW1 · 切换有效测点 / 单位 / 图表 · Q") :
        say("SW2 · Light / Source / Info · W","SW2 · 切换灯效 / 来源 / 信息页 · W");
      b.setAttribute("aria-label",b.title);
    }
    const cells = zh ?
      ["按键","SW1 · 蓝色","SW2 · 黑色","单击","下一有效测点","映射 / 比较","双击","kPa / mV","单点 / 全部","长按 0.75 秒","条形图 / 曲线","网络信息","信息页","退出","Wi-Fi / 蓝牙"] :
      ["Action","SW1 · Blue","SW2 · Black","Tap","Next active pad","Map / Compare","Double tap","kPa / mV","One / All","Hold 0.75 s","Bars / Graph","Network info","In info","Exit","Wi-Fi / BLE"];
    $("#key-legend").replaceChildren(...cells.map((s,i) => {
      const node = document.createElement(i === 1 || i === 2 ? "b" : "span");
      node.textContent = s;
      return node;
    }));
    const guide = zh ? [
      ["按键","Q、W 对应 1、2 号键。按住两键间隙 3 秒，蓝灯闪两次后点最远测点。"],
      ["视角","拖动旋转，右键拖动或用手掌工具平移。"],
      ["缩放","拖动滑杆缩放，点百分比恢复原始视图。"],
      ["测点","点按测点或编号，切换模拟负载。"],
      ["裁切","横跨条带划线。可撤销上一次裁切或全部还原。"]
    ] : [
      ["Keys","Use Q and W or hold the gap for 3 s. After two blue flashes, tap the last pad."],
      ["View","Drag to rotate. Right-drag or use the hand tool to pan."],
      ["Zoom","Drag the slider. Tap the percentage to reset zoom and pan."],
      ["Sensors","Tap a pad or its number to change the simulated load."],
      ["Trim","Draw across the strip. Undo one cut or restore the strip."]
    ];
    $("#model-guide").replaceChildren(...guide.flatMap(([name, text]) => {
      const dt = document.createElement("dt"), dd = document.createElement("dd");
      dt.textContent = name;
      dd.textContent = text;
      return [dt, dd];
    }));
    monitor.setAttribute("aria-label",say("Simulated OLED","模拟屏幕")+" · "+description());
  }
  function position(hits) {
    const a = hits.find(h => h.id === "sw1"), b = hits.find(h => h.id === "sw2");
    deviceChord.hidden = !enabled || !a || !b;
    // Leave a gap between the individual hit areas even when the model is zoomed out.
    const distance = a && b ? Math.hypot(a.x-b.x,a.y-b.y) : Infinity;
    const diameter = hit => Math.min(hit.r*1.7,distance*.8);
    if (!deviceChord.hidden) {
      const r1 = diameter(a)/2, r2 = diameter(b)/2;
      const left = Math.min(a.x-r1,b.x-r2), right = Math.max(a.x+r1,b.x+r2);
      const top = Math.min(a.y-r1,b.y-r2), bottom = Math.max(a.y+r1,b.y+r2);
      Object.assign(deviceChord.style, {
        left: (left+right)/2+"px", top: (top+bottom)/2+"px",
        width: right-left+"px", height: bottom-top+"px"
      });
    }
    for (const [id,el] of Object.entries(targets)) {
      const hit = hits.find(h => h.id === id);
      el.hidden = !enabled || !hit;
      if (el.hidden) continue;
      el.style.left = hit.x+"px"; el.style.top = hit.y+"px";
      el.style.width = el.style.height = diameter(hit)+"px";
    }
  }
  function power(value) {
    if (monitor.hidden === value) monitor.hidden = !value;
    if (enabled === value) return;
    enabled = value;
    $("#turn-display").disabled = $("#limit").disabled = !value;
    $("#reader-off").hidden = value;
    for (const b of sw) b.disabled = !value;
    for (const b of chords) b.disabled = !value;
    if (value) {
      splashEnd = performance.now() + SPLASH_MS;
      paint(true);
    }
    running();
  }
  function reset() {
    start = performance.now();
    historyFrame = -1;
    splashEnd = start + SPLASH_MS;
    Object.assign(m,new Monitor());
    $("#limit").value = m.limit;
    $(".threshold output").textContent = m.limit+" kPa";
    cancel();
  }
  return {m, image, keys, position, language, reset, setInputs, power};
}
