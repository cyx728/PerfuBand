"use strict";
// Browser port of PerfuBand R4 v0.2 (PerfuBand-Firmware/test0.2.py).
// Inputs are simulated mV. All pressure and LED calculations use tenths of kPa.
const PerfuBandReader = (() => {
  const CURVE = [[102000,27],[69600,30],[50100,40],[36900,50],[21600,70],[15400,100],[11500,150],[8630,200],[7410,250],[6470,300],[5100,400],[4160,500],[3320,700],[2590,1000],[1880,1500],[1530,2000]];
  const FULL_P = 1548, SUPPLY_MV = 3300, HISTORY = 120, LIMIT = 20;
  const DETECT_MV = 120, FRAME_MS = 100;
  const RESCAN_MS = 3000, HOLD_MS = 750, DOUBLE_MS = 300, DEBOUNCE_MS = 20;
  const pad = i => String(i + 1).padStart(2, "0");
  function pressure10(mv) {
    if (mv == null) return null;
    if (mv < DETECT_MV) return 0;
    const r = Math.floor(6800 * (SUPPLY_MV - mv) / mv);
    if (r > CURVE[0][0]) return 0;
    for (let i = 1; i < CURVE.length; ++i) {
      const [r0, f0] = CURVE[i-1], [r1, f1] = CURVE[i];
      if (r >= r1) return Math.round((f0 + (f1 - f0) * (r0 - r) / (r0 - r1)) * .77414);
    }
    return FULL_P;
  }

  class Monitor {
    constructor() {
      this.focus = this.rotation = this.info = 0;
      this.pressure = true;
      this.plot = this.compare = this.overall = false;
      this.limit = LIMIT;
      // No radio or credentials from an actual board are used in the viewer.
      this.name = "PerfuBand-DEMO";
      this.password = "DEMO-ONLY";
      this.ip = "192.168.4.1";
      this.records = 0;
      this.range = null; // Auto-connect intact pads until the first manual rescan.
      this.flashAt = null;
      this.clearReadings();
    }
    clearReadings() {
      this.count = this.head = 0;
      this.mv = Array(8).fill(null);
      this.p = Array(8).fill(null);
      this.history = Array.from({length: 8}, () => Array(HISTORY).fill(null));
      this.updateLight();
    }
    // The model knows which pads are intact. Zero is an unloaded pad, null is absent.
    rescan(now) {
      this.info = this.range = 0;
      this.flashAt = now;
      this.clearReadings();
      this.onRescan?.();
    }
    led(now) {
      if (this.flashAt !== null) {
        const phase = Math.floor((now - this.flashAt) / 140);
        if (phase < 5) return phase % 2 ? [0,0,32] : [0,0,0];
        this.flashAt = null;
      }
      return this.rgb;
    }
    setStrip(values) {
      if (this.range !== null) {
        if (values.every(v => v == null)) this.range = null;
        else {
          const last = values.findLastIndex(v => v >= DETECT_MV);
          if (!this.range && last >= 0) this.focus = last;
          this.range = Math.max(this.range,last+1);
          values = values.map((v,i) => i < this.range ? v : null);
        }
      }
      this.mv = values;
      this.p = values.map(pressure10);
      this.count = values.filter(v => v != null).length;
      if (values[this.focus] == null) this.focus = Math.max(0, values.findIndex(v => v != null));
      this.updateLight();
    }
    pushHistory() {
      for (let i = 0; i < 8; ++i) this.history[i][this.head] = this.mv[i];
      this.head = (this.head + 1) % HISTORY;
    }
    event(key, action) {
      if (action === "info-key") {
        this.info = key === 2 && this.info ? 3 - this.info : 0;
        return;
      }
      if (!action || this.info) return;
      if (key === 1) {
        if (action === "tap") {
          if (this.count) {
            do { this.focus = (this.focus + 1) % 8; } while (this.mv[this.focus] == null);
          }
        }
        else if (action === "double") this.pressure = !this.pressure;
        else this.plot = !this.plot;
      } else if (action === "tap") this.compare = !this.compare;
      else if (action === "double") this.overall = !this.overall;
      else this.info = 1;
      this.updateLight();
    }
    updateLight() {
      let value = this.p[this.focus];
      if (this.overall) {
        const good = this.p.filter(v => v != null);
        value = !good.length ? null : this.compare ? Math.max(...good)
          : Math.round(good.reduce((s, v) => s + v, 0) / good.length);
      }
      this.level = value;
      if (value == null) {
        this.status = "NA"; this.rgb = [0, 0, 32];
      } else if (!this.compare) {
        const t = Math.round(value * 64 / FULL_P);
        this.status = "MAP"; this.rgb = [Math.min(32, t), Math.min(32, 64-t), 0];
      } else if (value >= this.limit*10) {
        this.status = "HI"; this.rgb = [32, 0, 0];
      } else if (value >= this.limit*9) {
        this.status = "NEAR"; this.rgb = [32, 32, 0];
      } else {
        this.status = "OK"; this.rgb = [0, 32, 0];
      }
    }
  }

  // DOM pointer events are clean edges. Hold a very short browser click for
  // one debounce interval so synthetic taps and keyboard activation also work.
  class Keys {
    constructor(monitor) {
      this.m = monitor;
      this.reset();
    }
    reset() {
      this.keys = [1, 2].map(id => ({id, down:false, held:false, pending:null}));
      this.chord = false;
      this.deadline = null;
    }
    tick(now) {
      const m = this.m;
      if (this.deadline !== null && now >= this.deadline) {
        this.deadline = null;
        m.rescan(now);
      }
      for (const a of this.keys) {
        if (m.info) a.pending = null;
        if (!a.down && a.pending !== null && now - a.pending > DOUBLE_MS) {
          a.pending = null;
          m.event(a.id, "tap");
        }
        if (a.down && !a.held && !m.info && now - a.start >= HOLD_MS) {
          a.held = true;
          m.event(a.id, "hold");
        }
      }
    }
    down(id, now) {
      this.tick(now);
      const a = this.keys[id-1];
      if (a.down) return;
      a.start = now;
      a.down = true;
      a.held = this.chord;
      a.second = a.pending !== null;
      a.pending = null;
      if (!this.chord && this.keys.every(k => k.down && !k.held)) {
        this.chord = true;
        this.deadline = now + RESCAN_MS;
        for (const k of this.keys) { k.held = true; k.pending = null; }
      }
    }
    up(id, now, cancelled = false) {
      const a = this.keys[id-1];
      if (!a.down) return;
      if (!cancelled) this.tick(now);
      a.down = false;
      if (this.chord) {
        if (!cancelled && this.deadline !== null) this.m.rotation = (this.m.rotation + 1) % 4;
        this.deadline = null;
        this.chord = this.keys.some(k => k.down);
        return;
      }
      if (cancelled || a.held) return;
      if (this.m.info) this.m.event(id, "info-key");
      else if (a.second) this.m.event(id, "double");
      else a.pending = Math.max(now, a.start + DEBOUNCE_MS);
    }
  }

  // Bitmap data from R4's local MicroPython font_petme128_8x8.h.
/*
 * This file is part of the MicroPython project, http://micropython.org/
 *
 * The MIT License (MIT)
 *
 * Copyright (c) 2013, 2014 Damien P. George
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in
 * all copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
 * THE SOFTWARE.
 */
  const FONT = atob("AAAAAAAAAAAAAABPTwAAAAAHBwAABwcAFH9/FBR/fxQAJC5razoSAABjMxgMZmMAADJ/TU13clAAAAAEBgMBAAAAHD5jQQAAAABBYz4cAAAIKj4cHD4qCAAICD4+CAgAAACA4GAAAAAACAgICAgIAAAAAGBgAAAAAEBgMBgMBgIAPn9JRX8+AABARH9/QEAAAGJzUUlPRgAAImNJSX82AAAYGBQWf38QACdnRUV9OQAAPn9JSXsyAAADA3l9BwMAADZ/SUl/NgAAJm9JSX8+AAAAACQkAAAAAACA5GQAAAAACBw2Y0FBAAAUFBQUFBQAAEFBYzYcCAAAAgNRWQ8GAAA+f0FNTy4AAHx+Cwt+fAAAf39JSX82AAA+f0FBYyIAAH9/QWM+HAAAf39JSUFBAAB/fwkJAQEAAD5/QUl7OgAAf38ICH9/AAAAQX9/QQAAACBgQX8/AQAAf38cNmNBAAB/f0BAQEAAAH9/BgwGf38Af38OHH9/AAA+f0FBfz4AAH9/CQkPBgAAHj8hYX9eAAB/fxk5b0YAACZvSUl7MgAAAQF/fwEBAAA/f0BAfz8AAB8/YGA/HwAAf38wGDB/fwBjdxwcd2MAAAcPeHgPBwAAYXFZTUdDAAAAf39BQQAAAAIGDBgwYEAAAEFBf38AAAAIDAYGDAgAwMDAwMDAwMAAAAEDBgQAAAAgdFRUfHgAAH9/RER8OAAAOHxERGwoAAA4fEREf38AADh8VFRcWAAACH5/CQMCAACYvKSk/HwAAH9/BAR8eAAAAAB9fQAAAABAwICA/X0AAH9/MDhsRAAAAEF/f0AAAAB8fBgwGHx8AHx8BAR8eAAAOHxERHw4AAD8/CQkPBgAABg8JCT8/AAAfHwEBAwIAABIXFRUdCAABAQ/f0RkIAAAPHxAQHw8AAAcPGBgPBwAABx8MBgwfBwARGw4OGxEAACcvKCg/HwAAERkdFxMRAAACAg+d0FBAAAAAP//AAAAAEFBdz4ICAAAAgMBAwIDAapVqlWqVapV");
  const BRAND = atob("AAAAAAAAAAAAAAAAgMDg8HA4ODhwcODggAAAAAAAAAAAAAAAAMDAwMDAwMCAAAAAAAAAAAAAAAAAAAAAAAAAAMDg4GBgAAAAAAAAAAAAAADAwMDAwMDAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADg4OAAAAAAAAAAAAAAAAAAAADA4ODweD4fz+P4fBwODhw8+fPvnzx48ODgwMAAAAAA////MDAwPx8PAPj8vjY2Prw4AP7+/gYGBgYG////BgYA/v7+AAD+/v4AAP///xgYGP/34wCA5OZ2Nr7+/AAA/v7+BAYO/vzgAPz8jgYGjP///wAAAAAAAAAAAAAAAAAAAAAYOBwcHg8HAwAAAAAAAAAAAQMHDx4cHBg4GAAAAAADAwMAAAAAAAAAAQEDAwMDAwAAAwMDAAAAAAADAwMAAAABAwMDAwMDAwAAAwMDAwMDAwMBAAADAwMDAQMDAAADAwMAAAADAwMAAQMDAwMBAwMDAAAAAAAAAAAA");
  const SMALL = {"0":"69996","1":"26227","2":"6914F","3":"E161E","4":"99F11","5":"F8E1E","6":"68E96","7":"F1244","8":"69696","9":"69F16",".":"00004","/":"12248","N":"9DB99","A":"69F99","H":"99F99","I":"72227","O":"69996","K":"9ACA9","R":"E9EA9","+":"04E40"};

  // Draw in logical coordinates. Project each lit pixel to the same 128x64
  // panel as OLED.send_page, including both 64x128 portrait layouts.
  class Frame {
    constructor(rotation = 0) {
      this.rotation = rotation;
      this.width = rotation % 2 ? 64 : 128;
      this.height = rotation % 2 ? 128 : 64;
      this.pixels = new Uint8Array(8192);
    }
    pixel(x, y, color = 1) {
      if (x < 0 || y < 0 || x >= this.width || y >= this.height) return;
      let i = y*128 + x;
      if (this.rotation === 1) i = x*128 + 127-y;
      if (this.rotation === 2) i = 8191-i;
      if (this.rotation === 3) i = (63-x)*128 + y;
      this.pixels[i] = color;
    }
    fill(x, y, width, height, color = 1) {
      for (let i = x; i < x+width; ++i)
        for (let j = y; j < y+height; ++j) this.pixel(i, j, color);
    }
    box(x, y, w, h) {
      this.fill(x,y,w,1); this.fill(x,y+h-1,w,1);
      this.fill(x,y,1,h); this.fill(x+w-1,y,1,h);
    }
    line(x, y, x2, y2, color = 1) {
      const dx = Math.abs(x2-x), dy = Math.abs(y2-y);
      const sx = x < x2 ? 1 : -1, sy = y < y2 ? 1 : -1;
      let error = dx-dy;
      while (true) {
        this.pixel(x, y, color);
        if (x === x2 && y === y2) break;
        const d = 2*error;
        if (d >= -dy) { error -= dy; x += sx; }
        if (d <= dx) { error += dx; y += sy; }
      }
    }
    text(s, x, y, color = 1) {
      for (const ch of s) {
        for (let i = 0; i < 8; ++i) {
          const col = FONT.charCodeAt((ch.charCodeAt(0)-32)*8 + i);
          for (let j = 0; j < 8; ++j) if (col & (1<<j)) this.pixel(x+i,y+j,color);
        }
        x += 8;
      }
    }
    small(s, x, y, color = 1) {
      for (const ch of s) {
        for (let j = 0; j < 5; ++j) {
          const row = parseInt(SMALL[ch][j], 16);
          for (let i = 0; i < 4; ++i) if (row & (8>>i)) this.pixel(x+i,y+j,color);
        }
        x += 5;
      }
    }
  }

  function reading(v, pressure) {
    if (v == null) return "N/A";
    return pressure ? (v/10).toFixed(1) + (v >= FULL_P ? "+" : "") : String(v);
  }
  function guide(f, tall) {
    f.text("NO PADS", tall ? 4 : 36, 1, 0);
    if (tall) {
      f.text("Connect", 4, 52);
      f.text("strip", 12, 64);
    } else f.text("Connect strip", 12, 32);
  }
  function info(f, m, tall) {
    const ble = m.info === 2;
    if (tall) {
      f.text(ble ? "BLE" : "WI-FI",ble ? 20 : 12,1,0);
      f.text(m.name.slice(0,8),0,16); f.text(m.name.slice(8),0,26);
      if (ble) {
        f.text("Ready",0,43); f.text("Log / 1m",0,64); f.text(String(m.records),0,76);
      } else {
        f.text("Password",0,42); f.text(m.password.slice(0,8),0,54); f.text(m.password.slice(8),0,64);
        f.text("IP",0,79); f.small(m.ip.slice(0,12),0,90); f.small(m.ip.slice(12),0,97);
      }
      f.fill(0,105,64,1); f.text("SW1 Exit",0,109); f.text(ble ? "SW2 WiFi" : "SW2 BLE",0,119);
    } else {
      f.text(ble ? "BLUETOOTH LE" : "LOCAL WI-FI",16,0,0);
      f.text(m.name,1,13);
      f.text(ble ? "Advertising" : "PW "+m.password,1,24);
      f.text(ble ? "Log "+m.records+" x 1m" : m.ip,1,35);
      f.text(ble ? "1 Exit  2 WiFi" : "1 Exit  2 BLE",1,53);
    }
  }
  const source = m => m.overall ? (m.compare ? "MAX" : "AVG") : "FOC";
  function header(f, m, tall) {
    const unit = m.pressure ? "kPa" : "mV";
    const mode = (m.compare ? "CMP " : "MAP ") + source(m);
    let flag = m.status === "NEAR" ? "NR" : m.status;
    if (tall) {
      f.text(pad(m.focus)+" "+unit,1,1,0); f.text(mode,4,12);
      f.small(m.count+"/8",1,122);
      if (flag !== "MAP") f.small(flag,63-flag.length*5,122);
      if (m.plot) {
        f.line(52,7,56,2,0); f.line(56,2,61,6,0);
      } else for (let j = 0; j < 3; ++j) f.fill(52,2+2*j,9-j*2,1,0);
    } else {
      if (m.plot) {
        f.line(1,6,4,2,0); f.line(4,2,7,5,0);
      } else [6,4,7].forEach((w,i) => f.fill(1,i*2+2,w,1,0));
      f.small(pad(m.focus),10,2,0);
      f.text(unit+" "+mode,22,0,0);
      if (flag === "MAP") flag = m.count+"/8";
      f.small(flag,128-5*flag.length,2,0);
    }
  }
  function bars(f, m, tall) {
    const maximum = m.pressure ? FULL_P : SUPPLY_MV;
    (m.pressure ? m.p : m.mv).forEach((v,i) => {
      const label = reading(v,m.pressure), mark = i === m.focus;
      if (tall) {
        const y = 23+12*i;
        if (mark) f.fill(0,y,14,9);
        f.small(pad(i),2,y+2,mark ? 0 : 1); f.text(label,64-8*label.length,y);
        if (v != null) {
          f.fill(12,y+9,Math.max(1,Math.round(51*v/maximum)),1);
          f.pixel(63,y+9);
        }
      } else {
        const y = 10+Math.floor(i*54/8);
        if (mark) f.fill(0,y,11,6);
        f.small(pad(i),1,y,mark ? 0 : 1); f.small(label,128-5*label.length,y);
        if (v == null) return;
        const w = Math.round(82*v/maximum);
        if (w) f.fill(13,y+(mark?0:1),w,mark?5:3);
        f.fill(13,y+1,1,3); f.fill(95,y+1,1,3);
      }
    });
  }
  function trace(f, m, tall) {
    const label = reading((m.pressure ? m.p : m.mv)[m.focus], m.pressure);
    const [left,bottom,height,step] = tall ? [3,117,71,2] : [6,61,38,1];
    if (tall) {
      f.text(label,32-label.length*4,26); f.text("12s",39,36);
    } else {
      f.text(pad(m.focus)+" "+label,2,12); f.text("12s",101,12);
    }
    f.fill(left-2,bottom-height,1,height+2);
    for (let x = left-1; x < left+HISTORY/step; x += 10/step) {
      f.pixel(x,bottom+2); f.pixel(x,bottom-Math.floor(height/2));
    }
    const history = m.history[m.focus];
    let prev = null, px;
    for (let j = 0; j < HISTORY; ++j) {
      const mv = history[(m.head+j)%HISTORY];
      if (mv == null) { prev = null; continue; }
      const rise = m.pressure ? pressure10(mv)*height/FULL_P : mv*height/SUPPLY_MV;
      const x = left+Math.floor(j/step), y = bottom-Math.floor(rise);
      if (prev == null) f.pixel(x,y);
      else f.line(px,prev,x,y);
      px = x; prev = y;
    }
    if (prev != null) f.fill(px-1,prev-1,3,3);
  }
  function frame(m, ms, boot = false) {
    const f = new Frame(boot ? 0 : m.rotation);
    if (boot) {
      for (let k = 0; k < BRAND.length; ++k) {
        for (let j = 0; j < 8; ++j)
          if (BRAND.charCodeAt(k) & (1<<j)) f.pixel(k%128,16+8*Math.floor(k/128)+j);
      }
      f.text("v 0.2",80,42);
    } else {
      const tall = !!(m.rotation & 1);
      f.fill(0,0,f.width,tall ? 10 : 9);
      if (m.info) info(f,m,tall);
      else if (!m.count) guide(f,tall);
      else {
        header(f,m,tall);
        if (m.plot) trace(f,m,tall);
        else bars(f,m,tall);
      }
    }
    return f.pixels;
  }
  return {Monitor, Keys, frame, pressure10, reading, source, FRAME_MS, HOLD_MS, DOUBLE_MS};
})();
