/* ---------- Hero parallax ---------- */
function setupHero() {
  const giant = document.getElementById("heroGiant");
  const avatar = document.getElementById("heroAvatar");
  if (avatar) {
    avatar.addEventListener("error", () => {
      avatar.onerror = null;
      avatar.src = "https://i.pinimg.com/736x/99/b2/69/99b269c464132a43e6e786ccbd77a6b3.jpg";
    });
  }
  if (!giant || reduceMotion) return;
  let ticking = false;
  window.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = Math.min(window.scrollY, 700);
      giant.style.transform = "translate(-50%, calc(-50% + " + (y * 0.16) + "px))";
      ticking = false;
    });
  }, { passive: true });

  const hero = document.querySelector(".hero");
  if (hero && window.matchMedia("(hover:hover) and (pointer:fine)").matches) {
    hero.addEventListener("pointermove", event => {
      const rect = hero.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      giant.style.translate = (x * -22) + "px 0";
    });
  }
}
