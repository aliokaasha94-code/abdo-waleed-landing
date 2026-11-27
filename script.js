const translations = {
  ar: {
    status: "متاح للتواصل",
    name: "عبده وليد",
    roleLine: "باريستا ☕ • طالب بكلية التمريض 🩺",
    ctaWhatsapp: "تواصل واتساب",
    ctaSave: "حفظ الرقم",
    phoneLabel: "رقم الموبايل",
    copyPhone: "نسخ",
    waSub: "مراسلة سريعة على واتساب",
    fbSub: "الصفحة الشخصية",
    footerText: "عبده وليد • 2026",
    copiedToast: "تم نسخ الرقم: 01001323710",
    savedToast: "تم تحميل كارت جهة الاتصال!"
  },
  en: {
    status: "Available",
    name: "Abdo Waleed",
    roleLine: "Barista ☕ • Nursing Student 🩺",
    ctaWhatsapp: "WhatsApp",
    ctaSave: "Save Contact",
    phoneLabel: "Mobile Number",
    copyPhone: "Copy",
    waSub: "Direct WhatsApp Chat",
    fbSub: "Personal Profile",
    footerText: "Abdo Waleed • 2026",
    copiedToast: "Number copied: 01001323710",
    savedToast: "Contact card downloaded!"
  }
};

let currentLang = "ar";

const langToggleBtn = document.getElementById("langToggle");
const copyPhoneBtn = document.getElementById("copyPhoneBtn");
const saveContactBtn = document.getElementById("saveContactBtn");
const toastEl = document.getElementById("toast");

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toastEl.classList.remove("show");
  }, 2400);
}

function applyLanguage(lang) {
  currentLang = lang;
  const dict = translations[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  langToggleBtn.textContent = lang === "ar" ? "EN" : "عربي";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });
}

langToggleBtn.addEventListener("click", () => {
  applyLanguage(currentLang === "ar" ? "en" : "ar");
});

copyPhoneBtn.addEventListener("click", async () => {
  const phone = "01001323710";
  try {
    await navigator.clipboard.writeText(phone);
  } catch {
    const tmp = document.createElement("textarea");
    tmp.value = phone;
    document.body.appendChild(tmp);
    tmp.select();
    document.execCommand("copy");
    tmp.remove();
  }
  showToast(translations[currentLang].copiedToast);
});

saveContactBtn.addEventListener("click", () => {
  const vcard = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    "N:Waleed;Abdo;;;",
    "FN:Abdo Waleed",
    "TITLE:Barista & Nursing Student",
    "TEL;TYPE=CELL:+201001323710",
    "URL:https://www.instagram.com/1abdo.waleed.777/",
    "NOTE:WhatsApp: https://wa.me/201001323710 | Facebook: https://www.facebook.com/share/1GCdqpiWdW/",
    "END:VCARD"
  ].join("\n");

  const blob = new Blob([vcard], { type: "text/vcard;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "Abdo-Waleed.vcf";
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  showToast(translations[currentLang].savedToast);
});
