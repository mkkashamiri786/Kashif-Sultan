/* ---------- Gallery: data/gallery-data.js se sirf images ----------
   GALLERY_IMAGES mein sirf image links ki list hai — ek line
   add = nayi image, line delete = image remove. Koi title/
   text nahi, sirf image. Image load na ho to tile hide ho
   jata hai, layout nahi tootta. */
function setupGallery() {
  const box = document.getElementById("masonry");
  if (!box || !Array.isArray(window.GALLERY_IMAGES)) return;
  const images = window.GALLERY_IMAGES
    .map(im => typeof im === "string" ? im : (im && im.src))
    .filter(Boolean);
  if (!images.length) return; // static fallback rehne dein
  box.innerHTML = images.map((src, i) =>
    '<button class="tile gallery-item" type="button" aria-label="Image bari dekhein">' +
    '<img src="' + String(src).replace(/"/g, "&quot;") +
    '" alt="Muhammad Kashif Sultan - Shaheen TV Developers gallery photo ' + (i + 1) +
    '" loading="lazy" onerror="this.parentElement.remove()"></button>'
  ).join("");
}

/* ---------- Gallery + About lightbox ----------
   Gallery tiles (#masonry .tile) aur About images ([data-lb])
   dono isi lightbox mein khulte hain. Items click ke waqt DOM
   se bante hain, is liye About photos swap hone ke baad bhi
   lightbox sahi chalta hai. Prev/next usi group ke andar
   ghoomta hai jis group se image khuli thi. */
function setupLightbox() {
  const lightbox = document.getElementById("lightbox");
  const media = document.getElementById("lightboxMedia");
  const caption = document.getElementById("lightboxCaption");
  if (!lightbox || !media) return;
  let items = [];
  let current = 0;
  let lastFocused = null;

  function collect(clicked) {
    const inAbout = !!clicked.closest("#aboutCollage");
    const selector = inAbout ? "#aboutCollage [data-lb]" : "#masonry .tile";
    return Array.from(document.querySelectorAll(selector))
      .filter(el => el.querySelector("img") || el.querySelector("i"));
  }
  function render(el) {
    const img = el.querySelector("img");
    const icon = el.querySelector("i");
    const coverClass = Array.from(el.classList).find(cls => cls.startsWith("cover-")) || "";
    media.className = "lightbox-media " + coverClass;
    media.innerHTML = "";
    if (img) {
      const copy = document.createElement("img");
      copy.src = img.src;
      copy.alt = img.alt;
      media.appendChild(copy);
    } else if (icon) {
      const copy = document.createElement("i");
      copy.className = icon.className;
      media.appendChild(copy);
    }
    caption.textContent = el.dataset.title || (img ? img.alt : "") || "";
  }
  function open(el) {
    items = collect(el);
    current = Math.max(0, items.indexOf(el));
    if (!items.length) return;
    lastFocused = document.activeElement;
    render(items[current]);
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    document.getElementById("lightboxClose").focus();
  }
  function close() {
    lightbox.hidden = true;
    document.body.style.overflow = "";
    if (lastFocused && lastFocused.focus) lastFocused.focus();
  }
  function step(direction) {
    if (!items.length) return;
    current = (current + direction + items.length) % items.length;
    render(items[current]);
  }
  document.addEventListener("click", event => {
    const el = event.target.closest("#masonry .tile, #aboutCollage [data-lb]");
    if (el) open(el);
  });
  document.getElementById("lightboxClose").addEventListener("click", close);
  document.getElementById("lightboxBackdrop").addEventListener("click", close);
  document.getElementById("lightboxPrev").addEventListener("click", () => step(-1));
  document.getElementById("lightboxNext").addEventListener("click", () => step(1));
  document.addEventListener("keydown", event => {
    if (lightbox.hidden) return;
    if (event.key === "Escape") close();
    if (event.key === "ArrowRight") step(1);
    if (event.key === "ArrowLeft") step(-1);
  });
  let touchX = null;
  lightbox.addEventListener("touchstart", event => {
    touchX = event.changedTouches[0].clientX;
  }, { passive: true });
  lightbox.addEventListener("touchend", event => {
    if (touchX === null) return;
    const dx = event.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 55) step(dx < 0 ? 1 : -1);
    touchX = null;
  }, { passive: true });
}
