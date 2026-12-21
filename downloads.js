"use strict";
Object.assign(translations, {
  "PerfuBand — Download Center": "PerfuBand — 下载中心",
  "Download PerfuBand manuals in English or Chinese and the ESP32-S3 firmware.":
    "下载 PerfuBand 中英文手册和 ESP32-S3 应用固件。",
  "Download Center": "下载中心",
  "Firmware ↓": "固件 ↓",
  "Manual language": "手册语言",
  "Print color": "印刷颜色",
  "PDF format": "PDF 版式",
  "Color": "彩色",
  "Black & white": "黑白",
  "A5 reading": "A5 阅读版",
  "A4 booklet": "A4 打印版",
  "Print at 100% on landscape A4, double-sided. Flip on the short edge, then nest and fold the sheets.":
    "文件已拼版。请按 100% 原始大小，用 A4 纸横向双面打印，沿短边翻转，再依次套叠对折。",
  "Reader Assembly Guide": "读出器组装指南",
  "Brace Fitting Guide": "踝足支具安装指南",
  "Mount the reader on the side and curve the strip inside the liner.": "将读出器固定在支具侧面，沿内衬横向卷放传感条。",
  "Wire the reader, fit the case and check each pad.": "连接读出器电路、安装外壳并逐路检查。",
  "Quick Start Guide": "快速入门指南",
  "User Manual": "使用说明书",
  "Technical Manual": "技术手册",
  "Connect the strip and take your first reading.": "连接传感条，完成第一次测量。",
  "Use the controls, connect over Bluetooth and export sessions.": "了解按键操作、蓝牙连接与记录导出。",
  "Trace the wiring, decode Bluetooth data and build the firmware.": "查阅硬件接线、蓝牙协议与固件编译步骤。",
  "Download PDF": "下载 PDF",
  "Preview": "在线预览",
  "Open PDF to print": "打开 PDF 原件打印",
  "Open to print ↗": "打开原件打印 ↗",
  "Previous page": "上一页",
  "Next page": "下一页",
  "Page number": "页码",
  "Zoom out": "缩小",
  "Zoom in": "放大",
  "Fit page": "适合页面",
  "Loading preview…": "正在加载预览…",
  "Preview unavailable.": "暂时无法预览。",
  "Open PDF ↗": "打开 PDF 原件 ↗",
  "8 pages": "8 页", "16 pages": "16 页", "24 pages": "24 页",
  "2 sheets": "2 张纸", "4 sheets": "4 张纸", "6 sheets": "6 张纸",
  "Reader firmware": "读出器固件",
  "For ESP32-S3 with MicroPython 1.25. Tap both buttons to rotate, or hold both for 3 seconds to rescan. Includes source, compiled module and startup file.":
    "适用于已安装 MicroPython 1.25 的 ESP32-S3 读出器。双键短按旋转，长按 3 秒重新识别。压缩包包含源码、预编译模块和启动文件。",
  "Download ZIP · 46 KB": "下载 ZIP · 46 KB",
  "GitHub repository ↗": "GitHub 仓库 ↗",
});

