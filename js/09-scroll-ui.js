/* ---------- Scroll UI ---------- */
function setupScrollUi() {
  const progress = document.getElementById("scrollProgress");
  const backToTop = document.getElementById("backToTop");
  let ticking = false;
  function update() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) progress.style.width = (max > 0 ? window.scrollY / max * 100 : 0) + "%";
    if (backToTop) backToTop.classList.toggle("show", window.scrollY > 700);
    ticking = false;
  }
  window.addEventListener("scroll", () => {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
  update();
  if (backToTop) backToTop.addEventListener("click", () =>
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }));
}
