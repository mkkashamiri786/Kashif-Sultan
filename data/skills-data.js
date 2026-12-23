/* ============================================================
   SKILLS DATA — YAHAN SE SKILLS ADD / REMOVE / CHANGE KAREIN
   Skills main page par nahi — sirf ☰ menu se khulne
   wale alag skills.html page par saaf cards dikhte hain.
   Kisi skill par CLICK/TAP karne se us ki detail screen
   (overlay) khulti hai — us detail ka saara data yahin hai.
   ------------------------------------------------------------
   NAYI SKILL ADD KARNA:
     Ek { ... } block copy-paste karke values badal dein.
   SKILL REMOVE KARNA:
     Us ka pura { ... } block delete kar dein.
   FIELDS:
     title       = skill ka naam
     icon        = Font Awesome class, maslan "fas fa-code"
     short       = front card par chhoti si line
     level       = 0 se 100 tak number (progress bar)
     description = detail screen ki tafseel
     tools       = tech stack list { name, icon }
     highlights  = detail screen ke points (list)
     color       = accent color (hex), maslan "#22d3ee"
   ============================================================ */
window.SKILLS = [
  {
    title: "Web Development", icon: "fas fa-code", color: "#22d3ee", level: 92,
    short: "Fast, responsive and modern websites with clean code and smooth animations.",
    description: "Main modern, fast aur mobile-friendly websites banata hoon — clean code, smooth animations aur premium look ke sath. Har website phone aur computer dono par perfect chalti hai.",
    tools: [
      { name: "HTML5", icon: "fab fa-html5" }, { name: "CSS3", icon: "fab fa-css3-alt" },
      { name: "JavaScript", icon: "fab fa-js" }, { name: "Responsive Design", icon: "fas fa-mobile-screen" },
      { name: "Animations", icon: "fas fa-wand-magic-sparkles" }, { name: "SEO Basics", icon: "fas fa-magnifying-glass" }
    ],
    highlights: ["Responsive layouts — har screen size par perfect", "Smooth scroll aur reveal animations", "Fast loading, clean aur organized code", "Hosting par upload aur live karna"]
  },
  {
    title: "UI / UX Design", icon: "fas fa-pen-nib", color: "#ec4899", level: 88,
    short: "Beautiful interfaces that feel premium on mobile and desktop alike.",
    description: "Design sirf khoobsurat nahi, asaan bhi hona chahiye. Main aisi interfaces banata hoon jo dekhne mein premium lagein aur use karne mein bilkul simple hon.",
    tools: [
      { name: "Layout Design", icon: "fas fa-table-cells-large" }, { name: "Color Theory", icon: "fas fa-palette" },
      { name: "Typography", icon: "fas fa-font" }, { name: "Glassmorphism", icon: "fas fa-layer-group" },
      { name: "Dark Themes", icon: "fas fa-moon" }, { name: "Mobile First", icon: "fas fa-mobile-screen-button" }
    ],
    highlights: ["Premium dark aur light themes", "Glass, gradient aur glow effects", "Mobile-first soch — pehle phone, phir desktop", "Har button aur section ki saaf hierarchy"]
  },
  {
    title: "AI Development", icon: "fas fa-robot", color: "#8b5cf6", level: 90,
    short: "Smart AI-powered tools and experiences that help people work faster.",
    description: "AI ko sirf istemal nahi karta, us se tools banata hoon — aise smart systems jo logon ka waqt bachayein aur kaam asaan karein.",
    tools: [
      { name: "AI APIs", icon: "fas fa-plug" }, { name: "Chatbots", icon: "fas fa-comments" },
      { name: "Automation", icon: "fas fa-gears" }, { name: "Prompt Design", icon: "fas fa-terminal" },
      { name: "AI Media", icon: "fas fa-photo-film" }, { name: "Smart Tools", icon: "fas fa-screwdriver-wrench" }
    ],
    highlights: ["AI tools ko website/app mein integrate karna", "Smart chat aur auto-reply systems", "Roz ke kaam automate karna", "User ke liye simple, peeche powerful system"]
  },
  {
    title: "Software Development", icon: "fas fa-laptop-code", color: "#f5b301", level: 86,
    short: "Practical software solutions, automation and smart digital systems.",
    description: "Chhote tools se le kar pure systems tak — main aisi software solutions banata hoon jo asal masla hal karein, sirf dikhawa na hon.",
    tools: [
      { name: "JavaScript", icon: "fab fa-js" }, { name: "Node.js", icon: "fab fa-node-js" },
      { name: "APIs", icon: "fas fa-server" }, { name: "Databases", icon: "fas fa-database" },
      { name: "Git", icon: "fab fa-git-alt" }, { name: "Debugging", icon: "fas fa-bug" }
    ],
    highlights: ["Problem ko samajh kar sahi solution banana", "API integration aur data handling", "Bug fixing aur performance behtar karna", "Code ko organized aur maintainable rakhna"]
  },
  {
    title: "Bot Automation", icon: "fab fa-whatsapp", color: "#22c55e", level: 94,
    short: "WhatsApp and Telegram bots with full control panels and smart commands.",
    description: "WhatsApp aur Telegram bots meri khaas pehchan hain — pairing, admin panel, settings aur commands, sab kuch ek hi jagah se control hota hai.",
    tools: [
      { name: "WhatsApp Bots", icon: "fab fa-whatsapp" }, { name: "Telegram Bots", icon: "fab fa-telegram" },
      { name: "Node.js", icon: "fab fa-node-js" }, { name: "Admin Panels", icon: "fas fa-sliders" },
      { name: "Pairing Systems", icon: "fas fa-link" }, { name: "Cloud Hosting", icon: "fas fa-cloud" }
    ],
    highlights: ["Telegram se pura bot control", "Pairing code aur settings asaan tareeqay se", "Group protection — anti-link, welcome, anti-spam", "Downloader aur AI commands"]
  },
  {
    title: "Content Creation", icon: "fas fa-photo-film", color: "#ff8a00", level: 89,
    short: "Engaging digital content for social media platforms and audiences.",
    description: "Video, poster aur social content — main aisi cheezein banata hoon jo log ruk kar dekhein aur share karein.",
    tools: [
      { name: "Video Editing", icon: "fas fa-clapperboard" }, { name: "Poster Design", icon: "fas fa-image" },
      { name: "Thumbnails", icon: "fas fa-rectangle-ad" }, { name: "Reels / Shorts", icon: "fas fa-play" },
      { name: "Branding", icon: "fas fa-award" }, { name: "Captions", icon: "fas fa-closed-captioning" }
    ],
    highlights: ["Attention-grabbing posters aur thumbnails", "Short-form video jo viral ho sakay", "Brand ki ek pehchan, har platform par", "Audience ko samajh kar content banana"]
  },
  {
    title: "Digital Marketing", icon: "fas fa-bullhorn", color: "#38bdf8", level: 84,
    short: "Growing brands and audiences across every major social platform.",
    description: "Sirf post karna marketing nahi — sahi waqt, sahi platform aur sahi message se audience asal mein barhti hai.",
    tools: [
      { name: "YouTube", icon: "fab fa-youtube" }, { name: "Instagram", icon: "fab fa-instagram" },
      { name: "TikTok", icon: "fab fa-tiktok" }, { name: "Facebook", icon: "fab fa-facebook-f" },
      { name: "WhatsApp Channel", icon: "fab fa-whatsapp" }, { name: "Analytics", icon: "fas fa-chart-line" }
    ],
    highlights: ["Har platform ke hisaab se strategy", "15.6K+ followers ka growing network", "Consistent posting aur engagement", "Brand ko logon ke zehen mein bithana"]
  },
  {
    title: "Creative Thinking", icon: "fas fa-lightbulb", color: "#facc15", level: 91,
    short: "New ideas turned into real products people actually enjoy using.",
    description: "Har project ek idea se shuru hota hai. Meri taqat ye hai ke main idea ko sirf sochta nahi, usay asal product bana kar dikhata hoon.",
    tools: [
      { name: "Idea Generation", icon: "fas fa-lightbulb" }, { name: "Problem Solving", icon: "fas fa-puzzle-piece" },
      { name: "Product Thinking", icon: "fas fa-box-open" }, { name: "Storytelling", icon: "fas fa-book-open" },
      { name: "Innovation", icon: "fas fa-rocket" }, { name: "Vision", icon: "fas fa-eye" }
    ],
    highlights: ["Idea se launch tak ka pura safar", "Har maslay ka naya hal dhoondhna", "Design aur technology ko jodna", "Kal ki soch, aaj ka kaam"]
  }
];
