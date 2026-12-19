"use strict";
Object.assign(translations, {
  "PerfuBand — Download Center": "PerfuBand — 下载中心",
  "Download PerfuBand manuals in English or Chinese and the original ESP32-S3 firmware.":
    "下载 PerfuBand 中英文手册和 ESP32-S3 原版应用固件。",
  "Download Center": "下载中心",
  "Firmware ↓": "原固件 ↓",
  "Manual language": "手册语言",
  "Print color": "印刷颜色",
  "PDF format": "PDF 版式",
  "Color": "彩色",
  "Black & white": "黑白",
  "A5 reading": "A5 阅读版",
  "A4 booklet": "A4 打印版",
  "Print at 100% on landscape A4, double-sided. Flip on the short edge, then nest and fold the sheets.":
    "文件已拼版。请按 100% 原始大小，用 A4 纸横向双面打印，沿短边翻转，再依次套叠对折。",
  "Quick Start Guide": "快速入门指南",
  "User Manual": "使用说明书",
  "Technical Manual": "技术手册",
  "Connect the strip and take your first reading.": "连接传感条，完成第一次测量。",
  "Use the controls, connect over Bluetooth and export sessions.": "了解按键操作、蓝牙连接与记录导出。",
  "Trace the wiring, decode Bluetooth data and build the firmware.": "查阅硬件接线、蓝牙协议与固件编译步骤。",
  "Download PDF": "下载 PDF",
  "8 pages": "8 页", "16 pages": "16 页", "24 pages": "24 页",
  "2 sheets": "2 张纸", "4 sheets": "4 张纸", "6 sheets": "6 张纸",
  "Original firmware": "原版固件",
  "For the ESP32-S3 reader running MicroPython 1.25. The ZIP includes the source, precompiled module and startup file.":
    "适用于已安装 MicroPython 1.25 的 ESP32-S3 读出器。压缩包包含应用源码、预编译模块和开机启动文件。",
  "Download ZIP · 44 KB": "下载 ZIP · 44 KB",
  "GitHub repository ↗": "GitHub 仓库 ↗",
});

(() => {
  const form = document.querySelector("#editions");
  const books = document.querySelectorAll(".shelf article");
  // Bytes per edition, in shelf order. Only the selected covers are loaded.
  const sizes = {
    "EN-Color-A5": [2456160, 5295009, 5322294],
    "EN-BW-A5": [154555, 426112, 452505],
    "ZH-Color-A5": [2520625, 5388839, 5452333],
    "ZH-BW-A5": [218876, 519829, 582480],
    "EN-Color-A4-Booklet": [2451516, 5287484, 5302204],
    "EN-BW-A4-Booklet": [149941, 418619, 432417],
    "ZH-Color-A4-Booklet": [2516430, 5382275, 5433338],
    "ZH-BW-A4-Booklet": [214711, 513297, 563481],
  };
  function refresh() {
    const { edition, ink, paper } = form.elements;
    const variant = edition.value + "-" + ink.value;
    const print = paper.value === "A4-Booklet";
    const bytes = sizes[variant + "-" + paper.value];
    document.querySelector("#printing").hidden = !print;
    books.forEach((book, i) => {
      const stem = "assets/manuals/v0.2/" + book.dataset.stem + "-" + variant;
      const link = book.querySelector("a");
      const img = book.querySelector("img");
      const cover = stem + "-A5.png";
      if (img.getAttribute("src") !== cover) img.src = cover;
      link.href = stem + "-" + paper.value + ".pdf";
      link.hreflang = edition.value === "ZH" ? "zh-CN" : "en";
      book.querySelector("[data-length]").textContent = print ? (i+1)*2+" sheets" : (i+1)*8+" pages";
      book.querySelector("[data-size]").textContent = (bytes[i] / 1e6).toFixed(2) + " MB";
    });
  }
  // Follow the site's language until the reader chooses a document language.
  let custom = false;
  function followLanguage() {
    if (custom) return;
    form.elements.edition.value = document.documentElement.lang === "zh-CN" ? "ZH" : "EN";
    refresh();
  }
  form.addEventListener("change", (event) => {
    if (event.target.name === "edition") custom = true;
    refresh();
  });
  new MutationObserver(followLanguage).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  followLanguage();
  window.addEventListener("pageshow", refresh);
})();
