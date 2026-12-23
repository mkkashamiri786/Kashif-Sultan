/* ---------- Skills: saaf cards front par, click par detail screen ----------
   Skills data/skills-data.js mein hain. Detail interface front page
   par NAHI dikhta — sirf kisi skill par click/tap karne se full-screen
   overlay khulta hai, band karne par DOM se hat jata hai. */
function setupSkills() {
  const grid = document.getElementById("skillsGrid");
  if (!grid || !Array.isArray(window.SKILLS)) return;
  grid.innerHTML = window.SKILLS.map((s, i) =>
    '<button type="button" class="skill-card reveal" data-skill="' + i +
    '" style="--skill-color:' + (s.color || "#ff8a00") + '">' +
    '<i class="' + s.icon + '"></i><h3>' + s.title + "</h3><p>" + s.short + "</p>" +
    '<span class="skill-level"><span style="width:' + (s.level || 0) + '%"></span></span>' +
    '<span class="skill-tap">Detail dekhein <i class="fas fa-arrow-right"></i></span></button>'
  ).join("");
  grid.querySelectorAll(".skill-card").forEach(card =>
    card.addEventListener("click", () => openSkillDetail(window.SKILLS[Number(card.dataset.skill)])));
}

function openSkillDetail(s) {
  closeSkillDetail(true);
  const color = s.color || "#22d3ee";
  const tools = (s.tools || []).map(t =>
    '<div class="so-tool"><i class="' + t.icon + '"></i><span>' + t.name + "</span></div>").join("");
  const highlights = (s.highlights || []).map(h =>
    '<li><i class="fas fa-circle-check"></i>' + h + "</li>").join("");
  const subBars = (s.tools || []).slice(0, 4).map((t, i) => {
    const lvl = Math.max(70, (s.level || 85) - i * 4);
    return '<div class="so-bar-row"><span>' + t.name + '</span><div class="so-bar">' +
      '<span style="width:' + lvl + '%"></span></div><strong>' + lvl + "%</strong></div>";
  }).join("");

  const overlay = document.createElement("div");
  overlay.className = "skill-overlay";
  overlay.id = "skillOverlay";
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.setAttribute("aria-label", s.title + " detail");
  overlay.style.setProperty("--skill-color", color);
  overlay.innerHTML =
    '<div class="so-backdrop" data-close></div>' +
    '<div class="so-panel">' +
      '<button type="button" class="so-close" data-close aria-label="Close"><i class="fas fa-arrow-left"></i> Back</button>' +
      '<p class="so-eyebrow">KASHIF SULTAN • SKILLS &amp; TECH STACK</p>' +
      '<h2 class="so-title">' + s.title.toUpperCase() + "</h2>" +
      '<div class="so-circuit">' +
        '<span class="so-node n1"></span><span class="so-node n2"></span>' +
        '<span class="so-node n3"></span><span class="so-node n4"></span>' +
        '<span class="so-line l1"></span><span class="so-line l2"></span>' +
        '<span class="so-line l3"></span><span class="so-line l4"></span>' +
        '<div class="so-core"><i class="' + s.icon + '"></i></div>' +
        '<span class="so-chip c1">' + s.title + '</span>' +
        '<span class="so-chip c2">Level ' + (s.level || 0) + '%</span>' +
        '<span class="so-chip c3">Shaheen TV Developers</span>' +
      "</div>" +
      '<div class="so-grid">' +
        '<article class="so-card"><h3><i class="fas fa-bolt"></i> Expertise</h3><p>' + s.description + "</p>" +
          '<div class="so-bar-row big"><span>Overall Level</span><div class="so-bar">' +
          '<span style="width:' + (s.level || 0) + '%"></span></div><strong>' + (s.level || 0) + "%</strong></div>" +
          subBars + "</article>" +
        '<article class="so-card"><h3><i class="fas fa-layer-group"></i> Tech Stack &amp; Tools</h3>' +
          '<div class="so-tools">' + tools + "</div></article>" +
        '<article class="so-card"><h3><i class="fas fa-star"></i> Highlights</h3><ul class="so-highlights">' +
          highlights + "</ul></article>" +
        '<article class="so-card so-terminal"><h3><i class="fas fa-terminal"></i> Live System</h3>' +
          '<pre><span class="t-green">$</span> kashif --skill "' + s.title + '"\n' +
          '<span class="t-cyan">▸</span> loading expertise .......... <span class="t-green">OK</span>\n' +
          '<span class="t-cyan">▸</span> level ...................... ' + (s.level || 0) + "%\n" +
          '<span class="t-cyan">▸</span> status ..................... <span class="t-green">AVAILABLE FOR PROJECTS</span>\n' +
          '<span class="t-green">$</span> contact --whatsapp <span class="t-dim"># project discuss karein</span></pre>' +
          '<a class="so-cta" href="https://wa.me/923058531203?text=' +
          encodeURIComponent("Assalam-o-Alaikum Kashif bhai! Mujhe " + s.title + " ke hawale se project discuss karna hai.") +
          '" target="_blank" rel="noopener noreferrer"><i class="fab fa-whatsapp"></i> Is Skill Par Project Discuss Karein</a>' +
        "</article>" +
      "</div>" +
    "</div>";
  document.body.appendChild(overlay);
  document.body.classList.add("so-open");
  requestAnimationFrame(() => overlay.classList.add("show"));
  overlay.querySelectorAll("[data-close]").forEach(el =>
    el.addEventListener("click", () => closeSkillDetail()));
  document.addEventListener("keydown", skillEscHandler);
  const closeBtn = overlay.querySelector(".so-close");
  if (closeBtn) closeBtn.focus();
}
function skillEscHandler(e) { if (e.key === "Escape") closeSkillDetail(); }
function closeSkillDetail(instant) {
  const overlay = document.getElementById("skillOverlay");
  document.removeEventListener("keydown", skillEscHandler);
  document.body.classList.remove("so-open");
  if (!overlay) return;
  if (instant) { overlay.remove(); return; }
  overlay.classList.remove("show");
  setTimeout(() => overlay.remove(), reduceMotion ? 0 : 320);
}
