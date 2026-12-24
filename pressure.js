"use strict";
(() => {
  // Pad centres and tangent vectors projected by the R4 Blender camera at 2000 × 1200.
  const pads = [
    [452,631,42,-29,-8,-59], [612,549,54,-21,-7,-58],
    [802,493,61,-13,-5,-57], [1008,466,63,-4,-4,-57],
    [1215,470,61,6,-3,-58], [1408,504,55,15,-1,-59],
    [1571,568,44,24,0,-60], [1688,659,27,32,1,-62],
  ];
  // Illustrative relative loads only. The AFO example follows points 03 and 04.
  const [initialLoads, shiftedLoads] =
    [[.08,.35,.99,.62,.24,.08,.38,.15], [.21,.16,.45,.98,.68,.33,.12,.06]];
  const palette = [[25,104,255],[0,213,255],[21,232,160],[255,212,40],[255,56,38]];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const duration = 7000;

  class PressureMap extends HTMLElement {
    static observedAttributes = ["inert"];
    connectedCallback() {
      const interactive = this.classList.contains("brace-fit");
      const shell = interactive ? "afo-rear.webp" : "afo.webp?v=gloss3";
      this.innerHTML = `
        <div class="pressure-art">
          <img class="shell afo" src="assets/${shell}" alt="" decoding="async" fetchpriority="low" />
          <img class="curve" src="assets/curve-r4.webp?v=gloss3" alt="" decoding="async" fetchpriority="low" />
          <canvas class="heat" width="1400" height="420"></canvas>
        </div>
        <div class="pressure-switch">
          <span class="brace-label">Ankle-foot brace</span>
          ${interactive ? '<small class="pressure-hint">Slide along the strip to simulate pressure.</small>' : ""}
          <button type="button" class="playback"><svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <path class="pause" d="M4 2h3v12H4zM9 2h3v12H9z"/><path class="play" d="M4 2l10 6-10 6z"/>
          </svg></button>
        </div>
        <div class="pressure-key">
          <strong>Simulated pressure</strong><span>Low</span><i></i><span>High</span>
          <b><span>Peak</span> <output aria-live="off">03</output></b>
        </div>`;
      this.ctx = this.querySelector(".heat").getContext("2d");
      this.peak = this.querySelector("output");
      if (interactive) this.enablePreview(this.ctx.canvas);
      this.playback = this.querySelector(".playback");
      this.playback.onclick = () => this.setPaused(!this.paused);
      this.select();
      this.setPaused(reduced.matches);
      this.observer = new IntersectionObserver(([entry]) => {
        this.visible = entry.isIntersecting;
        this.refresh();
      });
      this.observer.observe(this);
      document.addEventListener("visibilitychange", this.refresh);
      reduced.addEventListener("change", this.syncMotion);
    }
    disconnectedCallback() {
      cancelAnimationFrame(this.frame);
      this.observer.disconnect();
      document.removeEventListener("visibilitychange", this.refresh);
      reduced.removeEventListener("change", this.syncMotion);
    }
    attributeChangedCallback() {
      if (this.inert) this.endPreview();
      this.refresh();
    }
    enablePreview(canvas) {
      canvas.tabIndex = 0;
      canvas.setAttribute("role", "slider");
      canvas.setAttribute("aria-label", "Simulated pressure peak");
      canvas.setAttribute("aria-valuemin", 1);
      canvas.setAttribute("aria-valuemax", pads.length);
      const follow = event => {
        if (!event.isPrimary || this.inert) return;
        // Local canvas coordinates follow the perspective transform of the strip.
        const x = event.offsetX / canvas.clientWidth * 2000;
        const nearest = pads.reduce((best, pad, i) =>
          Math.abs(pad[0] - x) < Math.abs(pads[best][0] - x) ? i : best, 0);
        this.preview(nearest);
      };
      canvas.onpointerdown = canvas.onpointermove = follow;
      canvas.onpointerleave = canvas.onpointercancel = () => this.endPreview();
      canvas.onpointerup = event => {
        if (event.pointerType !== "mouse") this.endPreview();
      };
      canvas.onblur = () => this.endPreview();
      canvas.onkeydown = event => {
        const current = Number(this.peak.value) - 1;
        const keys = { ArrowLeft: current - 1, ArrowDown: current - 1, ArrowRight: current + 1,
          ArrowUp: current + 1, Home: 0, End: pads.length - 1 };
        if (event.key === "Escape") return this.endPreview();
        if (!Object.hasOwn(keys, event.key)) return;
        event.preventDefault();
        this.preview(Math.max(0, Math.min(pads.length - 1, keys[event.key])));
      };
    }
    preview(index) {
      if (this.previewIndex === index) return;
      this.previewIndex = index;
      this.refresh();
      this.drawLoads(pads.map((_, i) => [1, .53, .22][Math.abs(i - index)] ?? .06));
    }
    endPreview() {
      if (this.previewIndex == null) return;
      this.previewIndex = null;
      this.drawLoads(this.values);
      this.refresh();
    }
    syncMotion = () => this.setPaused(reduced.matches);
    setPaused(value) {
      this.paused = value;
      this.playback.setAttribute("aria-label", value ? "Play pressure demo" : "Pause pressure demo");
      this.toggleAttribute("paused", value);
      this.refresh();
    }
    select(blend = false) {
      this.previous = blend ? this.values : null;

      this.dataset.model = "afo";
      this.elapsed = 0;
      this.paint();
    }
    refresh = () => {
      cancelAnimationFrame(this.frame);
      this.last = 0;
      if (this.visible && !this.paused && this.previewIndex == null && !this.inert && !document.hidden)
        this.frame = requestAnimationFrame(this.tick);
    };
    tick = (now) => {
      if (!this.last) this.last = now;
      if (now - this.last >= 1000 / 30 - 1) {
        this.elapsed += now - this.last;
        this.last = now;
        if (this.elapsed >= duration) this.select(true);
        else this.paint();
      }
      this.frame = requestAnimationFrame(this.tick);
    };
    paint() {
      const start = initialLoads, end = shiftedLoads;
      const t = this.elapsed / duration;
      const mix = (1 - Math.cos(Math.PI * Math.min(1, Math.max(0, (t - .16) / .64)))) / 2;
      const fade = (1 - Math.cos(Math.PI * Math.min(1, this.elapsed / 850))) / 2;
      const values = this.values = start.map((v, i) => {
        const pulse = .055 * Math.sin(6 * Math.PI * t - i * .6) * Math.sin(Math.PI * t);
        const value = Math.min(1, Math.max(0, v + (end[i] - v) * mix + pulse));
        return this.previous ? this.previous[i] * (1 - fade) + value * fade : value;
      });
      this.drawLoads(values);
    }
    drawLoads(values) {
      const c = this.ctx;
      const peak = values.indexOf(Math.max(...values));
      const label = String(peak + 1).padStart(2, "0");
      if (this.peak.value !== label) this.peak.value = label;
      if (c.canvas.tabIndex === 0 && c.canvas.getAttribute("aria-valuenow") !== String(peak + 1))
        c.canvas.setAttribute("aria-valuenow", peak + 1);
      c.clearRect(0, 0, 1400, 420);
      // Project a heat spot onto each pad. The space between pads is unsampled.
      pads.forEach(([x,y,ux,uy,vx,vy], i) => {
        const k = values[i] * (palette.length - 1);
        const a = Math.min(Math.floor(k), palette.length - 2);
        const rgb = palette[a].map((v,j) => Math.round(v + (palette[a+1][j] - v) * (k - a)));
        c.save();
        c.scale(.7, .7);
        c.transform(ux, uy, vx, vy, x, y - 300);
        const radius = 1.45 + values[i] * .22;
        const g = c.createRadialGradient(0,0,0,0,0,radius);
        for (const [at, alpha] of [[0,.98],[.45,.91],[.61,.7],[.76,.3],[1,0]])
          g.addColorStop(at, "rgba(" + rgb.join(",") + "," + alpha + ")");
        c.fillStyle = g;
        c.fillRect(-radius, -radius, 2*radius, 2*radius);
        if (i === peak) {
          c.beginPath();
          c.arc(0,0,1.06,0,2*Math.PI);
          c.lineWidth = .065;
          c.strokeStyle = "white";
          c.stroke();
        }
        c.restore();
      });
    }
  }
  customElements.define("pressure-map", PressureMap);

  // Retain the site's zoom dialog and keep its starting view in sync with the example.
  document.querySelectorAll("pressure-map + .expand").forEach(button => {
    button.onclick = () => {
      const source = button.previousElementSibling;
      source.inert = true;
      openSheet('<h2 class="sr" id="dialog-title">Fitting examples</h2><pressure-map></pressure-map>');
      const zoom = document.querySelector("dialog pressure-map");
      zoom.previous = source.previous;
      zoom.elapsed = source.elapsed;
      zoom.paint();
      zoom.setPaused(source.paused);
      zoom.closest("dialog").addEventListener("close", () => { source.inert = false; }, {once:true});
    };
  });
})();
