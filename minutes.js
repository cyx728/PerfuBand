"use strict";
// One read gives the immutable bounds for this pass. Each response notification
// fits the minimum BLE MTU, including its absolute record number.
class MinuteSync {
  constructor(primary, store, name, report) {
    Object.assign(this, { primary, store, name, report });
    this.run();
  }

  close() {
    this.closed = true;
    clearTimeout(this.timer);
    this.cancel?.();
  }

  async run() {
    try {
      if (!this.stream) {
        const stream = await this.primary.getCharacteristic("fca20003-1b68-4c28-a6ae-4dd2eb9335a1");
        this.control = await this.primary.getCharacteristic("fca20004-1b68-4c28-a6ae-4dd2eb9335a1");
        if (this.closed) return;
        await stream.startNotifications();
        this.stream = stream;
      }
      const view = await this.stream.readValue();
      if (this.closed) return;
      if (view.byteLength !== 20) throw Error("Invalid header");
      const [id, first, end, bootFirst, uptime] = [0,4,8,12,16].map(i => view.getUint32(i,true));
      if (first > end || end - first > 40320 || bootFirst > end) throw Error("Invalid log range");
      const reader = "pb-" + id.toString(16);
      const epoch = Math.floor(Date.now()/1000) - uptime;
      let cursor = Math.max(first, await this.store.cursor(reader));
      if (this.closed) return;
      const start = cursor;
      if (cursor >= end) await this.request(end, end, epoch);
      let attempts = 0;
      while (cursor < end && !this.closed) {
        this.report("sync", cursor - start, end - start);
        const frames = await this.block(cursor, Math.min(cursor + 64, end), epoch);
        if (this.closed) return;
        if (!frames.length) {
          if (++attempts >= 3) throw Error("Transfer timeout");
          continue;
        }
        attempts = 0;
        await this.store.importMinutes(reader, this.name, frames, bootFirst, epoch);
        cursor += frames.length;
      }
      if (this.closed) return;
      this.report("done", end - first);
      this.timer = setTimeout(() => this.run(), 60000);
    } catch (err) {
      if (this.closed) return;
      this.report("paused");
      if (err.name !== "NotFoundError") this.timer = setTimeout(() => this.run(), 15000);
    }
  }

  request(first, end, epoch) {
    const query = new DataView(new ArrayBuffer(12));
    [first,end,epoch].forEach((v,i) => query.setUint32(i*4,v,true));
    return this.control.writeValueWithResponse(query);
  }

  block(first, end, epoch) {
    return new Promise((resolve, reject) => {
      const rows = [];
      let timeout;
      const finish = err => {
        clearTimeout(timeout);
        this.stream.removeEventListener("characteristicvaluechanged", receive);
        this.cancel = null;
        if (err) reject(err);
        else resolve(rows);
      };
      const receive = e => {
        const v = e.target.value;
        if (v.byteLength !== 20 || v.getUint32(0,true) !== first + rows.length) return;
        const values = [];
        let mask = 0;
        for (let offset = 8; offset < 20; offset += 3) {
          const pair = v.getUint16(offset,true) + v.getUint8(offset + 2) * 65536;
          for (const mv of [pair & 4095, pair >>> 12]) {
            if (mv > 3300 && mv !== 4095) return finish(Error("Invalid minute data"));
            if (mv !== 4095) mask |= 1 << values.length;
            values.push(mv === 4095 ? null : mv);
          }
        }
        rows.push([first + rows.length, v.getUint32(4,true), mask, values]);
        if (first + rows.length === end) return finish();
        clearTimeout(timeout);
        timeout = setTimeout(() => finish(), 1800);
      };
      this.cancel = () => finish();
      this.stream.addEventListener("characteristicvaluechanged", receive);
      timeout = setTimeout(this.cancel, 3500);
      this.request(first,end,epoch).catch(finish);
    });
  }
}