(() => {
  const form = document.querySelector("#editions");
  const books = document.querySelectorAll(".shelf article");
  // Bytes per edition, in shelf order. Only the selected covers are loaded.
  const sizes = {
    "EN-Color-A5": [2437487, 5036833, 5064014, 6242080, 3157199],
    "EN-BW-A5": [156794, 430848, 457169, 2332627, 346924],
    "ZH-Color-A5": [2501868, 5131312, 5193709, 6300391, 3218461],
    "ZH-BW-A5": [221015, 525182, 586800, 2390802, 407992],
    "EN-Color-A4-Booklet": [2432843, 5029308, 5043962, 6238005, 3153130],
    "EN-BW-A4-Booklet": [152180, 423355, 437113, 2328568, 342851],
    "ZH-Color-A4-Booklet": [2497673, 5124748, 5174746, 6296828, 3214968],
    "ZH-BW-A4-Booklet": [216850, 518650, 567833, 2387255, 404495],
  };
  function refresh() {
    const { edition, ink, paper } = form.elements;
    const variant = edition.value + "-" + ink.value;
    const print = paper.value === "A4-Booklet";
    const bytes = sizes[variant + "-" + paper.value];
    document.querySelector("#printing").hidden = !print;
    books.forEach((book, i) => {
      const stem = "assets/manuals/v0.2/" + book.dataset.stem + "-" + variant;
      const link = book.querySelector(".book-action a");
      const img = book.querySelector("img");
      const cover = stem + "-A5.png?v=contour5";
      if (img.getAttribute("src") !== cover) img.src = cover;
      link.href = stem + "-" + paper.value + ".pdf?v=contour5";
      book.querySelector(".jacket").href = link.href;
      link.hreflang = edition.value === "ZH" ? "zh-CN" : "en";
      book.querySelector("[data-length]").textContent = print ? [2,4,6,2,2][i]+" sheets" : [8,16,24,8,8][i]+" pages";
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

(() => {
  const preview = $("#manual-preview");
  const stage = $(".manual-stage", preview);
  const status = $("#manual-status");
  const canvas = $("canvas", stage);
  const field = $("#manual-count input");
  const prev = $("#manual-prev");
  const next = $("#manual-next");
  const minus = $("#manual-minus");
  const plus = $("#manual-plus");
  const fit = $("#manual-fit");
  const zooms = [1, 1.25, 1.5, 2, 2.5, 3];
  for (const name of ["prev", "next", "minus", "plus"]) {
    $("#manual-" + name).innerHTML = icon(name);
  }

  let loading, pdf, rendering, page, zoom, revision = 0;
  function controls() {
    field.value = pdf ? page : "";
    field.disabled = !pdf;
    $("#manual-count span").textContent = pdf ? pdf.numPages : "–";
    prev.disabled = !pdf || page === 1;
    next.disabled = !pdf || page === pdf.numPages;
    fit.disabled = !pdf;
    minus.disabled = !pdf || zoom === 0;
    plus.disabled = !pdf || zoom === zooms.length - 1;
    fit.textContent = zooms[zoom] * 100 + "%";
  }

  function unavailable() {
    canvas.hidden = true;
    status.hidden = false;
    status.textContent = "Preview unavailable.";
    const link = $("#manual-print").cloneNode(false);
    link.removeAttribute("id");
    link.removeAttribute("aria-label");
    link.textContent = "Open PDF ↗";
    status.append(link);
  }

  // Ignore stale results if the reader turns a page, resizes or closes mid-render.
  async function draw() {
    if (!pdf || !preview.open) return;
    const current = ++revision;
    rendering?.cancel();
    controls();
    try {
      const sheet = await pdf.getPage(page);
      if (current !== revision) return;
      const size = sheet.getViewport({ scale: 1 });
      const inset = 2 * parseFloat(getComputedStyle(stage).paddingLeft);
      const scale = zooms[zoom] * Math.min(
        (stage.clientWidth - inset) / size.width,
        (stage.clientHeight - inset) / size.height
      );
      const width = Math.floor(size.width * scale);
      const height = Math.floor(size.height * scale);
      // Bound the backing store on high-DPI phones and large displays.
      const density = Math.min(Math.max(devicePixelRatio, 1.5), 3, 4096 / Math.max(width, height));
      const viewport = sheet.getViewport({ scale: scale * density });
      canvas.width = Math.floor(viewport.width);
      canvas.height = Math.floor(viewport.height);
      canvas.style.width = width + "px";
      canvas.style.height = height + "px";
      rendering = sheet.render({ canvas, viewport });
      await rendering.promise;
      if (current !== revision) return;
      status.hidden = true;
      canvas.hidden = false;
    } catch {
      if (current === revision) unavailable();
    }
  }

  async function openManual(cover) {
    const book = cover.closest("article");
    $("#manual-title").textContent = $("h2", book).textContent;
    $("#manual-edition").textContent = $$("#editions input:checked + span").map(el => el.textContent).join(" · ");
    $("#manual-download").href = $("#manual-print").href = cover.href;
    canvas.lang = $(".book-action a", book).hreflang;
    page = 1;
    zoom = 0;
    controls();
    status.textContent = "Loading preview…";
    status.hidden = false;
    preview.showModal();
    const current = ++revision;
    try {
      const reader = await import("./assets/pdfjs/pdf.min.mjs");
      if (current !== revision) return;
      reader.GlobalWorkerOptions.workerSrc = "assets/pdfjs/pdf.worker.min.mjs";
      loading = reader.getDocument({ url: cover.href });
      const doc = await loading.promise;
      if (current !== revision) return;
      pdf = doc;
      draw();
    } catch {
      if (current === revision) unavailable();
    }
  }

  for (const cover of $$(".shelf .jacket")) {
    cover.addEventListener("click", event => {
      // Keep the direct PDF link for local file browsing and opening in another tab.
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey ||
          location.protocol === "file:" || !preview.showModal) return;
      event.preventDefault();
      openManual(cover);
    });
  }
  function go(value) {
    if (!pdf) return;
    if (!Number.isInteger(value) || value < 1 || value > pdf.numPages || value === page) {
      field.value = page;
      return;
    }
    page = value;
    stage.scrollTo(0, 0);
    draw();
  }
  prev.onclick = () => go(page - 1);
  next.onclick = () => go(page + 1);
  field.onfocus = () => field.select();
  field.onchange = () => go(Number(field.value));
  // Leave touch gestures to the browser when panning a magnified page.
  let start;
  stage.addEventListener("touchstart", event => {
    start = zoom === 0 && event.touches.length === 1 ? event.touches[0] : null;
  }, { passive: true });
  stage.addEventListener("touchend", event => {
    if (!start) return;
    const end = event.changedTouches[0];
    const dx = end.clientX - start.clientX;
    const dy = end.clientY - start.clientY;
    start = null;
    if (Math.abs(dx) > Math.max(50, 2 * Math.abs(dy))) go(page + (dx < 0 ? 1 : -1));
  });
  document.addEventListener("keydown", event => {
    if (!preview.open) return;
    if (event.target === field) {
      if (event.key === "Enter") stage.focus();
      return;
    }
    if (event.altKey || event.metaKey || event.ctrlKey || !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
    event.preventDefault();
    go(page + (event.key === "ArrowLeft" ? -1 : 1));
  });
  minus.onclick = () => { zoom--; draw(); };
  plus.onclick = () => { zoom++; draw(); };
  fit.onclick = () => { zoom = 0; draw(); };
  new ResizeObserver(draw).observe(stage);
  $("#manual-close").onclick = () => preview.close();
  preview.onclick = event => { if (event.target === preview) preview.close(); };
  preview.onclose = () => {
    revision++;
    rendering?.cancel();
    loading?.destroy();
    rendering = loading = pdf = null;
    canvas.hidden = true;
    canvas.width = canvas.height = 0;
  };
})();
