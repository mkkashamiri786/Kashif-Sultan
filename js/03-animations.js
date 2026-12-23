/* ---------- Scroll reveal ---------- */
function setupReveal() {
  const items = document.querySelectorAll(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    items.forEach(item => item.classList.add("visible"));
    return;
  }
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const siblings = Array.from(el.parentElement.children)
        .filter(child => child.classList.contains("reveal"));
      el.style.transitionDelay = Math.min(Math.max(siblings.indexOf(el), 0), 7) * 85 + "ms";
      el.classList.add("visible");
      observer.unobserve(el);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -5% 0px" });
  items.forEach(item => observer.observe(item));
}

/* ---------- Counters ---------- */
function animateCounter(element) {
  const target = parseFloat(element.dataset.count || "0");
  const decimals = parseInt(element.dataset.decimals || "0", 10);
  const suffix = element.dataset.suffix || "";
  if (reduceMotion || target <= 0) {
    element.textContent = target.toFixed(decimals) + suffix;
    return;
  }
  const start = performance.now();
  const duration = 1700;
  function frame(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    element.textContent = (target * eased).toFixed(decimals) + suffix;
    if (progress < 1) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
function setupCounters() {
  const counters = document.querySelectorAll("[data-count]");
  if (!("IntersectionObserver" in window)) {
    counters.forEach(animateCounter);
    return;
  }
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(counter => observer.observe(counter));
}
