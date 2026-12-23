/* ============================================================
   ABOUT ME IMAGES — YAHAN SE IMAGES CHANGE KAREIN
   HTML/CSS chhoone ki zaroorat nahi, sirf ye file edit karein.
   ------------------------------------------------------------
   IMAGE CHANGE KARNA:
     Sirf src: ke andar wala link badal dein. Bas!
     Maslan: src: "https://example.com/meri-nayi-photo.jpg"
     Apni image hosting par upload karke us ka direct link
     yahan paste kar dein (ibb.co / postimg.cc waghera).
   TEESRI IMAGE ADD KARNA:
     Neeche kisi ek { ... } block ko copy karke paste karein,
     phir src aur alt badal dein.
     Har block ke akhir mein comma ( , ) lazmi hai.
   IMAGE REMOVE KARNA:
     Us image ka pura { ... } block delete kar dein.
   NOTE:
     Pehli image FRONT (bari, aage wali) dikhti hai,
     dusri image BACK (peeche wali, thodi terhi) dikhti hai.
     Website par gol swap button se dono ki jagah badal
     bhi sakti hai, aur image par click karne se bari
     image khul jati hai.
   ============================================================ */
window.ABOUT_IMAGES = [
  {
    src: "https://i.ibb.co/67RHwrMZ/IMG-20260511-WA0055.jpg",
    alt: "Muhammad Kashif Sultan portrait"
  },
  {
    src: "https://i.postimg.cc/hvYGKhtq/file-00000000b8348208ba60ca6b95279ddc.png",
    alt: "Muhammad Kashif Sultan — Shaheen TV Developers"
  }
];

/* ============================================================
   INTERESTS (About Me ke neeche auto slider mein chalte hain)
   ------------------------------------------------------------
   NAYA INTEREST ADD KARNA:
     Neeche list mein ek nayi line likh dein, maslan:
     { label: "Video Editing", icon: "fas fa-video" },
     Har line ke akhir mein comma ( , ) lazmi hai.
   INTEREST REMOVE KARNA:
     Us interest wali puri line delete kar dein.
   NAAM CHANGE KARNA:
     label: ke andar wala naam badal dein.
   ICON: Font Awesome class hai (fas fa-...).
     Icon na chahiye to icon: "" kar dein.
   Slider khud left-to-right chalta rehta hai, hover/touch
   par ruk jata hai.
   ============================================================ */
window.ABOUT_INTERESTS = [
  { label: "Web Development",   icon: "fas fa-code" },
  { label: "UI / UX Design",    icon: "fas fa-pen-nib" },
  { label: "AI Tools",          icon: "fas fa-robot" },
  { label: "Automation Bots",   icon: "fab fa-whatsapp" },
  { label: "Content Creation",  icon: "fas fa-photo-film" },
  { label: "Branding",          icon: "fas fa-gem" },
  { label: "Social Media",      icon: "fas fa-share-nodes" },
  { label: "Creative Thinking", icon: "fas fa-lightbulb" }
];
