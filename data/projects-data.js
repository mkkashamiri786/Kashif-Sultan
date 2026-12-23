/* ============================================================
   PROJECTS DATA — YAHAN SE PROJECTS ADD / REMOVE / CHANGE KAREIN
   HTML/CSS chhoone ki zaroorat nahi, sirf ye file edit karein.
   ------------------------------------------------------------
   NAYA PROJECT ADD KARNA:
     Neeche kisi ek { ... } block ko copy karke paste karein,
     phir title / description / link / image badal dein.
     Har block ke akhir mein comma ( , ) lazmi hai.
   PROJECT REMOVE KARNA:
     Us project ka pura { ... } block delete kar dein.
   IMAGE CHANGE KARNA:
     Apni image images/projects/ folder mein rakhein aur
     image: "images/projects/aapki-image.jpg" likh dein.
     Image na ho to image: "" kar dein — gradient + icon
     khud aa jayega.
   CATEGORY: "web", "ai" ya "media" (filter buttons ke liye).
     Ek se zyada bhi ho sakti hain, maslan: "ai web"
   LINK: project ka URL. Link na ho to link: "" aur
     badge: "Private Project" ya "Live Now" likh dein.
   ICON: Font Awesome class, maslan "fas fa-robot".
   COLOR: cover gradient number 1 se 6 tak.
   ============================================================ */
window.PROJECTS = [
  {
    title: "AI Toolkit App",
    category: "ai web",
    catLabel: "AI • Web App",
    description: "Useful AI tools in one place — create, download and work smarter.",
    image: "images/projects/ai-toolkit.svg",
    link: "https://ai-toolkits-ten.vercel.app/#download",
    icon: "fas fa-robot",
    color: 1,
    badge: ""
  },
  {
    title: "Shaheen TV Official",
    category: "media web",
    catLabel: "Media • Branding",
    description: "Official TV platform — content, updates and digital identity.",
    image: "images/projects/shaheen-tv.svg",
    link: "https://shaheentv786.blogspot.com",
    icon: "fas fa-tv",
    color: 2,
    badge: ""
  },
  {
    title: "Shaheen Sports TV",
    category: "media web",
    catLabel: "Media • Sports",
    description: "A dedicated platform for sports updates and entertainment.",
    image: "images/projects/shaheen-sports-tv.svg",
    link: "https://shaheensportstv.blogspot.com/",
    icon: "fas fa-futbol",
    color: 3,
    badge: ""
  },
  {
    title: "Portfolio Profile Website",
    category: "web",
    catLabel: "Web • UI Design",
    description: "Animated professional portfolio — the one you are viewing right now.",
    image: "images/projects/portfolio.svg",
    link: "",
    icon: "fas fa-user-astronaut",
    color: 4,
    badge: "Live Now"
  },
  {
    title: "SHAHEEN-MD WhatsApp Bot",
    category: "ai",
    catLabel: "Automation • Bot",
    description: "Telegram-controlled WhatsApp bot — pairing and admin panel on Telegram.",
    image: "images/projects/shaheen-md-bot.svg",
    link: "",
    icon: "fab fa-whatsapp",
    color: 5,
    badge: "Private Project"
  },
  {
    title: "Social Media Network",
    category: "media",
    catLabel: "Media • Social",
    description: "A growing audience of 15.6K+ followers across every platform.",
    image: "images/projects/social-network.svg",
    link: "https://youtube.com/@shaheentvofficial",
    icon: "fas fa-share-nodes",
    color: 6,
    badge: ""
  }
];
