/* Muhammad Kashif Sultan — Shaheen TV Developers
   00-config.js: shared settings + section loader.
   Public-facing JavaScript: never put passwords or private keys here. */
"use strict";

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Load every section from its own folder:
   sections/<name>/<name>.html  (slot has data-section attribute) */
async function loadAllSections() {
  const slots = Array.from(document.querySelectorAll("[data-section]"));
  await Promise.all(slots.map(async slot => {
    if (slot.dataset.loaded === "true") return; // single-file preview
    try {
      const response = await fetch(slot.dataset.section);
      if (!response.ok) throw new Error("Could not load " + slot.dataset.section);
      slot.innerHTML = await response.text();
    } catch (error) {
      console.error(error);
      slot.innerHTML = '<p style="text-align:center;color:#fda4af;padding:24px;line-height:1.8">' +
        "Section load nahi hua. Website ko hosting/web server se open karein, " +
        "ya Preview-Single-File.html use karein.</p>";
    }
  }));
}
