/* ---------- Reviews (saved in visitor's browser) ---------- */
function setupReviews() {
  const form = document.getElementById("reviewForm");
  const list = document.getElementById("reviewList");
  const starButtons = Array.from(document.querySelectorAll("#starRow button"));
  const note = document.getElementById("reviewNote");
  if (!form || !list) return;
  let rating = 5;

  function paintStars() {
    starButtons.forEach(btn =>
      btn.classList.toggle("on", parseInt(btn.dataset.star, 10) <= rating));
  }
  starButtons.forEach(btn => btn.addEventListener("click", () => {
    rating = parseInt(btn.dataset.star, 10);
    paintStars();
  }));
  paintStars();

  function reviewCard(review, isNew) {
    const card = document.createElement("article");
    card.className = "review-card" + (isNew ? " new" : "");
    const head = document.createElement("div");
    head.className = "review-head";
    const avatar = document.createElement("span");
    avatar.className = "review-avatar";
    avatar.innerHTML = '<i class="fas fa-user"></i>';
    const who = document.createElement("div");
    const name = document.createElement("strong");
    name.textContent = review.name;
    const date = document.createElement("span");
    date.textContent = review.date;
    who.append(name, date);
    const stars = document.createElement("span");
    stars.className = "review-stars";
    stars.textContent = "★".repeat(review.rating) + "☆".repeat(5 - review.rating);
    head.append(avatar, who, stars);
    const body = document.createElement("p");
    body.textContent = "\u201C" + review.text + "\u201D";
    card.append(head, body);
    return card;
  }

  let saved = [];
  try { saved = JSON.parse(localStorage.getItem("kashif_reviews") || "[]"); } catch (_) { saved = []; }
  saved.slice().reverse().forEach(review => list.prepend(reviewCard(review, false)));

  form.addEventListener("submit", event => {
    event.preventDefault();
    const name = document.getElementById("reviewName").value.trim();
    const text = document.getElementById("reviewText").value.trim();
    if (!name || !text) return;
    const review = {
      name, text, rating,
      date: new Date().toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })
    };
    list.prepend(reviewCard(review, true));
    saved.push(review);
    try { localStorage.setItem("kashif_reviews", JSON.stringify(saved.slice(-30))); } catch (_) { /* private mode */ }
    form.reset();
    rating = 5;
    paintStars();
    if (note) {
      note.textContent = "Shukriya! Aapka review add ho gaya hai. ⭐";
      window.setTimeout(() => { note.textContent = ""; }, 3500);
    }
  });
}
