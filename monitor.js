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
  const channel = i => String(i + 1).padStart(2, "0");
  const zh = () => document.documentElement.lang === "zh-CN";
  const tr = (en, cn) => zh() ? cn : en;
  let review, syncState;
  const supported = window.isSecureContext && navigator.bluetooth?.requestDevice;
  const unsupported = "Bluetooth is unavailable here. Open the HTTPS site in a compatible browser such as Chrome on Android or desktop.";
  const lost = "Reader disconnected. Reconnect or try a simulated device.";
  const failed = "No valid reader connected. Check Bluetooth and choose a nearby PerfuBand reader.";
  const simName = "Simulated device";
  const label = device => device.source === "simulated" ? simName : device.name;
  const units = [...el("units").children];
  const fullScale = 154.8;
  let liveMulti = false, reviewMulti = false;
  // FSR signal wires 01–08, in connector order. Adjust contrast for each background.
  const wires = {
    dark:  ["#ff903d", "#f5cf39", "#37d68b", "#2bcddb", "#539bff", "#b084ff", "#ff70ad", "#b5bcc7"],
    light: ["#d55c0a", "#ac8500", "#06875c", "#008c9d", "#295cce", "#8459be", "#ce347b", "#515863"],
  };
  const channels = wires.dark.map((_, i) => i);
  const wire = i => wires[document.documentElement.dataset.theme][i];
  const legend = [];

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
    return fullScale;
  }

  // C major, one pitch per physical pad, independent of chart selection and units.
  const notes = [
    ["C4", 261.626], ["D4", 293.665], ["E4", 329.628], ["F4", 349.228],
    ["G4", 391.995], ["A4", 440], ["B4", 493.883], ["C5", 523.251],
  ];
  const tones = el("tones"), preview = el("preview-tones");
  const voices = new Map();
  const noteGain = .30;
  let audio, previewWave, tonesEnabled = true;

  function endPreview() {
    if (previewWave) {
      previewWave.onended = null;
      previewWave.stop();
      previewWave = null;
    }
    preview.disabled = !tonesEnabled;
  }

  function closeAudio() {
    endPreview();
    voices.clear();
    const old = audio;
    audio = null;
    if (old && old.state !== "closed") old.close().catch(() => {});
  }

  function setTones(enabled, failed = false) {
    tonesEnabled = enabled;
    tones.setAttribute("aria-checked", enabled);
    el("audio-status").hidden = !failed;
    preview.disabled = !enabled;
    if (enabled) {
      openAudio();
      if (active) syncVoices(active.full);
    } else closeAudio();
  }

  // Unlock audio in the connect/simulate click, before awaiting the BLE picker.
  // A sound failure must never interrupt the reader or its recording.
  function openAudio() {
    if (!tonesEnabled) return;
    try {
      const Audio = window.AudioContext || window.webkitAudioContext;
      const ctx = audio = new Audio();
      if (ctx.state !== "running") ctx.resume().catch(() => {
        if (audio === ctx) setTones(false, true);
      });
    } catch {
      setTones(false, true);
    }
  }

  function startNote(i, level, duration) {
    const wave = audio.createOscillator(), gain = audio.createGain();
    const t = audio.currentTime;
    wave.frequency.value = notes[i][1];
    gain.gain.setValueAtTime(0, t);
    gain.gain.setTargetAtTime(level, t, .005);
    wave.connect(gain).connect(audio.destination);
    wave.start(t);
    if (duration) {
      gain.gain.setTargetAtTime(0, t + duration - .05, .006);
      wave.stop(t + duration);
    }
    return { wave, gain };
  }

  function syncVoices(full) {
    if (!audio) return;
    try {
      const count = full.filter(Boolean).length;
      if (count && previewWave) endPreview();
      preview.disabled = !!previewWave || count > 0;
      // Keep the mixed peak below full scale even when all eight pads sound.
      const level = Math.min(noteGain, .9 / Math.max(1, count));
      const t = audio.currentTime;
      full.forEach((held, i) => {
        const voice = voices.get(i);
        if (voice) {
          voice.gain.gain.setTargetAtTime(held ? level : 0, t, .005);
          if (!held) {
            voice.wave.stop(t + .04);
            voices.delete(i);
          }
        } else if (held) {
          voices.set(i, startNote(i, level));
        }
      });
    } catch {
      setTones(false, true);
    }
  }

  try {
    if (localStorage.getItem("pb.tones") === "off") setTones(false);
  } catch {}
  tones.onclick = () => {
    setTones(!tonesEnabled);
    try { localStorage.setItem("pb.tones", tonesEnabled ? "on" : "off"); } catch {}
  };
  preview.onclick = () => {
    preview.disabled = true;
    let i = 0;
    function next() {
      previewWave = null;
      if (i === notes.length || !audio) return endPreview();
      try {
        previewWave = startNote(i++, noteGain, .3).wave;
        previewWave.onended = next;
      } catch {
        setTones(false, true);
      }
    }
    next();
  };

  function checkLevels(session, readings) {
    // Only a change in held pads updates the mix. Repeated frames sustain the same voices.
    const full = readings.map(mv => mv !== null && pressure(mv) >= fullScale);
    if (full.every((held, i) => held === session.full[i])) return;
    session.full = full;
    full.forEach((held, i) => points[i].classList.toggle("full-scale", held));
    syncVoices(full);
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
    closeAudio();
    clearInterval(historyTimer);
    if (previous) {
      previous.sync?.close();
      clearInterval(previous.timer);
      clearTimeout(previous.timeout);
      previous.device?.removeEventListener("gattserverdisconnected", previous.disconnected);
      previous.signal?.removeEventListener("characteristicvaluechanged", previous.receive);
      previous.device?.gatt.disconnect();
      store.finish();
      history();
    }
    recent.length = 0;
    syncState = null;
    el("sync-status").hidden = true;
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
    checkLevels(session, row[3]);
    if (!recent.length) history();
    if (row[3][selected] == null)
      selected = row[3].findIndex(v => v !== null);
    recent.push(row);
    while (recent.length > 350 || recent[0][0] < row[0] - 30000) recent.shift();
    render();
  }

  async function connect() {
    stop();
    openAudio();
    const session = active = { source: "device", full: [] };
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
      if (active === session) {
        session.sync = new MinuteSync(primary, store, session.name, (state, n, total) => {
          if (active !== session) return;
          syncState = { state, n, total };
          showSync();
          if (state !== "sync" || n % 512 === 0) history();
        });
      }
    } catch {
      if (active === session) stop(failed);
    }
  }

  function showSync() {
    if (!syncState) return;
    const { state, n, total } = syncState;
    const status = el("sync-status");
    status.hidden = false;
    status.textContent = state === "paused"
      ? tr("Minute log unavailable. Check firmware and browser storage, then reconnect.", "分钟记录同步暂停，请检查固件和浏览器存储后重连。")
      : state === "sync"
        ? tr("Syncing minute log · ", "正在同步分钟记录 · ") + n + " / " + total
        : tr("Minute log synced · On reader ", "分钟记录已同步 · 设备内共 ") + n + tr(" samples", " 条");
  }

  function simulate() {
    stop();
    openAudio();
    const session = active = { source: "simulated", name: simName, full: [] };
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
    set(el("point"), selected < 0 ? "—" : channel(selected));
    set(el("current"), format(values[selected] ?? null));
    set(el("unit"), voltage ? "mV" : "kPa");
    points.forEach((button, i) => {
      button.disabled = values[i] === null;
      button.setAttribute("aria-pressed", i === selected);
      button.classList.toggle("idle", values[i] === null);
      set(button.lastElementChild, format(values[i]));
      button.style.setProperty("--amount", 100 * (values[i] || 0) / (voltage ? 3300 : fullScale) + "%");
    });
    el("point").parentElement.style.setProperty("--wire", wire(selected) || "transparent");
    draw(buildPlot(recent, selected, voltage, liveMulti), selected);
  }

  function buildPlot(rows, focus, mv, multi) {
    const step = mv ? 500 : 5;
    let peak = 0;
    const lines = (multi ? channels : [focus]).map(id => {
      let valid = false;
      const samples = rows.map(row => {
        const raw = row[3][id];
        if (raw == null) return null;
        valid = true;
        const v = mv ? raw : pressure(raw);
        if (v > peak) peak = v;
        return v;
      });
      return { id, samples, valid };
    });
    return { lines, multi, max: Math.max(step, Math.ceil(peak * 1.08 / step) * step) };
  }

  function draw(plot, focus, past = false) {
    const canvas = el(past ? "past" : "chart");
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
    const rows = past ? review.rows : recent;
    const base = past ? rows[0][0] : rows.at(-1)[0] - 30000;
    const duration = Math.max(1, rows.at(-1)[0] - base);
    const gap = past && review.meta.source === "minute" ? 90000 : 750;
    const xpos = i => 38 + (w - 44) * (rows[i][0] - base) / duration;
    const ypos = v => h - 9 - (h - 18) * v / plot.max;
    const color = id => plot.multi ? wire(id) : accent;
    const lines = plot.lines.filter(line => line.valid);
    // Paint the focused trace last so coincident readings stay identifiable.
    lines.sort((a, b) => Number(a.id === focus) - Number(b.id === focus));

    function paint(surface) {
      surface.font = "12px system-ui";
      surface.fillStyle = style.getPropertyValue("--muted");
      surface.strokeStyle = style.getPropertyValue("--divider");
      surface.lineWidth = 1;
      for (let i = 0; i <= 4; i++) {
        const y = 9 + (h - 18) * i / 4;
        if (i % 2 === 0) surface.fillText(plot.max * (4 - i) / 4, 0, y + 4);
        surface.beginPath();
        surface.moveTo(38, y);
        surface.lineTo(w, y);
        surface.stroke();
      }
      surface.lineJoin = "round";
      surface.lineCap = "round";
      for (const { id, samples } of lines) {
        surface.strokeStyle = color(id);
        surface.lineWidth = !plot.multi || id === focus ? 2.7 : 1.6;
        if (!plot.multi) {
          const fill = surface.createLinearGradient(0, 0, 0, h);
          fill.addColorStop(0, accent + "50");
          fill.addColorStop(1, accent + "00");
          surface.fillStyle = fill;
        }
        let start, x, y;
        function finish() {
          if (start === undefined) return;
          if (x === start) surface.lineTo(x + .8, y);
          surface.stroke();
          if (!plot.multi) {
            surface.lineTo(x, h - 9);
            surface.lineTo(start, h - 9);
            surface.fill();
          }
          start = undefined;
        }
        samples.forEach((v, i) => {
          if (v === null) return finish();
          if (i && rows[i][0] - rows[i - 1][0] > gap) finish();
          x = xpos(i);
          y = ypos(v);
          if (start === undefined) {
            start = x;
            surface.beginPath();
            surface.moveTo(x, y);
          } else surface.lineTo(x, y);
        });
        finish();
      }
    }

    const marker = past ? Number(el("scrub").value) : rows.length - 1;
    if (past) {
      // Scrubbing moves the cursor and dots without retracing months of minute samples.
      const key = [w, h, dpr, focus, document.documentElement.dataset.theme].join("/");
      if (plot.layerKey !== key) {
        const layer = document.createElement("canvas");
        layer.width = canvas.width;
        layer.height = canvas.height;
        const surface = layer.getContext("2d");
        surface.scale(dpr, dpr);
        paint(surface);
        plot.layer = layer;
        plot.layerKey = key;
      }
      ctx.drawImage(plot.layer, 0, 0, w, h);
      ctx.beginPath();
      ctx.lineWidth = 1;
      ctx.strokeStyle = style.getPropertyValue("--muted");
      ctx.moveTo(xpos(marker), 9);
      ctx.lineTo(xpos(marker), h - 9);
      ctx.stroke();
    } else paint(ctx);

    for (const { id, samples } of lines) {
      if (samples[marker] === null) continue;
      ctx.beginPath();
      ctx.arc(xpos(marker), ypos(samples[marker]), id === focus ? 4 : 3, 0, Math.PI * 2);
      ctx.fillStyle = color(id);
      ctx.fill();
    }
  }

  function describe(row, info) {
    if (row.source === "minute") {
      const day = row.unknown ? tr("Clock unset · Boot time", "未校时 · 开机后") :
        new Date(row.start).toLocaleDateString(document.documentElement.lang);
      info.textContent = day + " · " + clockLabel(row, row.start) + " – " +
        clockLabel(row, row.end) + " · " + row.count + tr(" samples", " 条");
      return;
    }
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

  function titleFor(row) {
    if (row.source === "minute") return tr("Minute averages · ", "分钟均值 · ") + row.name;
    return row.source === "device" ? "Bluetooth · " + row.name : simName;
  }

  function history() {
    el("sessions").replaceChildren();
    el("download").disabled = !store.sessions.size;
    el("empty").hidden = !!store.sessions.size;
    for (const row of [...store.sessions.values()].sort((a, b) => b.start - a.start)) {
      const item = document.createElement("li");
      item.className = "split";
      const title = document.createElement("div");
      title.textContent = titleFor(row);
      const info = document.createElement("small");
      describe(row, info);
      title.append(info);
      const plot = document.createElement("button");
      plot.textContent = "View curve";
      plot.onclick = () => openReview(row);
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
        try {
          await store.remove(row.id);
          if (review?.meta.id === row.id) closeReview();
          history();
        }
        catch { el("warning").textContent = "Could not delete this recording."; }
      };
      item.append(title, plot, save, remove);
      el("sessions").append(item);
    }
  }

  function clockLabel(meta, ms) {
    if (meta.unknown) return "+" + Math.floor(ms/3600000) + ":" +
      String(Math.floor(ms/60000)%60).padStart(2, "0");
    return new Date(ms).toTimeString().slice(0, 8);
  }

  function closeReview() {
    review = null;
    el("review").hidden = true;
  }

  async function openReview(row) {
    try {
      const meta = { ...row };
      const rows = (await store.batches(row.id)).flatMap(batch => batch.rows).slice(0, meta.count);
      if (!rows.length) throw Error("Missing record");
      review = { meta, rows };
      const first = rows.find(r => r[2]);
      el("review-point").selectedIndex = first ? first[3].findIndex(mv => mv !== null) : 0;
      const scrub = el("scrub");
      scrub.max = rows.length - 1;
      scrub.value = rows.length - 1;
      scrub.disabled = rows.length === 1;
      el("review").hidden = false;
      drawReview();
      el("review").scrollIntoView({ block: "start" });
    } catch {
      el("warning").textContent = tr("Unable to load the recording.", "无法加载记录。");
    }
  }

  function drawReview() {
    if (!review) return;
    const { meta, rows } = review;
    const i = el("review-point").selectedIndex;
    const mv = el("review-unit").selectedIndex === 1;
    const index = Number(el("scrub").value);
    if (!review.plot || review.plot.multi !== reviewMulti || review.mv !== mv || (!reviewMulti && review.i !== i)) {
      review.plot = buildPlot(rows, i, mv, reviewMulti);
      review.mv = mv;
      review.i = i;
    }
    const { plot } = review;
    const current = plot.lines[reviewMulti ? i : 0];
    const reading = v => v === null ? "N/A" : v.toFixed(mv ? 0 : 1);
    set(el("review-name"), titleFor(meta));
    describe(meta, el("review-meta"));
    el("review-point").hidden = el("review-value").hidden = reviewMulti;
    el("review-legend").hidden = !reviewMulti;
    if (reviewMulti) {
      plot.lines.forEach(({ id, samples, valid }) => {
        const button = legend[id];
        button.disabled = !valid;
        button.setAttribute("aria-pressed", id === i);
        set(button.lastElementChild, reading(samples[index]));
      });
    } else {
      const v = current.samples[index];
      set(el("review-value"), v === null ? "N/A" : reading(v) + (mv ? " mV" : " kPa"));
    }
    set(el("begin"), clockLabel(meta, rows[0][0]));
    set(el("until"), clockLabel(meta, rows.at(-1)[0]));
    set(el("moment"), clockLabel(meta, rows[index][0]));
    set(el("position"), plot.lines.some(line => line.valid) ? (index + 1) + " / " + rows.length :
      tr("No readings at this point", "此测点没有有效读数"));
    draw(plot, i, true);
  }

  el("dismiss").onclick = closeReview;
  el("review-unit").onchange = el("review-point").onchange = el("scrub").oninput = drawReview;
  el("past").onclick = e => {
    if (!review) return;
    const rows = review.rows;
    const f = (e.offsetX - 38) / Math.max(1, e.currentTarget.clientWidth - 44);
    const t = rows[0][0] + f * (rows.at(-1)[0] - rows[0][0]);
    let lo = 0, hi = rows.length - 1;
    while (lo < hi) {
      const mid = Math.floor((lo + hi) / 2);
      if (rows[mid][0] < t) lo = mid + 1;
      else hi = mid;
    }
    el("scrub").value = lo && t - rows[lo-1][0] < rows[lo][0] - t ? lo - 1 : lo;
    drawReview();
  };
  new ResizeObserver(drawReview).observe(el("past"));

  for (let i = 0; i < 8; i++) {
    el("review-point").add(new Option(channel(i)));
    const key = document.createElement("button");
    key.innerHTML = "<b>" + channel(i) + "</b><span></span>";
    key.onclick = () => {
      el("review-point").selectedIndex = i;
      drawReview();
    };
    legend.push(key);
    el("review-legend").append(key);
    const button = document.createElement("button");
    button.innerHTML = "<b>" + channel(i) + " <small>" + notes[i][0] + "</small></b><i></i><span></span>";
    button.onclick = () => { selected = i; render(); };
    points.push(button);
    el("points").append(button);
  }
  function updateColors() {
    channels.forEach(i => {
      points[i].style.setProperty("--wire", wire(i));
      legend[i].style.setProperty("--wire", wire(i));
    });
  }
  updateColors();
  function bindMode(id, apply) {
    const buttons = [...el(id).children];
    buttons.forEach((button, index) => {
      button.onclick = () => {
        buttons.forEach(b => b.setAttribute("aria-pressed", b === button));
        apply(index === 1);
      };
    });
  }
  bindMode("live-mode", multi => {
    liveMulti = multi;
    el("live").classList.toggle("multi", multi);
    el("chart").setAttribute("aria-label", multi ?
      "All channels over the last 30 seconds" : "Selected point over the last 30 seconds");
    render();
  });
  bindMode("review-mode", multi => {
    reviewMulti = multi;
    drawReview();
  });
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
  el("language").addEventListener("click", () => { history(); drawReview(); showSync(); });
  el("theme").addEventListener("click", () => { updateColors(); render(); drawReview(); });
  new ResizeObserver(render).observe(el("chart"));
  window.addEventListener("pagehide", () => stop());
  store.ready.then(history);
  stop();
})();
