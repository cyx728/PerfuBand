"use strict";
// One metadata row per session plus append-only batches keyed by [session, first frame index].
class Recordings {
  constructor(onError) {
    this.sessions = new Map();
    this.unsaved = new Map();
    this.onError = onError;
    this.ready = this.open().catch(() => this.onError());
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) this.flush();
    });
  }

  async open() {
    const request = indexedDB.open("perfuband-monitor", 2);
    request.onupgradeneeded = event => {
      if (event.oldVersion < 1) {
        request.result.createObjectStore("sessions", { keyPath: "id" });
        request.result.createObjectStore("frames");
      }
      request.result.createObjectStore("cursors");
    };
    request.onblocked = this.onError;
    this.db = await this.result(request);
    this.db.onversionchange = () => this.db.close();
    const rows = await this.result(this.db.transaction("sessions").objectStore("sessions").getAll());
    for (const row of rows) this.sessions.set(row.id, row);
  }

  result(request) {
    return new Promise((resolve, reject) => {
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  start(source, name) {
    const start = Date.now();
    const id = start + "-" + Math.random().toString(36).slice(2, 9);
    this.current = { id, source, name, start, end: start, count: 0 };
    this.sessions.set(id, this.current);
    this.batch = [];
  }

  append(row) {
    this.current.count++;
    this.current.end = row[0];
    this.batch.push(row);
    if (this.batch.length >= 10) this.flush();
  }

  flush() {
    if (!this.batch?.length) return;
    const rows = this.batch;
    this.batch = [];
    const session = this.current;
    const first = session.count - rows.length;
    const fallback = () => {
      if (!this.unsaved.has(session.id)) this.unsaved.set(session.id, []);
      this.unsaved.get(session.id).push({ first, rows });
      this.onError();
    };
    if (!this.db || this.unsaved.has(session.id)) return fallback();
    try {
      const tx = this.db.transaction(["sessions", "frames"], "readwrite");
      tx.onabort = fallback;
      tx.objectStore("sessions").put(session);
      tx.objectStore("frames").put({ first, rows }, [session.id, first]);
    } catch {
      fallback();
    }
  }

  finish() {
    this.flush();
    this.current = null;
  }

  range(id) {
    return IDBKeyRange.bound([id, 0], [id, Infinity]);
  }

  async cursor(reader) {
    await this.ready;
    if (!this.db) throw Error("No storage");
    return (await this.result(this.db.transaction("cursors").objectStore("cursors").get(reader))) || 0;
  }

  // Commit the imported frames and the next unread index in one transaction.
  async importMinutes(reader, name, frames, bootFirst, epoch) {
    const tx = this.db.transaction(["sessions", "frames", "cursors"], "readwrite");
    const done = new Promise((resolve, reject) => {
      tx.oncomplete = resolve;
      tx.onabort = () => reject(tx.error);
    });
    const cursors = tx.objectStore("cursors");
    const previous = await this.result(cursors.get(reader)) || 0;
    const groups = new Map();
    for (const [index, stamp, mask, mv] of frames) {
      if (index < previous) continue;
      const relative = stamp < 0x40000000;
      const unknown = relative && index < bootFirst;
      const seconds = relative ? (stamp & 262143) * 60 : stamp;
      const time = 1000 * (seconds + (relative && !unknown ? epoch : 0));
      const date = new Date(time - new Date(time).getTimezoneOffset() * 60000).toISOString().slice(0, 10);
      const key = unknown ? "boot-" + (index - (stamp & 262143) + 1) + "-" + Math.floor(seconds / 86400) : date;
      const id = reader + "-" + key;
      if (!groups.has(id)) groups.set(id, { unknown, rows: [] });
      groups.get(id).rows.push([time, index, mask, mv]);
    }
    const changed = [];
    const meta = tx.objectStore("sessions");
    for (const [id, { unknown, rows }] of groups) {
      const row = (await this.result(meta.get(id))) || {
        id, source: "minute", name, unknown, start: rows[0][0], count: 0,
      };
      const first = row.count;
      tx.objectStore("frames").put({ first, rows }, [id, first]);
      row.count += rows.length;
      row.end = rows.at(-1)[0];
      meta.put(row);
      changed.push(row);
    }
    cursors.put(Math.max(previous, frames.at(-1)[0] + 1), reader);
    await done;
    for (const row of changed) this.sessions.set(row.id, row);
  }

  async batches(id) {
    this.flush();
    const batches = this.db
      ? await this.result(this.db.transaction("frames").objectStore("frames").getAll(this.range(id)))
      : [];
    batches.push(...(this.unsaved.get(id) || []));
    return batches.sort((a, b) => a.first - b.first);
  }

  async remove(id) {
    if (id === this.current?.id) return;
    if (this.db) {
      const tx = this.db.transaction(["sessions", "frames"], "readwrite");
      tx.objectStore("sessions").delete(id);
      tx.objectStore("frames").delete(this.range(id));
      await new Promise((resolve, reject) => {
        tx.oncomplete = resolve;
        tx.onabort = reject;
      });
    }
    this.unsaved.delete(id);
    this.sessions.delete(id);
  }

  async download(sessions, pressure) {
    this.flush();
    const entries = [];
    const encoder = new TextEncoder();
    const header = ["utc", "source", "sequence", "active_mask"];
    for (let n = 1; n <= 8; n++) {
      const id = String(n).padStart(2, "0");
      header.push(id + "_mV", id + "_est_kPa");
    }
    for (const { id, source, count, unknown } of sessions) {
      const batches = await this.batches(id);
      const fields = unknown ? ["seconds_since_boot", ...header.slice(1)] : header;
      const parts = [encoder.encode(fields.join(",") + "\r\n")];
      let written = 0;
      for (const batch of batches) {
        let csv = "";
        for (const [time, sequence, mask, values] of batch.rows) {
          if (written >= count) break;
          const line = [unknown ? time / 1000 : new Date(time).toISOString(), source, sequence, mask];
          for (const mv of values) line.push(mv, mv === null ? "" : pressure(mv).toFixed(1));
          csv += line.join(",") + "\r\n";
          written++;
        }
        parts.push(encoder.encode(csv));
      }
      if (written !== count) throw new Error("Incomplete session");
      entries.push({ name: encoder.encode("PerfuBand-" + source + "-" + id + ".csv"), parts });
    }
    const link = document.createElement("a");
    link.href = URL.createObjectURL(zipSessions(entries));
    link.download = "PerfuBand-" + new Date().toISOString().slice(0, 10) + ".zip";
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 60000);
  }
}

// ZIP32, stored entries. Keep CSV chunks separate to avoid copying the full archive.
function zipSessions(entries) {
  const table = Uint32Array.from({ length: 256 }, (_, x) => {
    for (let i = 0; i < 8; i++) x = (x >>> 1) ^ ((x & 1) ? 0xedb88320 : 0);
    return x;
  });
  const files = [], directory = [];
  let offset = 0, directorySize = 0;
  for (const { name, parts } of entries) {
    let crc = -1, size = 0;
    for (const bytes of parts) {
      size += bytes.length;
      for (const byte of bytes) crc = (crc >>> 8) ^ table[(crc ^ byte) & 255];
    }
    const local = new DataView(new ArrayBuffer(30));
    local.setUint32(0, 0x04034b50, true);
    local.setUint16(4, 20, true);
    local.setUint16(12, 33, true); // DOS date 1980-01-01. UTC timestamps are in each row.
    local.setUint32(14, ~crc, true);
    local.setUint32(18, size, true);
    local.setUint32(22, size, true);
    local.setUint16(26, name.length, true);
    const central = new DataView(new ArrayBuffer(46));
    central.setUint32(0, 0x02014b50, true);
    central.setUint16(4, 20, true);
    new Uint8Array(central.buffer, 6, 26).set(new Uint8Array(local.buffer, 4));
    central.setUint32(42, offset, true);
    files.push(local, name, ...parts);
    directory.push(central, name);
    offset += 30 + name.length + size;
    directorySize += 46 + name.length;
  }
  if (entries.length >= 65535 || offset + directorySize >= 0xffffffff) throw new Error("ZIP32 limit");
  const end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x06054b50, true);
  end.setUint16(8, entries.length, true);
  end.setUint16(10, entries.length, true);
  end.setUint32(12, directorySize, true);
  end.setUint32(16, offset, true);
  return new Blob([...files, ...directory, end], { type: "application/zip" });
}
