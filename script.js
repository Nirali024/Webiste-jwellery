// Language switcher functionality
document.getElementById("language-select").addEventListener("change", function () {
    const lang = this.value;
    if (lang === "hi") {
        document.querySelector("h2").textContent = "अपनी आभूषण की दुकान शुरू करें";
        document.querySelector("button[type='submit']").textContent = "शुरू करें";
    } else {
        document.querySelector("h2").textContent = "Start Your Jewellery Store";
        document.querySelector("button[type='submit']").textContent = "Start Now";
    }
    // Country dropdown list (sample A-Z)
const countries = [
    "Australia", "Brazil", "Canada", "Denmark", "Egypt", "France", "Germany",
    "India", "Japan", "Kenya", "Mexico", "Nepal", "Oman", "Qatar", "Russia",
    "South Africa", "United Kingdom", "United States"
  ];
  
  const countrySelect = document.getElementById("country");
  countries.sort().forEach(country => {
    const option = document.createElement("option");
    option.value = country;
    option.textContent = country;
    countrySelect.appendChild(option);
  });
  
  // Language switcher
  const languageSelect = document.getElementById("language-select");
  languageSelect.addEventListener("change", function () {
    const lang = this.value;
    if (lang === "hi") {
      document.querySelector("h2").textContent = "अपनी आभूषण की दुकान शुरू करें";
      document.querySelector("button[type='submit']").textContent = "शुरू करें";
    } else {
      document.querySelector("h2").textContent = "Start Your Jewellery Store";
      document.querySelector("button[type='submit']").textContent = "Start Now";
    }
    const languageSelect = document.getElementById("language-select");

const translations = {
  hi: {
    "First Name": "पहला नाम",
    "Last Name": "अंतिम नाम",
    "Email": "ईमेल",
    "Phone Number": "फ़ोन नंबर",
    "Country": "देश",
    "Language": "भाषा",
    "Start Your Jewellery Store": "अपनी ज्वेलरी स्टोर शुरू करें",
    "Start Now": "अभी शुरू करें"
  },
  en: {
    "First Name": "First Name",
    "Last Name": "Last Name",
    "Email": "Email",
    "Phone Number": "Phone Number",
    "Country": "Country",
    "Language": "Language",
    "Start Your Jewellery Store": "Start Your Jewellery Store",
    "Start Now": "Start Now"
  }
};
// ✅ ⬆️ YAHI TAK TRANSLATION DATA SET HO CHUKA HAI

// Step 3: Language change hone pe text ko update karne ka logic
languageSelect.addEventListener("change", () => {
  const lang = languageSelect.value;
  const trans = translations[lang];

  // Headline ko translate karo
  document.querySelector("h2").textContent = trans["Start Your Jewellery Store"];

  // Labels update karo
  document.querySelector("label[for='firstName']").textContent = trans["First Name"];
  document.querySelector("label[for='lastName']").textContent = trans["Last Name"];
  document.querySelector("label[for='email']").textContent = trans["Email"];
  document.querySelector("label[for='phone']").textContent = trans["Phone Number"];
  document.querySelector("label[for='country']").textContent = trans["Country"];
  document.querySelector("label[for='language-select']").textContent = trans["Language"];

  // Button ka text bhi badlo
  document.querySelector("button[type='submit']").textContent = trans["Start Now"];
});


  });
  
});