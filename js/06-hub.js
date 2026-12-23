/* ---------- Presence hub cities ---------- */
function setupHub() {
  const data = {
    mirpur: {
      coords: "32.1478° N, 73.7516° E",
      title: "Mirpur, Azad Kashmir",
      text: "Home base of Shaheen TV Developers — yahan se websites, AI tools aur media platforms pure Pakistan ke clients ke liye bante hain.",
      tags: ["Web Design", "AI Tools", "Shaheen TV", "Automation"]
    },
    islamabad: {
      coords: "33.7294° N, 73.0931° E",
      title: "Islamabad",
      text: "Capital ke businesses aur startups ke liye premium portfolio websites, brand identity aur automation solutions — sab online deliver hota hai.",
      tags: ["Business Websites", "Branding", "SEO", "AI Integration"]
    },
    lahore: {
      coords: "31.5204° N, 74.3587° E",
      title: "Lahore",
      text: "Lahore ke creators aur brands ke liye social media presence, content platforms aur high-converting landing pages.",
      tags: ["Content", "Social Media", "Landing Pages", "Marketing"]
    },
    karachi: {
      coords: "24.8608° N, 67.0011° E",
      title: "Karachi",
      text: "Karachi ke entrepreneurs ke liye complete digital setup — website, WhatsApp automation aur social media growth ek hi jagah.",
      tags: ["E-commerce Ready", "WhatsApp Bots", "Growth", "Support"]
    }
  };
  const buttons = Array.from(document.querySelectorAll(".city-btn"));
  const coords = document.getElementById("hubCoords");
  const title = document.getElementById("hubCityTitle");
  const text = document.getElementById("hubCityText");
  const tags = document.getElementById("hubTags");
  if (!buttons.length || !title) return;

  buttons.forEach(button => {
    button.addEventListener("click", () => {
      buttons.forEach(btn => btn.classList.toggle("active", btn === button));
      const city = data[button.dataset.city];
      if (!city) return;
      coords.textContent = city.coords;
      title.textContent = city.title;
      text.textContent = city.text;
      tags.innerHTML = "";
      city.tags.forEach(tag => {
        const chip = document.createElement("span");
        chip.textContent = tag;
        tags.appendChild(chip);
      });
    });
  });
}
