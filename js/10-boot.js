/* ---------- Boot ---------- */
document.addEventListener("DOMContentLoaded", async () => {
  await loadAllSections();
  setupNav();
  setupHero();
  setupReveal();
  setupCounters();
  setupAbout();
  setupProjects();
  if (typeof setupSkills === "function") setupSkills(); // sirf skills page / preview
  setupContact();
  setupGallery();
  setupLightbox();
  setupHub();
  setupReviews();
  setupFaq();
  setupScrollUi();
  if (window.__PREVIEW_SINGLE_FILE__ && location.hash === "#skills-page") openSkillsPageView();
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
  const preloader = document.getElementById("preloader");
  if (preloader) window.setTimeout(() =>
    preloader.classList.add("done"), reduceMotion ? 60 : 600);
});
