/* ---------- Projects: data se cards + auto-slide slider ----------
   Projects data/projects-data.js mein hain. Slider khud left se
   right ki taraf slide hota rehta hai (infinite loop), hover /
   touch / drag par ruk jata hai. Filter dabane par slider
   dobara banta hai. */
function projectCardHTML(p) {
  const cover = p.image
    ? '<img class="project-img" src="' + p.image + '" alt="' + p.title +
      '" loading="lazy" onerror="this.remove()">'
    : "";
  const action = p.link
    ? '<a href="' + p.link + '" target="_blank" rel="noopener noreferrer">Visit Project ' +
      '<i class="fas fa-arrow-up-right-from-square"></i></a>'
    : '<span class="project-live' + (/private/i.test(p.badge || "") ? " private" : "") + '">' +
      (/private/i.test(p.badge || "") ? '<i class="fas fa-lock"></i>' : "<i></i>") +
      " " + (p.badge || "Live Now") + "</span>";
  return '<article class="project-card" data-category="' + (p.category || "") + '">' +
    '<div class="project-cover cover-' + (p.color || 1) + '">' + cover +
    '<span class="cover-dots"><i></i><i></i><i></i></span>' +
    '<span class="cover-icon"><i class="' + (p.icon || "fas fa-star") + '"></i></span></div>' +
    '<div class="project-body"><span class="project-cat">' + (p.catLabel || "") + "</span>" +
    "<h3>" + p.title + "</h3><p>" + p.description + "</p>" + action + "</div></article>";
}

function setupProjects() {
  const track = document.getElementById("projectsGrid");
  const viewport = document.getElementById("sliderViewport");
  const dotsBox = document.getElementById("sliderDots");
  if (!track || !viewport || !Array.isArray(window.PROJECTS)) return;

  let items = window.PROJECTS.slice();
  let offset = 0;          // track ki current position (px, negative)
  let setWidth = 0;        // ek set ki kul width
  let paused = false;
  let dragging = false;
  let animating = false;
  let lastTime = null;
  const SPEED = 42;        // px per second (left -> right)

  function cardStep() {
    const card = track.querySelector(".project-card");
    if (!card) return 320;
    const gap = parseFloat(getComputedStyle(track).gap) || 20;
    return card.offsetWidth + gap;
  }
  function wrap() {
    if (setWidth <= 0) return;
    while (offset > 0) offset -= setWidth;
    while (offset <= -setWidth) offset += setWidth;
  }
  function apply() {
    wrap();
    track.style.transform = "translateX(" + offset + "px)";
    updateDots();
  }
  function updateDots() {
    if (!dotsBox || !items.length) return;
    const idx = Math.round(-offset / cardStep()) % items.length;
    Array.from(dotsBox.children).forEach((d, i) =>
      d.classList.toggle("active", i === ((idx + items.length) % items.length)));
  }
  function build(filter) {
    items = window.PROJECTS.filter(p =>
      filter === "all" || (p.category || "").split(" ").includes(filter));
    if (!items.length) items = window.PROJECTS.slice();
    const oneSet = items.map(projectCardHTML).join("");
    track.innerHTML = oneSet + oneSet; // infinite loop ke liye do set
    offset = 0;
    requestAnimationFrame(() => {
      setWidth = cardStep() * items.length;
      offset = -setWidth; // left se right slide shuru
      apply();
    });
    if (dotsBox) {
      dotsBox.innerHTML = items.map((_, i) =>
        '<button type="button" class="slider-dot" data-i="' + i +
        '" aria-label="Slide ' + (i + 1) + '"></button>').join("");
      dotsBox.querySelectorAll(".slider-dot").forEach(dot =>
        dot.addEventListener("click", () => slideTo(-Number(dot.dataset.i) * cardStep())));
    }
  }
  function slideTo(target) {
    if (animating) return;
    animating = true;
    const start = offset, startT = performance.now(), dur = reduceMotion ? 0 : 480;
    (function step(t) {
      const k = dur ? Math.min(1, (t - startT) / dur) : 1;
      offset = start + (target - start) * (1 - Math.pow(1 - k, 3));
      apply();
      if (k < 1) requestAnimationFrame(step); else animating = false;
    })(startT);
  }
  function tick(t) {
    if (lastTime === null) lastTime = t;
    const dt = Math.min(64, t - lastTime) / 1000;
    lastTime = t;
    if (!paused && !dragging && !animating && !reduceMotion && !document.hidden) {
      offset += SPEED * dt; // left -> right
      apply();
    }
    requestAnimationFrame(tick);
  }

  build("all");
  requestAnimationFrame(tick);
  window.addEventListener("resize", () => { setWidth = cardStep() * items.length; apply(); });

  /* Pause: hover / touch */
  viewport.addEventListener("mouseenter", () => paused = true);
  viewport.addEventListener("mouseleave", () => paused = false);
  viewport.addEventListener("touchstart", () => paused = true, { passive: true });
  viewport.addEventListener("touchend", () =>
    setTimeout(() => paused = false, 1600), { passive: true });

  /* Drag / swipe */
  let dragX = 0, dragOffset = 0, moved = false;
  viewport.addEventListener("pointerdown", e => {
    dragging = true; moved = false; dragX = e.clientX; dragOffset = offset;
    viewport.setPointerCapture(e.pointerId);
  });
  viewport.addEventListener("pointermove", e => {
    if (!dragging) return;
    const dx = e.clientX - dragX;
    if (Math.abs(dx) > 6) moved = true;
    offset = dragOffset + dx;
    apply();
  });
  const endDrag = () => { dragging = false; };
  viewport.addEventListener("pointerup", endDrag);
  viewport.addEventListener("pointercancel", endDrag);
  viewport.addEventListener("click", e => {
    if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; }
  }, true);

  /* Arrows */
  const prev = document.getElementById("sliderPrev");
  const next = document.getElementById("sliderNext");
  if (prev) prev.addEventListener("click", () => slideTo(offset + cardStep()));
  if (next) next.addEventListener("click", () => slideTo(offset - cardStep()));

  /* Filters */
  document.querySelectorAll(".filter-btn").forEach(button =>
    button.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach(btn =>
        btn.classList.toggle("active", btn === button));
      build(button.dataset.filter);
    }));
}
