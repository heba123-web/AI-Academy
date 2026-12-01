// Language switch: updates every element that has Arabic and English text.
const langToggle = document.getElementById("langToggle");
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
let currentLanguage = "ar";

function setLanguage(language) {
  currentLanguage = language;
  const isEnglish = language === "en";
  document.documentElement.lang = language;
  document.documentElement.dir = isEnglish ? "ltr" : "rtl";
  document.body.classList.toggle("english", isEnglish);

  document.querySelectorAll("[data-ar][data-en]").forEach((element) => {
    element.innerHTML = element.dataset[language];
  });

  langToggle.textContent = isEnglish ? "AR" : "EN";
  document.title = isEnglish ? "Al Academy | Training & Business Development" : "الأكاديمية | Al Academy";
}

langToggle.addEventListener("click", () => {
  setLanguage(currentLanguage === "ar" ? "en" : "ar");
});

// Mobile navigation opens and closes when the menu icon is tapped.
menuToggle.addEventListener("click", () => {
  mainNav.classList.toggle("open");
  menuToggle.textContent = mainNav.classList.contains("open") ? "×" : "☰";
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.textContent = "☰";
  });
});

// The form prepares an email in the visitor's email application.
document.getElementById("contactForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  const isEnglish = currentLanguage === "en";
  const subject = encodeURIComponent(isEnglish ? "Al Academy website inquiry" : "استفسار من موقع الأكاديمية");
  const body = encodeURIComponent(
    `${isEnglish ? "Name" : "الاسم"}: ${data.get("name")}\n` +
    `${isEnglish ? "Email" : "البريد الإلكتروني"}: ${data.get("email")}\n` +
    `${isEnglish ? "Service" : "الخدمة"}: ${data.get("service")}\n\n` +
    `${isEnglish ? "Message" : "الرسالة"}:\n${data.get("message")}`
  );
  window.location.href = `mailto:info@alacademy.com?subject=${subject}&body=${body}`;
});

document.getElementById("year").textContent = new Date().getFullYear();
