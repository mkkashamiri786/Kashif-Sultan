/* ---------- FAQ accordion ---------- */
function setupFaq() {
  document.querySelectorAll(".faq-item").forEach(item => {
    const button = item.querySelector(".faq-q");
    const answer = item.querySelector(".faq-a");
    function sync() {
      answer.style.maxHeight = item.classList.contains("open")
        ? answer.scrollHeight + "px" : "0px";
      button.setAttribute("aria-expanded", String(item.classList.contains("open")));
    }
    button.addEventListener("click", () => {
      const wasOpen = item.classList.contains("open");
      document.querySelectorAll(".faq-item.open").forEach(other => {
        other.classList.remove("open");
        other.querySelector(".faq-a").style.maxHeight = "0px";
        other.querySelector(".faq-q").setAttribute("aria-expanded", "false");
      });
      if (!wasOpen) item.classList.add("open");
      sync();
    });
    sync();
  });
}
