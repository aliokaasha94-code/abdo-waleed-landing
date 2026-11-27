const translations = {
  ar: {
    status: "متاح للتواصل",
    roleBarista: "☕ باريستا محترف",
    roleNursing: "🩺 طالب كلية تمريض",
    name: "عبده وليد",
    bio: "بجمع بين شغف تحضير القهوة المختصة والالتزام والدقة في دراسة التمريض. دائماً بسعى لتقديم أحسن جودة سواء ورا البار أو في المجال الطبي.",
    ctaWhatsapp: "تواصل واتساب",
    ctaSave: "حفظ الرقم",
    phoneKicker: "رقم الموبايل والواتساب",
    callNow: "اتصال مباشر",
    copyPhone: "نسخ الرقم",
    socialKicker: "حسابات السوشيال ميديا",
    fbSub: "الصفحة الشخصية",
    baristaKicker: "مجال العمل",
    baristaTitle: "باريستا وصانع قهوة",
    baristaDesc: "تحضير الإسبريسو، مشروبات القهوة المختصة، اللاتيه آرت، والمشروبات الباردة بنفس وطعم مظبوط وسرعة في التنفيذ.",
    tag1: "إسبريسو",
    tag2: "لاتيه آرت",
    tag3: "مشروبات باردة",
    nursingKicker: "الدراسة الأكاديمية",
    nursingTitle: "طالب بكلية التمريض",
    nursingDesc: "ببني مستقبلي في المجال الطبي مع الالتزام بالمعايير الصحية، سرعة البديهة، والتعامل الإنساني الراقي مع كل الناس.",
    tag4: "رعاية صحية",
    tag5: "دقة والتزام",
    tag6: "تطوير مستمر",
    footerText: "© 2026 عبده وليد — كل الحقوق محفوظة",
    copiedToast: "تم نسخ الرقم: 01001323710",
    savedToast: "تم تجهيز ملف جهة الاتصال!"
  },
  en: {
    status: "Available",
    roleBarista: "☕ Professional Barista",
    roleNursing: "🩺 Nursing Student",
    name: "Abdo Waleed",
    bio: "Blending the craft of specialty coffee with the precision and care of nursing studies. Always committed to delivering quality behind the espresso bar and in healthcare.",
    ctaWhatsapp: "Chat on WhatsApp",
    ctaSave: "Save Contact",
    phoneKicker: "Phone & WhatsApp",
    callNow: "Call Now",
    copyPhone: "Copy Number",
    socialKicker: "Social Profiles",
    fbSub: "Facebook Profile",
    baristaKicker: "Craft & Work",
    baristaTitle: "Barista & Coffee Maker",
    baristaDesc: "Crafting balanced espresso shots, specialty coffee, latte art, and signature cold beverages with speed and consistency.",
    tag1: "Espresso",
    tag2: "Latte Art",
    tag3: "Iced Drinks",
    nursingKicker: "Academic Path",
    nursingTitle: "Faculty of Nursing Student",
    nursingDesc: "Building a career in healthcare with strong discipline, attention to detail, and compassionate patient care.",
    tag4: "Healthcare",
    tag5: "Precision",
    tag6: "Continuous Growth",
    footerText: "© 2026 Abdo Waleed — All rights reserved",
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
