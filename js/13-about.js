/* ---------- About Me: data/about-data.js se images collage ----------
   Pehli image front (bari), dusri back (peeche, rotated, Shaheen TV
   label ke sath). Gol swap button se front/back badal jate hain.
   Image par click = lightbox mein bari image (05-gallery-lightbox.js
   data-lb walay elements ko khud dhoond leta hai).
   Image load na ho to wo hide ho jati hai aur gradient panel
   reh jata hai — layout nahi tootta. */
function setupAbout() {
  setupAboutInterests();
  const box = document.getElementById("aboutCollage");
  if (!box || !Array.isArray(window.ABOUT_IMAGES)) return;
  const images = window.ABOUT_IMAGES.filter(im => im && im.src);
  if (!images.length) return; // static fallback rehne dein

  let order = images.slice();

  function esc(s) {
    return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function render() {
    const front = order[0];
    const back = order[1];
    const extras = order.slice(2);
    let html = "";
    if (back) {
      html += '<figure class="about-photo-back has-img" data-lb data-title="' +
        esc(back.alt) + '">' +
        '<img class="about-img-back" src="' + esc(back.src) + '" alt="' +
        esc(back.alt) + '" loading="lazy" onerror="this.remove()">' +
        '<span class="about-back-shade"></span>' +
        '<span class="serif-logo about-back-logo">Shaheen<br>TV</span>' +
        '<span class="back-tag about-back-tag">EST. MIRPUR AJK</span>' +
        "</figure>";
    } else {
      html += '<div class="about-photo-back">' +
        '<span class="serif-logo">Shaheen<br>TV</span>' +
        '<span class="back-tag">EST. MIRPUR AJK</span></div>';
    }
    html += '<figure class="about-photo-front-wrap" data-lb data-title="' +
      esc(front.alt) + '">' +
      '<img class="about-photo-front" src="' + esc(front.src) + '" alt="' +
      esc(front.alt) + '" onerror="this.remove()">' +
      "</figure>";
    extras.forEach((im, i) => {
      html += '<figure class="about-photo-extra" data-lb data-title="' +
        esc(im.alt) + '" style="left:' + (4 + i * 9) + "%;bottom:" +
        (118 + i * 14) + 'px;transform:rotate(' + (-7 + i * 5) + 'deg)">' +
        '<img src="' + esc(im.src) + '" alt="' + esc(im.alt) +
        '" loading="lazy" onerror="this.parentElement.remove()"></figure>';
    });
    if (order.length > 1) {
      html += '<button type="button" class="about-swap-btn" id="aboutSwapBtn" ' +
        'aria-label="Photos ki jagah badlein" title="Photos swap karein">' +
        '<i class="fas fa-arrow-right-left"></i></button>';
    }
    box.innerHTML = html;
    const swap = document.getElementById("aboutSwapBtn");
    if (swap) swap.addEventListener("click", () => {
      order.push(order.shift()); // front peeche, back aage
      render();
    });
  }

  render();
}

/* ---------- About Me: INTERESTS auto slider ----------
   data/about-data.js ke ABOUT_INTERESTS se chips bante hain.
   Track mein set do dafa (duplicate) lagta hai taake
   left-to-right loop seamless chale; CSS animation
   css/06-about.css mein hai (interestsSlide).
   Hover/touch par CSS se pause ho jata hai. */
function setupAboutInterests() {
  const slider = document.getElementById("aboutInterests");
  if (!slider || !Array.isArray(window.ABOUT_INTERESTS)) return;
  const items = window.ABOUT_INTERESTS
    .map(it => typeof it === "string" ? { label: it, icon: "" } : it)
    .filter(it => it && it.label);
  if (!items.length) return; // static fallback rehne dein

  function esc(s) {
    return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  const chips = items.map(it =>
    '<span class="interest-chip">' +
    (it.icon ? '<i class="' + esc(it.icon) + '"></i>' : "") +
    esc(it.label) + "</span>").join("");
  slider.innerHTML =
    '<div class="interests-track">' +
    '<div class="interests-set">' + chips + "</div>" +
    '<div class="interests-set" aria-hidden="true">' + chips + "</div>" +
    "</div>";

  // Touch/press par pause (CSS :hover mobile par kaam nahi karta)
  const pause = () => slider.classList.add("is-paused");
  const resume = () => slider.classList.remove("is-paused");
  slider.addEventListener("pointerdown", pause);
  slider.addEventListener("pointerup", resume);
  slider.addEventListener("pointercancel", resume);
  slider.addEventListener("pointerleave", resume);
}
