"use strict";
(() => {
  const root = document.documentElement;
  const language = document.querySelector("#language");
  const theme = document.querySelector("#theme");
  const local = location.protocol === "file:";
  const meta = document.querySelector('meta[name="theme-color"]');
  const original = new WeakMap();
  const attributes = ["aria-label", "aria-valuetext", "alt"];
  const chinese = () => root.lang === "zh-CN";

  function translated(text) {
    const key = text.trim().replace(/\s+/g, " ");
    if (Object.hasOwn(translations, key)) return translations[key];
    return key
      .replace(/^(\d+) of 8 points retained$/, "已保留 $1 / 8 个测点")
      .replace(/^Keep through point (\d+)$/, "保留至 $1 号测点")
      .replace(/^(\d+) degrees$/, "$1 度")
      .replace(/^(\d+) of (\d+)$/, "$1 / $2")
      .replace(/^1 reader · (\d+) strips$/, "1 台读出器 · $1 条传感带");
  }

  // Save each English source on the live node. Dynamic outputs can change at any time.
  function localize(node, attr) {
    const value = attr ? node.getAttribute(attr) : node.data;
    if (!value?.trim()) return;
    let fields = original.get(node);
    if (!fields) original.set(node, (fields = new Map()));
    let pair = fields.get(attr);
    if (!pair || (value !== pair.en && value !== pair.zh)) {
      const zh = translated(value);
      const inlineTitle = !attr && node.parentElement?.matches(".question h2, .portrait h3");
      pair = {
        en: value,
        zh:
          zh === value.trim().replace(/\s+/g, " ")
            ? value
            : inlineTitle
              ? zh
              : value.replace(/\S[\s\S]*\S|\S/, zh),
      };
      fields.set(attr, pair);
    }
    const target = chinese() ? pair.zh : pair.en;
    if (target !== value) {
      if (attr) node.setAttribute(attr, target);
      else node.data = target;
    }
  }
  function visit(el) {
    if (el.nodeType === Node.TEXT_NODE) {
      localize(el);
      return;
    }
    if (el.nodeType !== 1 || el === language || el === theme || el.matches("script,style,template,svg"))
      return;
    for (const attr of attributes) if (el.hasAttribute(attr)) localize(el, attr);
    for (const child of el.childNodes) visit(child);
  }
  const observer = new MutationObserver((records) => {
    observer.disconnect();
    for (const r of records) {
      if (r.target === language || r.target === theme) continue;
      if (r.type === "attributes") localize(r.target, r.attributeName);
      else if (r.type === "characterData") visit(r.target);
      else r.addedNodes.forEach(visit);
    }
    watch();
  });
  function watch() {
    observer.observe(document.body, {
      subtree: true,
      childList: true,
      characterData: true,
      attributeFilter: attributes,
    });
  }
  function labels() {
    const light = root.dataset.theme === "light";
    const closeup = document.querySelector(".macro img");
    if (closeup) closeup.src = light ? "assets/tour/frame-049.webp?v=gloss3" : "assets/cell.webp?v=gloss3";
    meta.content = light ? "#ffffff" : "#000000";
    language.lang = chinese() ? "en" : "zh-CN";
    language.textContent = chinese() ? "EN" : "中文";
    language.title = chinese() ? "Switch to English" : "切换到中文";
    language.setAttribute("aria-label", language.title);
    theme.title = chinese()
      ? light
        ? "切换到深色模式"
        : "切换到浅色模式"
      : light
        ? "Switch to dark mode"
        : "Switch to light mode";
    theme.setAttribute("aria-label", theme.title);
  }
  function renderLanguage() {
    observer.disconnect();
    visit(document.body);
    visit(document.querySelector("title"));
    localize(document.querySelector('meta[name="description"]'), "content");
    labels();
    watch();
  }

  function withSettings(url) {
    url.searchParams.set("theme", root.dataset.theme);
    url.searchParams.set("lang", root.lang);
    return url;
  }
  function remember() {
    try {
      localStorage.setItem("pb.theme", root.dataset.theme);
      localStorage.setItem("pb.lang", root.lang);
    } catch {}
    // Browsers may scope storage to one HTML file. Carry only these two public options.
    if (local) {
      try {
        history.replaceState(history.state, "", withSettings(new URL(location.href)));
      } catch {}
    }
  }
  language.addEventListener("click", () => {
    root.lang = chinese() ? "en" : "zh-CN";
    renderLanguage();
    remember();
  });
  theme.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    labels();
    remember();
  });
  if (local) {
    const prepareLink = (e) => {
      const link = e.target.closest("a[href]");
      if (!link || !/^[a-z]+\.html([?#]|$)/.test(link.getAttribute("href"))) return;
      const url = withSettings(new URL(link.href));
      link.setAttribute("href", url.pathname.split("/").pop() + url.search + url.hash);
    };
    document.addEventListener("click", prepareLink, true);
    document.addEventListener("auxclick", prepareLink, true);
  }
  renderLanguage();
  if (local && new URLSearchParams(location.search).has("lang")) remember();
})();
