/* ---------- Navigation + three-line (hamburger) drawer menu ----------
   Skills main page par NAHI hai — sirf ☰ drawer menu mein hai.
   Hosting par click se alag skills.html page khulta hai.
   Single-file preview mein alag full-screen Skills page-view khulta hai. */
function setupNav() {
  const burger = document.getElementById("navBurger");
  const drawer = document.getElementById("drawerMenu");
  const backdrop = document.getElementById("drawerBackdrop");
  const closeBtn = document.getElementById("drawerClose");

  function setDrawer(open) {
    document.body.classList.toggle("drawer-open", open);
    if (burger) burger.setAttribute("aria-expanded", String(open));
    if (drawer) drawer.setAttribute("aria-hidden", String(!open));
    if (backdrop) backdrop.hidden = !open;
  }
  if (burger && drawer) {
    burger.addEventListener("click", () =>
      setDrawer(!document.body.classList.contains("drawer-open")));
    if (backdrop) backdrop.addEventListener("click", () => setDrawer(false));
    if (closeBtn) closeBtn.addEventListener("click", () => setDrawer(false));
    document.addEventListener("keydown", e => {
      if (e.key === "Escape") setDrawer(false);
    });
    drawer.querySelectorAll("a").forEach(link =>
      link.addEventListener("click", () => setDrawer(false)));
  }

  /* Preview (single file): Skills link alag page-view kholta hai.
     Hosting par ye flag nahi hota, wahan skills.html khulta hai. */
  document.querySelectorAll(".js-skills-link").forEach(link => {
    link.addEventListener("click", e => {
      if (window.__PREVIEW_SINGLE_FILE__) {
        e.preventDefault();
        openSkillsPageView();
      }
    });
  });
  document.querySelectorAll(".js-skills-back").forEach(btn =>
    btn.addEventListener("click", () => closeSkillsPageView()));
  document.querySelectorAll(".js-skills-goto").forEach(link => {
    link.addEventListener("click", () => closeSkillsPageView(true));
  });

  /* Active link highlighting (main page sections) */
  const links = document.querySelectorAll("#navLinks a");
  const sections = ["home", "about", "projects", "gallery", "contact"]
    .map(id => document.getElementById(id)).filter(Boolean);
  if ("IntersectionObserver" in window && sections.length) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        links.forEach(link =>
          link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id));
        document.querySelectorAll(".bnav-item").forEach(item =>
          item.classList.toggle("active", item.dataset.nav === entry.target.id));
      });
    }, { rootMargin: "-38% 0px -55% 0px" });
    sections.forEach(section => observer.observe(section));
  }
}

/* ----- Single-file preview: alag Skills page-view ----- */
function openSkillsPageView() {
  const view = document.getElementById("skillsPageView");
  if (!view) return;
  view.hidden = false;
  document.body.classList.add("skills-view-open");
  view.scrollTop = 0;
  if (location.hash !== "#skills-page") history.pushState(null, "", "#skills-page");
  view.querySelectorAll(".reveal").forEach(el => el.classList.add("visible"));
  const back = view.querySelector(".js-skills-back");
  if (back) back.focus();
}
function closeSkillsPageView(keepHash) {
  const view = document.getElementById("skillsPageView");
  if (!view || view.hidden) return;
  view.hidden = true;
  document.body.classList.remove("skills-view-open");
  if (!keepHash && location.hash === "#skills-page")
    history.pushState(null, "", location.pathname + location.search);
}
window.addEventListener("popstate", () => {
  if (!window.__PREVIEW_SINGLE_FILE__) return;
  if (location.hash === "#skills-page") openSkillsPageView();
  else closeSkillsPageView(true);
});
