/* ============================================================
   CONTACT DATA — Contact screen ka saara data yahan hai.
   Number / email / services change karne ke liye sirf ye
   file edit karein, HTML/CSS chhoone ki zaroorat nahi.
   ------------------------------------------------------------
   whatsapp : sirf numbers, country code ke sath (92...)
   phone    : display wala number
   services : form mein select hone wali services
              (nayi service = ek { ... } block copy-paste)
   budgets / timelines : chips ki list
   quickInquiries : 1-tap WhatsApp sawal
   socials  : Connect With Us ke links
   ============================================================ */
window.CONTACT = {
  name: "Muhammad Kashif Sultan",
  role: "Creative Developer • Software Engineer • Shaheen TV Developers",
  location: "Mirpur, Azad Kashmir, Pakistan",
  photo: "https://i.ibb.co/67RHwrMZ/IMG-20260511-WA0055.jpg",
  availableText: "Open for New Projects",
  whatsapp: "923058531203",
  phoneDisplay: "+92 305 8531203",
  email: "mkkashamiri786@gmail.com",
  websiteLabel: "My Projects",
  websiteLink: "#projects",
  quickInquiries: [
    "Assalam-o-Alaikum! Mujhe ek portfolio website banwani hai.",
    "Assalam-o-Alaikum! Mujhe business website ki details chahiye.",
    "Assalam-o-Alaikum! Mujhe WhatsApp bot banwana hai.",
    "Assalam-o-Alaikum! Mujhe AI tools / automation chahiye.",
    "Assalam-o-Alaikum! Mujhe design / poster ka kaam karwana hai.",
    "Assalam-o-Alaikum! Mujhe media / Shaheen TV ke hawale se baat karni hai."
  ],
  services: [
    { name: "Portfolio / Business Website", icon: "fas fa-globe" },
    { name: "WhatsApp / Telegram Bot", icon: "fab fa-whatsapp" },
    { name: "AI Tools & Automation", icon: "fas fa-robot" },
    { name: "UI / UX & Graphic Design", icon: "fas fa-pen-nib" },
    { name: "Media / Shaheen TV", icon: "fas fa-tv" },
    { name: "Digital Marketing", icon: "fas fa-bullhorn" }
  ],
  budgets: ["Under 10K", "10K – 25K", "25K – 50K", "50K+", "Discuss Karenge"],
  timelines: ["Urgent (1 Week)", "2 – 3 Weeks", "1 Month", "Flexible"],
  buildList: [
    "Portfolio & Business Websites", "WhatsApp / Telegram Bots",
    "AI Tools & Automation", "UI / UX Design",
    "Posters, Thumbnails & Branding", "Media Platforms & Content",
    "Social Media Setup", "Complete Digital Brand Identity"
  ],
  faqs: [
    { q: "Project kitni jaldi shuru ho sakta hai?",
      a: "Details confirm hote hi kaam shuru ho jata hai. Chhoti website aam taur par kuch dinon mein tayyar ho jati hai." },
    { q: "Kya aap dusre shehar / mulk ke clients ke sath kaam karte hain?",
      a: "Ji haan — main Mirpur, AJK se hoon lekin online pure Pakistan aur duniya bhar ke clients ke liye kaam karta hoon." },
    { q: "Payment aur price ka tareeqa kya hai?",
      a: "Price project ki details par depend karti hai. WhatsApp par details bhejein, main saaf estimate de dunga — koi hidden charges nahi." },
    { q: "Kya project ke baad support milti hai?",
      a: "Ji, delivery ke baad bhi guidance aur chhoti updates mein madad milti hai taake aap ka project smoothly chalta rahe." }
  ],
  socials: [
    { name: "Facebook", icon: "fab fa-facebook-f", color: "#1877f2", link: "https://www.facebook.com/share/1CSmjz3Jmq/" },
    { name: "Instagram", icon: "fab fa-instagram", color: "#e4405f", link: "https://www.instagram.com/mk_kashmiri786" },
    { name: "YouTube", icon: "fab fa-youtube", color: "#ff0000", link: "https://youtube.com/@shaheentvofficial" },
    { name: "TikTok", icon: "fab fa-tiktok", color: "#111111", link: "https://www.tiktok.com/@mk_kashmiri_786" },
    { name: "Twitter / X", icon: "fab fa-x-twitter", color: "#111111", link: "https://x.com/mkkashamiri786" },
    { name: "Snapchat", icon: "fab fa-snapchat-ghost", color: "#b7a600", link: "https://www.snapchat.com/add/mk_kashmiri19" },
    { name: "WhatsApp Channel", icon: "fas fa-bullhorn", color: "#128c4a", link: "https://whatsapp.com/channel/0029VaC5Nk40VycCVuNq362Q" }
  ]
};
