"use strict";
(() => {
  const slider = document.getElementById("voltage");
  const presets = document.querySelectorAll("[data-mv]");
  const ohms = document.getElementById("ohms");
  const pressure = document.getElementById("kpa");
  const voltage = document.getElementById("mv");
  const node = document.getElementById("node-mv");

  function update() {
    const mv = slider.valueAsNumber;
    const p = PerfuBandReader.pressure10(mv) / 10;
    node.textContent = voltage.value = mv + " mV";
    ohms.textContent = mv ? Math.floor(6800 * (3300 - mv) / mv) + " Ω" : "—";
    pressure.textContent = p.toFixed(1) + " kPa";
    slider.setAttribute("aria-valuetext", voltage.value + ", " + ohms.textContent + ", " + pressure.textContent);
    for (const button of presets) button.setAttribute("aria-pressed", button.dataset.mv === slider.value);
  }

  slider.addEventListener("input", update);
  for (const button of presets) {
    button.addEventListener("click", () => {
      slider.value = button.dataset.mv;
      update();
    });
  }
  update();
})();
