"use strict";
(() => {
  const player = document.querySelector("#player");
  const value = player.dataset.bilibili.trim();
  if (!value) return;

  // Only use the video ID. Do not forward share tokens or tracking parameters.
  const match = value.match(
    /^(?:https:\/\/(?:(?:www|m)\.)?bilibili\.com\/video\/)?(BV[a-zA-Z0-9]{10})(?:[/?#]|$)/,
  );
  if (!match) return;
  const bv = match[1];
  const frame = document.createElement("iframe");
  frame.src = "https://player.bilibili.com/player.html?bvid=" + bv + "&autoplay=0";
  frame.title = "PerfuBand · Bilibili";
  frame.allowFullscreen = true;
  frame.allow = "fullscreen; picture-in-picture";
  frame.referrerPolicy = "strict-origin-when-cross-origin";
  player.replaceChildren(frame);

  const link = document.createElement("a");
  link.href = "https://www.bilibili.com/video/" + bv + "/";
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = "Watch on Bilibili ↗";
  document.querySelector("#release").replaceWith(link);
})();
