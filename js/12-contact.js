/* ---------- Contact: click par full Contact interface (overlay) ----------
   Bottom nav / top nav / Hire Me — jahan bhi #contact link hai,
   click par ye screen khulti hai. Data data/contact-data.js mein hai.
   Form submit par WhatsApp khulta hai bhari hui details ke sath. */
function setupContact() {
  document.querySelectorAll('a[href="#contact"]').forEach(link =>
    link.addEventListener("click", e => {
      e.preventDefault();
      document.body.classList.remove("drawer-open");
      openContact();
    }));
}

function waLink(number, text) {
  return "https://wa.me/" + number + "?text=" + encodeURIComponent(text);
}

function openContact() {
  const C = window.CONTACT;
  if (!C) return;
  closeContact(true);
  const state = { service: C.services[0].name, budget: C.budgets[1] || C.budgets[0],
                  timeline: C.timelines[1] || C.timelines[0] };

  const overlay = document.createElement("div");
  overlay.className = "contact-overlay";
  overlay.id = "contactOverlay";
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.setAttribute("aria-label", "Contact " + C.name);
  overlay.innerHTML =
  '<div class="co-panel">' +
    '<div class="co-topbar"><button type="button" class="co-back" data-close>' +
      '<i class="fas fa-arrow-left"></i> Back</button>' +
      '<span class="co-topbar-title">CONTACT &amp; PROJECT DESK</span>' +
      '<a class="co-topbar-wa" target="_blank" rel="noopener noreferrer" href="' +
        waLink(C.whatsapp, "Assalam-o-Alaikum Kashif bhai!") + '"><i class="fab fa-whatsapp"></i> WhatsApp</a></div>' +
    '<p class="co-eyebrow">DIRECT OWNER ACCESS • FAST REPLY</p>' +
    '<h2 class="co-title">Contact Kashif Sultan</h2>' +
    '<p class="co-sub">' + C.role + '<br><em>Turning Ideas Into Powerful Digital Experiences.</em></p>' +

    '<section class="co-card co-profile">' +
      '<img src="' + C.photo + '" alt="' + C.name + '">' +
      '<div class="co-profile-info"><h3>' + C.name + '</h3><p>' + C.role + '</p>' +
      '<p class="co-loc"><i class="fas fa-location-dot"></i> ' + C.location + '</p></div>' +
      '<span class="co-available"><i></i>' + C.availableText + '</span>' +
      '<div class="co-actions">' +
        '<a class="co-action green" target="_blank" rel="noopener noreferrer" href="' +
          waLink(C.whatsapp, "Assalam-o-Alaikum Kashif bhai! Mujhe ek project discuss karna hai.") +
          '"><i class="fab fa-whatsapp"></i><span><strong>WhatsApp Chat</strong><small>Fastest reply — tap to chat</small></span></a>' +
        '<a class="co-action" href="tel:+' + C.whatsapp + '"><i class="fas fa-phone"></i>' +
          '<span><strong>Direct Call</strong><small>' + C.phoneDisplay + '</small></span></a>' +
        '<a class="co-action" href="mailto:' + C.email + '"><i class="fas fa-envelope"></i>' +
          '<span><strong>Official Email</strong><small>' + C.email + '</small></span></a>' +
        '<a class="co-action" href="' + C.websiteLink + '" data-goto-projects><i class="fas fa-briefcase"></i>' +
          '<span><strong>' + C.websiteLabel + '</strong><small>Mera kaam dekhein</small></span></a>' +
      '</div>' +
    '</section>' +

    '<h3 class="co-h3">Quick-Start Inquiries <small>(1-Tap WhatsApp)</small></h3>' +
    '<div class="co-quick">' + C.quickInquiries.map(q =>
      '<a target="_blank" rel="noopener noreferrer" href="' + waLink(C.whatsapp, q) + '">' +
      '<i class="fab fa-whatsapp"></i>' + q.replace("Assalam-o-Alaikum! ", "") +
      '<i class="fas fa-arrow-up-right-from-square co-quick-arrow"></i></a>').join("") + '</div>' +

    '<section class="co-card co-form-card">' +
      '<p class="co-eyebrow center">QUICK &amp; EASY PROJECT DETAILS</p>' +
      '<h3 class="co-form-title">Send Project Query &amp; Details</h3>' +
      '<p class="co-form-sub">Form bharein — submit dabate hi aapki details WhatsApp par ' +
        'seedha mere paas aa jayengi. Koi backend nahi, koi wait nahi.</p>' +
      '<div class="co-step"><span>1</span> Your Contact Info</div>' +
      '<div class="co-fields">' +
        '<label>Your Name<input id="coName" type="text" placeholder="Maslan: Ahmed Khan" autocomplete="name"></label>' +
        '<label>Phone / WhatsApp<input id="coPhone" type="tel" placeholder="+92 3xx xxxxxxx" autocomplete="tel"></label>' +
        '<label>Email Address<input id="coEmail" type="email" placeholder="you@example.com" autocomplete="email"></label>' +
      '</div>' +
      '<div class="co-step"><span>2</span> Select What You Need</div>' +
      '<div class="co-services" id="coServices">' + C.services.map((s, i) =>
        '<button type="button" class="co-service' + (i === 0 ? " active" : "") + '" data-v="' + s.name + '">' +
        '<i class="' + s.icon + '"></i>' + s.name + '</button>').join("") + '</div>' +
      '<p class="co-chip-label">Budget Range</p><div class="co-chips" id="coBudgets">' +
        C.budgets.map((b, i) => '<button type="button" class="co-chip' + (b === state.budget ? " active" : "") +
          '" data-v="' + b + '">' + b + '</button>').join("") + '</div>' +
      '<p class="co-chip-label">Timeline</p><div class="co-chips" id="coTimelines">' +
        C.timelines.map(t => '<button type="button" class="co-chip' + (t === state.timeline ? " active" : "") +
          '" data-v="' + t + '">' + t + '</button>').join("") + '</div>' +
      '<div class="co-step"><span>3</span> Project Requirements</div>' +
      '<textarea id="coReq" rows="4" placeholder="Apne project ke baare mein likhein — kya banana hai, kis ke liye, koi khaas feature..."></textarea>' +
      '<div class="co-preview"><div class="co-preview-head"><i></i><i></i><i></i><span>LIVE PREVIEW — WHATSAPP MESSAGE</span></div>' +
      '<pre id="coPreview"></pre></div>' +
      '<button type="button" class="co-submit" id="coSubmit"><i class="fab fa-whatsapp"></i> Submit Project Query</button>' +
      '<a class="co-email-fallback" id="coEmailBtn" href="#"><i class="fas fa-envelope"></i> Ya Email se bhejein</a>' +
    '</section>' +

    '<div class="co-two">' +
      '<section class="co-card"><h3 class="co-card-h">What We Build 🚀</h3><ul class="co-build">' +
        C.buildList.map(b => '<li><i class="fas fa-circle-check"></i>' + b + '</li>').join("") + '</ul></section>' +
      '<section class="co-card"><h3 class="co-card-h">Connect With Us</h3><div class="co-socials">' +
        C.socials.map(s => '<a target="_blank" rel="noopener noreferrer" href="' + s.link + '">' +
          '<i class="' + s.icon + '" style="color:' + s.color + '"></i>' + s.name +
          '<i class="fas fa-arrow-up-right-from-square co-quick-arrow"></i></a>').join("") +
        '<a href="tel:+' + C.whatsapp + '"><i class="fas fa-phone" style="color:#128c4a"></i>' + C.phoneDisplay + '</a>' +
        '<a href="mailto:' + C.email + '"><i class="fas fa-envelope" style="color:#e4405f"></i>' + C.email + '</a>' +
      '</div></section>' +
    '</div>' +

    '<h3 class="co-h3 center">Frequently Asked Questions</h3>' +
    '<div class="co-faqs">' + C.faqs.map(f =>
      '<div class="co-faq"><button type="button" class="co-faq-q">' + f.q +
      '<i class="fas fa-chevron-down"></i></button><div class="co-faq-a"><p>' + f.a + '</p></div></div>').join("") + '</div>' +

    '<section class="co-mission"><h3>Our Mission 🎯</h3>' +
      '<p>Technology, creativity aur innovation ko jod kar aise digital products banana ' +
      'jo fast, modern aur waqai kaam ke hon — har project mein quality, performance ' +
      'aur user experience sab se pehle.</p>' +
      '<a target="_blank" rel="noopener noreferrer" href="' +
        waLink(C.whatsapp, "Assalam-o-Alaikum Kashif bhai! Aaiye mil kar kuch behtareen banate hain.") +
      '"><i class="fab fa-whatsapp"></i> Let\'s build something great together</a></section>' +
    '<p class="co-footer">© ' + new Date().getFullYear() + ' ' + C.name.toUpperCase() +
      ' • SHAHEEN TV DEVELOPERS • ' + C.location.toUpperCase() + '</p>' +
  '</div>';

  document.body.appendChild(overlay);
  document.body.classList.add("co-open");
  requestAnimationFrame(() => overlay.classList.add("show"));

  const $ = id => overlay.querySelector(id);
  function buildMessage() {
    const name = $("#coName").value.trim(), phone = $("#coPhone").value.trim(),
          email = $("#coEmail").value.trim(), req = $("#coReq").value.trim();
    return "Assalam-o-Alaikum Kashif bhai! New Project Query\n" +
      "--------------------------\n" +
      "Name: " + (name || "-") + "\n" +
      "Phone/WhatsApp: " + (phone || "-") + "\n" +
      "Email: " + (email || "-") + "\n" +
      "Service: " + state.service + "\n" +
      "Budget: " + state.budget + "\n" +
      "Timeline: " + state.timeline + "\n" +
      "Requirements: " + (req || "-");
  }
  function refresh() {
    $("#coPreview").textContent = buildMessage();
    $("#coEmailBtn").href = "mailto:" + C.email +
      "?subject=" + encodeURIComponent("Project Query — " + state.service) +
      "&body=" + encodeURIComponent(buildMessage());
  }
  ["#coName", "#coPhone", "#coEmail", "#coReq"].forEach(id =>
    $(id).addEventListener("input", refresh));
  function chipGroup(boxId, key) {
    overlay.querySelectorAll(boxId + " button").forEach(btn =>
      btn.addEventListener("click", () => {
        overlay.querySelectorAll(boxId + " button").forEach(b =>
          b.classList.toggle("active", b === btn));
        state[key] = btn.dataset.v;
        refresh();
      }));
  }
  chipGroup("#coServices", "service");
  chipGroup("#coBudgets", "budget");
  chipGroup("#coTimelines", "timeline");
  $("#coSubmit").addEventListener("click", () =>
    window.open(waLink(C.whatsapp, buildMessage()), "_blank", "noopener"));
  overlay.querySelectorAll(".co-faq-q").forEach(btn =>
    btn.addEventListener("click", () => btn.parentElement.classList.toggle("open")));
  overlay.querySelectorAll("[data-close]").forEach(el =>
    el.addEventListener("click", () => closeContact()));
  const goto = overlay.querySelector("[data-goto-projects]");
  if (goto) goto.addEventListener("click", () => closeContact(true));
  document.addEventListener("keydown", contactEscHandler);
  refresh();
}
function contactEscHandler(e) { if (e.key === "Escape") closeContact(); }
function closeContact(instant) {
  const overlay = document.getElementById("contactOverlay");
  document.removeEventListener("keydown", contactEscHandler);
  document.body.classList.remove("co-open");
  if (!overlay) return;
  if (instant) { overlay.remove(); return; }
  overlay.classList.remove("show");
  setTimeout(() => overlay.remove(), reduceMotion ? 0 : 340);
}
