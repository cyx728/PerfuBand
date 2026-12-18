"use strict";
(() => {
  const el = id => document.getElementById(id);
  const service = "fca20001-1b68-4c28-a6ae-4dd2eb9335a1";
  const data = "fca20002-1b68-4c28-a6ae-4dd2eb9335a1";
  const store = new Recordings(() => {
    el("warning").textContent = "Storage unavailable. Download before leaving this page.";
  });
  const points = [], recent = [];
  let active, selected = 0, voltage = false, historyTimer;
  const set = (element, text) => {
    if (element.textContent !== String(text)) element.textContent = text;
  };
  const zh = () => document.documentElement.lang === "zh-CN";
  const supported = window.isSecureContext && navigator.bluetooth?.requestDevice;
  const unsupported = "Bluetooth is unavailable here. Open the HTTPS site in a compatible browser such as Chrome on Android or desktop.";
  const lost = "Reader disconnected. Reconnect or try a simulated device.";
  const failed = "No valid reader connected. Check Bluetooth and choose a nearby PerfuBand reader.";
  const simName = "Simulated device";
  const label = device => device.source === "simulated" ? simName : device.name;
  const units = [...el("units").children];

  // Same 6.8 kΩ divider and FSR402 approximation as the ESP32-S3.
  const curve = [[102000,27],[69600,30],[50100,40],[36900,50],[21600,70],[15400,100],
    [11500,150],[8630,200],[7410,250],[6470,300],[5100,400],[4160,500],[3320,700],
    [2590,1000],[1880,1500],[1530,2000]];
  function pressure(mv) {
    if (mv < 120) return 0;
    const r = Math.floor(6800 * (3300 - mv) / mv);
    if (r > curve[0][0]) return 0;
    for (let i = 1; i < curve.length; i++) {
      const [r0, f0] = curve[i - 1], [r1, f1] = curve[i];
      if (r >= r1) return Math.round((f0 + (f1 - f0) * (r0 - r) / (r0 - r1)) * .77414) / 10;
    }
    return 154.8;
  }

  function decode(view) {
    if (view.byteLength !== 20 || view.getUint8(0) !== 1) throw Error("Invalid BLE format");
    const mask = view.getUint8(1), values = [];
    for (let i = 0; i < 8; i++) {
      const mv = view.getUint16(4 + i * 2, true);
      if (mask & (1 << i) ? mv > 3300 : mv !== 65535) throw Error("Invalid point");
      values.push(mv === 65535 ? null : mv);
    }
    return [Date.now(), view.getUint16(2, true), mask, values];
  }

  function stop(message = "") {
    const previous = active;
    active = null;
    clearInterval(historyTimer);
    if (previous) {
      clearInterval(previous.timer);
      clearTimeout(previous.timeout);
      previous.device?.removeEventListener("gattserverdisconnected", previous.disconnected);
      previous.signal?.removeEventListener("characteristicvaluechanged", previous.receive);
      previous.device?.gatt.disconnect();
      store.finish();
      history();
    }
    recent.length = 0;
    selected = 0;
    el("demo-strip").hidden = el("live").hidden = true;
    el("welcome").hidden = false;
    el("connect").disabled = !supported;
    el("feedback").textContent = message || (supported ? "" : unsupported);
  }

  function ingest(session, row) {
    if (active !== session || session.sequence === row[1]) return;
    session.sequence = row[1];
    if (session.source === "device") {
      clearTimeout(session.timeout);
      session.timeout = setTimeout(() => { if (active === session) stop(lost); }, 5500);
    }
    if (!recent.length) {
      el("welcome").hidden = true;
      el("demo-strip").hidden = session.source !== "simulated";
      el("live").hidden = false;
      el("device-name").textContent = label(session);
      store.start(session.source, session.name);
      historyTimer = setInterval(updateTime, 1000);
    }
    store.append(row);
    if (!recent.length) history();
    if (row[2] && !(row[2] & (1 << selected)) && recent.at(-1)?.[2] !== row[2])
      selected = row[3].findIndex(v => v !== null);
    recent.push(row);
    while (recent.length > 350 || recent[0][0] < row[0] - 30000) recent.shift();
    render();
  }

  async function connect() {
    stop();
    const session = active = { source: "device" };
    el("connect").disabled = true;
    el("feedback").textContent = "Choose your PerfuBand reader in the Bluetooth window.";
    try {
      const device = await navigator.bluetooth.requestDevice({
        filters: [{ services: [service] }, { namePrefix: "PerfuBand-" }],
        optionalServices: [service],
      });
      if (active !== session) return;
      session.device = device;
      session.name = device.name || "PerfuBand";
      session.disconnected = () => { if (active === session) stop(lost); };
      device.addEventListener("gattserverdisconnected", session.disconnected);
      el("feedback").textContent = "Connecting…";
      session.timeout = setTimeout(() => { if (active === session) stop(failed); }, 20000);
      const server = await device.gatt.connect();
      if (active !== session) return server.disconnect();
      const primary = await server.getPrimaryService(service);
      const signal = await primary.getCharacteristic(data);
      if (active !== session) return;
      session.signal = signal;
      session.receive = event => {
        try { ingest(session, decode(event.target.value)); }
        catch { if (active === session) stop(failed); }
      };
      signal.addEventListener("characteristicvaluechanged", session.receive);
      await signal.startNotifications();
      if (active === session && !recent.length) {
        const initial = await signal.readValue();
        if (active === session && !recent.length) ingest(session, decode(initial));
      }
    } catch {
      if (active === session) stop(failed);
    }
  }

  function simulate() {
    stop();
    const session = active = { source: "simulated", name: simName };
    const start = performance.now();
    const baselines = [860, 1120, 1400, 1550, 1320, 1170, 940, 750].map(v => v + Math.random() * 120);
    const noise = baselines.map(() => 0);
    let sequence = 0, drift = 0;
    function tick() {
      // A shared load cycle moves along the strip, with slow drift and independent sensor noise.
      const t = (performance.now() - start) / 1000;
      drift = drift * .96 + (Math.random() - .5) * 24;
      const values = baselines.map((base, i) => {
        noise[i] = noise[i] * .78 + (Math.random() - .5) * 49;
        const load = Math.sin(1.4 * t - .38 * i) + .55 * Math.sin(.46 * t + i * .15);
        return Math.round(Math.max(0, Math.min(2500, base + drift + 240 * load + noise[i])));
      });
      ingest(session, [Date.now(), sequence++ & 65535, 255, values]);
    }
    tick();
    session.timer = setInterval(tick, 100);
  }

  const value = mv => mv === null ? null : voltage ? mv : pressure(mv);
  const format = n => n === null ? "N/A" : n.toFixed(voltage ? 0 : 1);
  function render() {
    if (!recent.length) return;
    const last = recent.at(-1);
    const values = last[3].map(value);
    el("waiting").hidden = !!last[2];
    set(el("count"), values.filter(n => n !== null).length + " / 8");
    set(el("point"), selected);
    set(el("current"), format(values[selected]));
    set(el("unit"), voltage ? "mV" : "kPa");
    points.forEach((button, i) => {
      button.setAttribute("aria-pressed", i === selected);
      button.classList.toggle("idle", values[i] === null);
      set(button.lastElementChild, format(values[i]));
      button.style.setProperty("--amount", 100 * (values[i] || 0) / (voltage ? 3300 : 154.8) + "%");
    });
    const series = recent.map(r => value(r[3][selected]));
    const step = voltage ? 500 : 5;
    const max = Math.max(step, Math.ceil(Math.max(...series) * 1.08 / step) * step);
    draw(series, max);
  }

  function draw(series, max) {
    const canvas = el("chart");
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    const dpr = window.devicePixelRatio || 1;
    if (canvas.width !== Math.round(w * dpr)) canvas.width = Math.round(w * dpr);
    if (canvas.height !== Math.round(h * dpr)) canvas.height = Math.round(h * dpr);
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    const style = getComputedStyle(canvas);
    const accent = style.getPropertyValue("--link").trim();
    ctx.font = "12px system-ui";
    ctx.fillStyle = style.getPropertyValue("--muted");
    ctx.strokeStyle = style.getPropertyValue("--divider");
    ctx.lineWidth = 1;
    for (let i = 0; i <= 4; i++) {
      const y = 9 + (h - 18) * i / 4;
      if (i % 2 === 0) ctx.fillText(max * (4 - i) / 4, 0, y + 4);
      ctx.beginPath();
      ctx.moveTo(38, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
    const fill = ctx.createLinearGradient(0, 0, 0, h);
    fill.addColorStop(0, accent + "50");
    fill.addColorStop(1, accent + "00");
    ctx.lineWidth = 2.5;
    ctx.lineJoin = "round";
    ctx.strokeStyle = accent;
    let start, x, y;
    const base = recent.at(-1)[0] - 30000;
    function finish() {
      if (start === undefined) return;
      ctx.stroke();
      ctx.lineTo(x, h - 9);
      ctx.lineTo(start, h - 9);
      ctx.fillStyle = fill;
      ctx.fill();
      start = undefined;
    }
    series.forEach((v, i) => {
      if (v === null) return finish();
      if (i && recent[i][0] - recent[i - 1][0] > 750) finish();
      x = 38 + (w - 44) * (recent[i][0] - base) / 30000;
      y = h - 9 - (h - 18) * v / max;
      if (start === undefined) {
        start = x;
        ctx.beginPath();
        ctx.moveTo(x, y);
      } else ctx.lineTo(x, y);
    });
    finish();
    if (series.at(-1) !== null) {
      ctx.beginPath();
      ctx.arc(x, y, 4, 0, Math.PI * 2);
      ctx.fillStyle = accent;
      ctx.fill();
    }
  }

  function describe(row, info) {
    const duration = Math.floor(Math.max(0, row.end - row.start) / 1000);
    const clock = Math.floor(duration / 60) + ":" + String(duration % 60).padStart(2, "0");
    info.textContent = new Date(row.start).toLocaleString(document.documentElement.lang) + " · " + clock;
  }

  function updateTime() {
    if (store.current) describe(store.current, el("elapsed"));
  }

  async function download(rows) {
    try { await store.download(rows.map(row => ({ ...row })), pressure); }
    catch { el("warning").textContent = "Export failed. Try downloading one session at a time."; }
  }

  function history() {
    el("sessions").replaceChildren();
    el("download").disabled = !store.sessions.size;
    el("empty").hidden = !!store.sessions.size;
    for (const row of [...store.sessions.values()].sort((a, b) => b.start - a.start)) {
      const item = document.createElement("li");
      item.className = "split";
      const title = document.createElement("div");
      title.textContent = row.source === "device" ? "Bluetooth · " + row.name : simName;
      const info = document.createElement("small");
      describe(row, info);
      title.append(info);
      const save = document.createElement("button");
      save.textContent = "ZIP ↓";
      save.onclick = () => download([row]);
      const remove = document.createElement("button");
      remove.textContent = "Delete";
      if (row === store.current) {
        info.id = "elapsed";
        remove.disabled = true;
      }
      remove.onclick = async () => {
        if (!confirm(zh() ? "删除本次记录？" : "Delete this recording?")) return;
        try { await store.remove(row.id); history(); }
        catch { el("warning").textContent = "Could not delete this recording."; }
      };
      item.append(title, save, remove);
      el("sessions").append(item);
    }
  }

  for (let i = 0; i < 8; i++) {
    const button = document.createElement("button");
    button.innerHTML = "<b>C" + i + "</b><i></i><span></span>";
    button.onclick = () => { selected = i; render(); };
    points.push(button);
    el("points").append(button);
  }
  units.forEach((button, i) => {
    button.onclick = () => {
      voltage = !!i;
      units.forEach(b => b.setAttribute("aria-pressed", b === button));
      render();
    };
  });
  el("connect").onclick = connect;
  el("stop").onclick = () => stop();
  for (const button of document.querySelectorAll(".simulate")) button.onclick = simulate;
  el("download").onclick = () => download([...store.sessions.values()]);
  el("language").addEventListener("click", history);
  el("theme").addEventListener("click", render);
  new ResizeObserver(render).observe(el("chart"));
  window.addEventListener("pagehide", () => stop());
  store.ready.then(history);
  stop();
})();
