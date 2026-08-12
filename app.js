"use strict";

/* =====================================================================
   TAZKARTNA — application layer
   Reads the catalog from database.js, keeps cart in localStorage,
   and stores bookings in the browser's IndexedDB database.
   ===================================================================== */

/* ---------- Load the database (with a small emergency fallback) ---------- */
const EMERGENCY_DB = {
  stages: [
    { key: "standard", labelAr: "Standard", labelEn: "Standard", icon: "💺", mult: 1 },
    { key: "vip",      labelAr: "VIP",      labelEn: "VIP",      icon: "💎", mult: 2.4 }
  ],
  venues: [
    { key: "u-arena", nameAr: "مسرح U Arena", nameEn: "U Arena", icon: "🏟️", mapQuery: "U Arena New Alamein" },
    { key: "downtown", nameAr: "داون تاون العلمين الجديدة", nameEn: "Downtown New Alamein", icon: "🌆", mapQuery: "Downtown New Alamein Egypt" }
  ],
  concerts: [
    { id: 1, slug: "amr-diab", artistAr: "عمرو دياب", artistEn: "Amr Diab", genre: "pop", area: "alamein", venue: "u-arena", dateSort: "2026-08-21", dateAr: "الجمعة 21 أغسطس", dateEn: "Fri, Aug 21", timeAr: "9:00 م", timeEn: "9:00 PM", base: 900, emoji: "👑" },
    { id: 2, slug: "cairokee", artistAr: "كايروكي", artistEn: "Cairokee", genre: "rock", area: "alamein", venue: "u-arena", dateSort: "2026-08-28", dateAr: "الجمعة 28 أغسطس", dateEn: "Fri, Aug 28", timeAr: "9:00 م", timeEn: "9:00 PM", base: 600, emoji: "🎸" },
    { id: 3, slug: "sherine", artistAr: "شيرين", artistEn: "Sherine", genre: "tarab", area: "marina", venue: "downtown", dateSort: "2026-08-15", dateAr: "السبت 15 أغسطس", dateEn: "Sat, Aug 15", timeAr: "9:30 م", timeEn: "9:30 PM", base: 750, emoji: "🎤" }
  ]
};

const DB = window.TAZKARTNA_DB || EMERGENCY_DB;
const STAGES = DB.stages || EMERGENCY_DB.stages;
const VENUES = DB.venues || EMERGENCY_DB.venues;
const CONCERTS = DB.concerts || EMERGENCY_DB.concerts;

/* ---------- Safe browser storage (works even if localStorage is blocked) ---------- */
const store = (() => {
  try {
    const t = "__tazkartna_test__";
    localStorage.setItem(t, "1");
    localStorage.removeItem(t);
    return localStorage;
  } catch (e) {
    return null;
  }
})();

function loadJSON(key, def) {
  if (!store) return def;
  try {
    const v = JSON.parse(store.getItem(key));
    return v == null ? def : v;
  } catch (e) {
    return def;
  }
}

function saveJSON(key, val) {
  if (!store) return;
  try { store.setItem(key, JSON.stringify(val)); } catch (e) { /* ignore quota errors */ }
}

/* ---------- i18n ---------- */
const T = {
  ar: {
    announce: "🎉 موسم يلا ساحل انطلق — كل الحفلات في العلمين الجديدة بأسعار رسمية",
    announceCta: "اعرض الجدول ←",
    brandName: "حفلة",
    navConcerts: "الحفلات", navVenues: "الأماكن", navHow: "ازاي تشتري", navFaq: "أسئلة شائعة",
    cartLabel: "السلة", myBookings: "حجوزاتي",
    heroEyebrow: "مهرجان يلا ساحل · العلمين الجديدة",
    heroT1: "الحفلات الكبيرة بتتبقى", heroT2: "في العلمين الجديدة",
    heroSub: "عمرو دياب، شيرين، تامر حسني، ويجز، كايروكي… على مسرح U Arena وأهم أماكن الساحل. اختار مرحلتك (VIP أو Standard) واحجز في دقيقة.",
    heroCta: "احجز تذكرتك الآن", heroHow: "الأماكن والخرائط",
    statConcerts: "حفلة قادمة", statArtists: "نجم وفرقة", statVenues: "أماكن بالخرائط",
    searchPh: "دور على فنان أو مكان…",
    filterGenre: "النوع", filterArea: "المنطقة", filterSort: "الترتيب", all: "الكل",
    genrePop: "بوب", genreShaabi: "شعبي", genreMahraganat: "مهرجانات", genreRock: "روك", genreTarab: "طرب",
    sortDate: "الأقرب تاريخياً", sortPriceAsc: "السعر: من الأقل", sortPriceDesc: "السعر: من الأعلى",
    clearFilters: "مسح الفلاتر ✕",
    concertsTitle: "جدول الحفلات القادمة", noResults: "مفيش حفلات مطابقة. جرّب تعدل الفلاتر 😊",
    resultsFound: "حفلات متاحة",
    venuesTitle: "أماكن الحفلات وخرائط جوجل", venuesSub: "كل مكان له لينك خريطة مباشر عشان توصل بسهولة.",
    howTitle: "إزاي تشتري تذكرتك؟",
    step1T: "اختار الحفلة والمرحلة", step1S: "اختار نجمك، حدد مرحلتك: VIP أو Gold أو Standard.",
    step2T: "حدد عدد التذاكر", step2S: "زود أو قلل عدد التذاكر حسب ما يناسبك.",
    step3T: "اكتب بياناتك", step3S: "الاسم ورقم الواتساب بس، من غير تسجيل.",
    step4T: "استلم التذاكر", step4S: "تذاكرك (QR كود) هتيجي على واتساب قبل الحفل.",
    faqTitle: "أسئلة شائعة",
    faq1q: "إزاي أستلم التذاكر بعد ما أدفع؟",
    faq1a: "بعد تأكيد الحجز هنبعتلك تذاكرك على واتساب في صورة QR كود، امسحه عند بوابة الدخول يوم الحفل في العلمين الجديدة.",
    faq2q: "الفرق بين مرحلة VIP وStandard؟",
    faq2a: "مرحلة VIP بتديك مقاعد/وقوف قدام المسرح مع دخول مميز، ومرحلة Standard بتديك مداخل رئيسية بسعر أقل. Gold مرحلة وسطى بمقاعد قريبة من المسرح.",
    faq3q: "أوصل لأماكن الحفلات إزاي؟",
    faq3a: "كل مكان في قسم «أماكن الحفلات» معاه لينك خرائط جوجل مباشر يفتحلك الطريق من مكانك.",
    faq4q: "طرق الدفع المتاحة؟",
    faq4a: "الدفع أونلاين بالبطاقات البنكية أو فودافون كاش، أو كاش عند الاستلام حسب الأماكن المتاحة.",
    footerTag: "منصة حجز تذاكر حفلات العلمين الجديدة والساحل الشمالي",
    footerNote: "© 2026 حفلة — عرض تجريبي محلي، الأسعار والمواعيد تقريبية.",
    cartTitle: "عربة التذاكر 🛒", close: "إغلاق ✕", cartEmpty: "عربيتك فاضية 😊",
    total: "الإجمالي", checkout: "متابعة الحجز ←", cartAdded: "اتضافت للسلة ✓",
    checkoutTitle: "تأكيد الحجز",
    name: "الاسم بالكامل", phone: "رقم الموبايل (واتساب)", email: "البريد الإلكتروني",
    payment: "طريقة الدفع", payCard: "بطاقة بنكية", payVodafone: "فودافون كاش", payCash: "كاش عند الاستلام",
    confirm: "تأكيد الحجز ✓",
    ticketsUnit: "تذكرة", priceUnit: "ج.م",
    errName: "من فضلك اكتب اسمك.", errPhone: "اكتب رقم موبايل مصري صح (11 رقم يبدأ بـ 01).", errEmail: "اكتب بريد إلكتروني صحيح.",
    successTitle: "تم حجز تذكرتك!",
    successMsg: "شكراً ليك! هنبعتلك تفاصيل التذاكر وQR الكود على واتساب خلال دقائق. أهلاً بيك في العلمين الجديدة 🌊",
    done: "تمام", bookingRef: "رقم الحجز", paymentDue: "طريقة الدفع",
    /* Payment page */
    payTitle: "إتمام الدفع", payNow: "ادفع الآن ✓",
    payProcessing: "جاري معالجة الدفع…", payProcNote: "من فضلك لا تغلق الصفحة",
    paySuccessTitle: "تم الدفع بنجاح!", paySuccessMsg: "تذكرتك جاهزة أدناه — كود الدخول (QR) اتبعت لإيميلك تلقائيًا.",
    orderSummary: "ملخص الطلب", paySecure: "🔒 دفع آمن ومشفر · عملية تجريبية",
    payCardNum: "رقم البطاقة", payCardHolder: "اسم حامل البطاقة", payExpiry: "تاريخ الانتهاء", payCvv: "CVV",
    payVodaNum: "رقم محفظة فودافون كاش", payCashNote: "هتدفع كاش عند استلام التذاكر يوم الحفل 💵",
    payBack: "رجوع للعربة",
    downloadQr: "تحميل QR",
    ticketRef: "رقم الحجز",
    emailSentToast: "✅ تم إرسال التذكرة بكود QR لإيميلك",
    emailFailToast: "تعذر إرسال الإيميل — تقدر تحمّل QR من تحت.",
    errCardNum: "ادخل رقم بطاقة صحيح (16 رقم).", errExpiry: "تاريخ انتهاء غير صالح (MM/YY).",
    errCvv: "CVV غير صالح (3–4 أرقام).", errCardHolder: "اكتب اسم صاحب البطاقة.",
    errVoda: "ادخل رقم محفظة فودافون كاش صحيح (11 رقم يبدأ بـ 01).",
    ticketTitle: "تذكرتك", ticketDate: "التاريخ", ticketSeats: "التذاكر",
    qrNote: "امسح الكود عند بوابة الدخول", paidBy: "الدفع",
    openMap: "افتح الخريطة", perTicket: "للتذكرة", seat: "المرحلة", qtyLabel: "عدد التذاكر",
    bookingsTitle: "حجوزاتك", bookingsEmpty: "لسه مفيش حجوزات 😊",
    clearBookings: "مسح كل الحجوزات", savedNote: "الحجوزات بتتحفظ في قاعدة بيانات المتصفح (IndexedDB).",
    noDbError: "⚠️ قاعدة البيانات (database.js) مش حملت — شغّال ببيانات طوارئ. تأكد إن الملف موجود في نفس المجلد.",
    genres: { pop: "بوب", shaabi: "شعبي", mahraganat: "مهرجانات", rock: "روك", tarab: "طرب" },
    areas: { alamein: "مدينة العلمين الجديدة", marina: "مارينا / بورتو جولف", dbay: "دابيه" },
    stageLabels: { vip: "VIP — قدام المسرح", gold: "Gold — قريب من المسرح", standard: "Standard — المدخل الرئيسي" },
    stageShort: { vip: "VIP", gold: "Gold", standard: "Standard" },
    venueDesc: {
      "u-arena": "المسرح الرئيسي للمهرجان في الحي التراثي بالعلمين الجديدة.",
      "porto-golf": "مسرح بورتو جولف مارينا وسط الساحل الشمالي.",
      "dbay": "مسرح دابيه — منطقة ترفيهية على البحر في العلمين.",
      "downtown": "داون تاون العلمين الجديدة — مسرح مفتوح وسط المدينة.",
      "marassi": "مسرح الشاطئ في مراسي — حفلات روك على البحر."
    }
  },
  en: {
    announce: "🎉 Yalla Sahel season is live — all concerts in New Alamein at official prices",
    announceCta: "View schedule ←",
    brandName: "Hafla",
    navConcerts: "Concerts", navVenues: "Venues", navHow: "How it works", navFaq: "FAQ",
    cartLabel: "Cart", myBookings: "My bookings",
    heroEyebrow: "Yalla Sahel Festival · New Alamein",
    heroT1: "The biggest shows happen", heroT2: "in New Alamein",
    heroSub: "Amr Diab, Sherine, Tamer Hosny, Wegz, Cairokee… on the U Arena stage and the North Coast's top venues. Pick your stage (VIP or Standard) and book in under a minute.",
    heroCta: "Get your ticket now", heroHow: "Venues & maps",
    statConcerts: "Upcoming shows", statArtists: "Stars & bands", statVenues: "Mapped venues",
    searchPh: "Search artist or venue…",
    filterGenre: "Genre", filterArea: "Area", filterSort: "Sort", all: "All",
    genrePop: "Pop", genreShaabi: "Shaabi", genreMahraganat: "Mahraganat", genreRock: "Rock", genreTarab: "Tarab",
    sortDate: "Nearest date", sortPriceAsc: "Price: low to high", sortPriceDesc: "Price: high to low",
    clearFilters: "Clear filters ✕",
    concertsTitle: "Upcoming concert schedule", noResults: "No matching shows. Try adjusting the filters 😊",
    resultsFound: "shows available",
    venuesTitle: "Concert venues & Google Maps", venuesSub: "Every venue has a direct map link so you can navigate easily.",
    howTitle: "How to buy your ticket?",
    step1T: "Pick a show & stage", step1S: "Choose your star, then pick your stage: VIP, Gold or Standard.",
    step2T: "Choose ticket count", step2S: "Increase or reduce the number of tickets you need.",
    step3T: "Enter your details", step3S: "Just your name and WhatsApp number — no sign-up.",
    step4T: "Receive your tickets", step4S: "Your tickets (QR code) arrive on WhatsApp before the show.",
    faqTitle: "Frequently Asked Questions",
    faq1q: "How do I receive my tickets after paying?",
    faq1a: "After you confirm, we send your tickets as a QR code on WhatsApp. Scan it at the entrance gate on show day in New Alamein.",
    faq2q: "What's the difference between VIP and Standard?",
    faq2a: "VIP gives you front seats/standing with priority entry; Standard is main entrance at a lower price. Gold is a middle tier with seats near the stage.",
    faq3q: "How do I reach the concert venues?",
    faq3a: "Every venue in the \"Concert venues\" section has a direct Google Maps link that opens directions from your location.",
    faq4q: "Payment methods?",
    faq4a: "Pay online with bank cards or Vodafone Cash, or cash on delivery where available.",
    footerTag: "Tickets for New Alamein & North Coast concerts",
    footerNote: "© 2026 Hafla — local demo, prices and dates are approximate.",
    cartTitle: "Ticket Cart 🛒", close: "Close ✕", cartEmpty: "Your cart is empty 😊",
    total: "Total", checkout: "Checkout →", cartAdded: "Added to cart ✓",
    checkoutTitle: "Confirm your booking",
    name: "Full name", phone: "Mobile number (WhatsApp)", email: "Email address",
    payment: "Payment method", payCard: "Bank card", payVodafone: "Vodafone Cash", payCash: "Cash on delivery",
    confirm: "Confirm booking ✓",
    ticketsUnit: "tickets", priceUnit: "EGP",
    errName: "Please enter your name.", errPhone: "Enter a valid Egyptian mobile (11 digits starting with 01).", errEmail: "Enter a valid email address.",
    successTitle: "Booking confirmed!",
    successMsg: "Thank you! We'll send your ticket details and QR code to WhatsApp within minutes. Welcome to New Alamein 🌊",
    done: "Done", bookingRef: "Booking ref", paymentDue: "Payment method",
    /* Payment page */
    payTitle: "Complete payment", payNow: "Pay now ✓",
    payProcessing: "Processing payment…", payProcNote: "Please don't close this page",
    paySuccessTitle: "Payment successful!", paySuccessMsg: "Your ticket is ready below — your entry QR was sent to your email automatically.",
    orderSummary: "Order summary", paySecure: "🔒 Secure & encrypted payment · demo",
    payCardNum: "Card number", payCardHolder: "Name on card", payExpiry: "Expiry", payCvv: "CVV",
    payVodaNum: "Vodafone Cash wallet number", payCashNote: "You'll pay cash when you pick up your tickets on show day 💵",
    payBack: "Back to cart",
    downloadQr: "Download QR",
    ticketRef: "Booking Ref",
    emailSentToast: "✅ Ticket with your QR was sent to your email",
    emailFailToast: "Couldn't send the email — download the QR below.",
    errCardNum: "Enter a valid card number (16 digits).", errExpiry: "Invalid expiry (MM/YY).",
    errCvv: "Invalid CVV (3–4 digits).", errCardHolder: "Enter the cardholder name.",
    errVoda: "Enter a valid Vodafone Cash wallet (11 digits starting with 01).",
    ticketTitle: "Your ticket", ticketDate: "Date", ticketSeats: "Tickets",
    qrNote: "Scan this code at the entrance gate", paidBy: "Payment",
    openMap: "Open map", perTicket: "per ticket", seat: "Stage", qtyLabel: "Tickets",
    bookingsTitle: "Your bookings", bookingsEmpty: "No bookings yet 😊",
    clearBookings: "Clear all bookings", savedNote: "Bookings are stored in your browser's database (IndexedDB).",
    noDbError: "⚠️ The database (database.js) didn't load — running on emergency data. Make sure the file is in the same folder.",
    genres: { pop: "Pop", shaabi: "Shaabi", mahraganat: "Mahraganat", rock: "Rock", tarab: "Tarab" },
    areas: { alamein: "New Alamein City", marina: "Marina / Porto Golf", dbay: "D-BAY" },
    stageLabels: { vip: "VIP — Front of stage", gold: "Gold — Near stage", standard: "Standard — Main entrance" },
    stageShort: { vip: "VIP", gold: "Gold", standard: "Standard" },
    venueDesc: {
      "u-arena": "The festival's main stage in New Alamein's Heritage District.",
      "porto-golf": "Porto Golf Marina stage in the heart of the North Coast.",
      "dbay": "D-BAY stage — a seaside entertainment hub in Alamein.",
      "downtown": "Downtown New Alamein — an open-air stage in the city center.",
      "marassi": "Marassi beach stage — rock nights by the sea."
    }
  }
};

/* ---------- State (with migration from the old cart format) ---------- */
function normalizeCart(raw) {
  if (!Array.isArray(raw)) return [];
  const validStages = STAGES.map((s) => s.key);
  return raw
    .filter((i) => i && CONCERTS.some((c) => c.id === i.id))
    .map((i) => {
      let st = i.stage;
      if (i.seat === "regular") st = "standard";
      else if (i.seat === "gold" || i.seat === "vip") st = i.seat;
      if (!validStages.includes(st)) st = "standard";
      const qty = Math.min(10, Math.max(1, Math.round(Number(i.qty)) || 1));
      return { id: i.id, stage: st, qty };
    });
}

let lang = loadJSON("tk_lang", "ar");
if (lang !== "ar" && lang !== "en") lang = "ar";
let cart = normalizeCart(loadJSON("tk_cart", []));
let lastBooking = null;

/* ---------- Helpers ---------- */
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

function fmtPrice(n) {
  const num = Math.round(n).toLocaleString(lang === "ar" ? "ar-EG" : "en-US");
  return lang === "ar" ? num + " ج.م" : num + " EGP";
}

function venueByKey(k) { return VENUES.find((v) => v.key === k); }
function venueName(v) { return lang === "ar" ? v.nameAr : v.nameEn; }
function areaName(a) { return T[lang].areas[a] || a; }
function genreName(g) { return T[lang].genres[g] || g; }
function mapsLink(query) { return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(query); }
function stage(k) { return STAGES.find((s) => s.key === k); }
function stagePrice(c, stageKey) {
  const s = stage(stageKey) || stage("standard");
  return Math.round(c.base * s.mult / 5) * 5;
}
function stageLabel(k) { return T[lang].stageLabels[k] || k; }
function stageShort(k) { return T[lang].stageShort[k] || k; }
function artistName(c) { return lang === "ar" ? c.artistAr : c.artistEn; }
function artistInitial(c) {
  const name = artistName(c);
  return name.trim().charAt(0);
}

const MONO_COLORS = [
  ["#2b3a67", "#5b6fb0"], ["#6b2d4f", "#b05b86"], ["#1f5c46", "#3fa17d"],
  ["#5c4609", "#d4a017"], ["#264d6b", "#3f97c4"], ["#4a2a66", "#8e5bb0"],
  ["#5c2a2a", "#c47a3f"], ["#263a5c", "#5b8cff"]
];

function monoColors(slug) {
  let h = 0;
  for (let i = 0; i < slug.length; i++) h = (h * 31 + slug.charCodeAt(i)) >>> 0;
  return MONO_COLORS[h % MONO_COLORS.length];
}

function monogramSrc(slug, initial) {
  const [c1, c2] = monoColors(slug);
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='640' height='420'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='${c1}'/><stop offset='1' stop-color='${c2}'/></linearGradient></defs><rect width='640' height='420' fill='url(#g)'/><circle cx='560' cy='50' r='150' fill='rgba(255,255,255,0.07)'/><circle cx='40' cy='400' r='190' fill='rgba(0,0,0,0.12)'/><text x='320' y='235' font-size='200' text-anchor='middle' dominant-baseline='middle' fill='rgba(255,255,255,0.92)' font-family='Segoe UI, Arial, sans-serif' font-weight='700'>${initial}</text></svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

/* photos that exist locally; others use the monogram avatar */
const PHOTOS = new Set([
  "amr-diab", "tamer-hosny", "sherine", "wegz", "angham", "assala",
  "elissa", "hamza", "khairat", "nawal", "ramadan", "ahmed-saad",
  "hakim", "shaker", "wael", "bahaa", "mounir",
  "tamer-ashour", "cairokee", "massar", "essam-sasa", "hamaki", "disco",
  "ramy-sabry", "ramy-gamal", "hamo-morshedy", "hamo-bika", "hamo-tikha",
  "mostafa-el-gen", "afroto", "karim-cristiano", "hassan-shakosh", "madfaagya",
  "mohamed-fouad", "mostafa-amar", "pablo", "lecy"
]);

const FEATURED = ["essam-sasa", "hamo-morshedy", "mostafa-el-gen"];

function pinFeatured(list) {
  const pinned = FEATURED.map((s) => list.find((c) => c.slug === s)).filter(Boolean);
  const rest = list.filter((c) => !FEATURED.includes(c.slug));
  return [...pinned, ...rest];
}


/* ---------- i18n apply ---------- */
function applyLang() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.body.classList.toggle("ltr", lang === "en");
  $("#langToggle").textContent = lang === "ar" ? "EN" : "عربي";

  $$("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (T[lang][key] !== undefined) el.textContent = T[lang][key];
  });
  $$("[data-i18n-ph]").forEach((el) => {
    const key = el.dataset.i18nPh;
    if (T[lang][key] !== undefined) el.placeholder = T[lang][key];
  });

  const genreKeys = { pop: "genrePop", shaabi: "genreShaabi", mahraganat: "genreMahraganat", rock: "genreRock", tarab: "genreTarab" };
  const areaSel = $("#areaFilter");
  const sortSel = $("#sortFilter");
  const sortKeys = { date: "sortDate", priceAsc: "sortPriceAsc", priceDesc: "sortPriceDesc" };

  [...$("#genreFilter").options].forEach((opt) => {
    if (opt.value !== "all" && genreKeys[opt.value]) opt.textContent = T[lang][genreKeys[opt.value]];
    if (opt.value === "all") opt.textContent = T[lang].all;
  });
  [...areaSel.options].forEach((opt) => {
    if (opt.value !== "all" && T[lang].areas[opt.value]) opt.textContent = T[lang].areas[opt.value];
    if (opt.value === "all") opt.textContent = T[lang].all;
  });
  [...sortSel.options].forEach((opt) => {
    if (opt.value !== "all" && sortKeys[opt.value]) opt.textContent = T[lang][sortKeys[opt.value]];
    if (opt.value === "all") opt.textContent = T[lang].all;
  });

  saveJSON("tk_lang", lang);
}

/* ---------- Render concerts ---------- */
function renderConcerts() {
  const q = ($("#searchInput").value || "").trim().toLowerCase();
  const genre = $("#genreFilter").value;
  const area = $("#areaFilter").value;
  const sort = $("#sortFilter").value;

  let list = CONCERTS.filter((c) => {
    const v = venueByKey(c.venue);
    const artistMatch = (c.artistAr + " " + c.artistEn).toLowerCase().includes(q);
    const venueMatch = v ? venueName(v).toLowerCase().includes(q) : false;
    const genreMatch = (genre === "all" || !genre) || c.genre === genre;
    const areaMatch = (area === "all" || !area) || c.area === area;
    return (artistMatch || venueMatch) && genreMatch && areaMatch;
  });

  if (sort === "priceAsc") list = [...list].sort((a, b) => a.base - b.base);
  else if (sort === "priceDesc") list = [...list].sort((a, b) => b.base - a.base);
  else list = [...list].sort((a, b) => (a.dateSort || "").localeCompare(b.dateSort || ""));

  list = pinFeatured(list);

  let html = "";
  for (const c of list) {
    try { html += cardHTML(c); } catch (e) { console.error("Failed to render concert", c.id, e); }
  }
  $("#concertsGrid").innerHTML = html;
  $("#noResults").classList.toggle("hidden", list.length > 0);
  $("#resultCount").textContent = list.length ? list.length + " " + T[lang].resultsFound : "";
}

function cardHTML(c) {
  const v = venueByKey(c.venue);
  const inCart = cart.find((i) => i.id === c.id);
  const qty = inCart ? inCart.qty : 1;
  const defaultStage = inCart && stage(inCart.stage) ? inCart.stage : "standard";
  const name = artistName(c);
  const mono = monogramSrc(c.slug, artistInitial(c));

  const img = PHOTOS.has(c.slug)
    ? `<img class="card-img" src="images/artists/${c.slug}.jpg" alt="${name}" loading="lazy" onerror="this.onerror=null;this.src='${mono}'">`
    : `<img class="card-img" src="${mono}" alt="${name}" loading="lazy">`;

  const stageOptions = STAGES.map((s) =>
    `<option value="${s.key}" ${s.key === defaultStage ? "selected" : ""}>${stageShort(s.key)} — ${stageLabel(s.key)}</option>`
  ).join("");

  return `
  <article class="card" data-id="${c.id}">
    <div class="card-banner">
      ${img}
      <span class="card-badge">${genreName(c.genre)}</span>
      <span class="card-area">📍 ${areaName(c.area)}</span>
    </div>
    <div class="card-body">
      <h3 class="card-artist">${name}</h3>
      <div class="card-meta">
        <div>📅 ${lang === "ar" ? c.dateAr : c.dateEn} · ${lang === "ar" ? c.timeAr : c.timeEn}</div>
        <div>🏟️ ${v ? venueName(v) : ""}</div>
        <div>${v ? `<a class="map-link" href="${mapsLink(v.mapQuery)}" target="_blank" rel="noopener">${T[lang].openMap} ↗</a>` : ""}</div>
      </div>
      <div class="stage-row">
        <select class="stage-select" aria-label="${T[lang].seat}">${stageOptions}</select>
        <span class="stage-price">
          <small>${T[lang].perTicket}</small>
          <span class="price-tag">${fmtPrice(stagePrice(c, defaultStage))}</span>
        </span>
      </div>
      <div class="qty-row">
        <span class="qty-label">${T[lang].qtyLabel}</span>
        <div class="qty">
          <button class="qty-minus" aria-label="−">−</button>
          <input type="text" class="qty-input" value="${qty}" inputmode="numeric" aria-label="${T[lang].qtyLabel}">
          <button class="qty-plus" aria-label="+">+</button>
        </div>
      </div>
      <button class="btn btn-primary add-btn">${T[lang].cartLabel} +</button>
    </div>
  </article>`;
}

/* ---------- Render venues ---------- */
function renderVenues() {
  $("#venuesGrid").innerHTML = VENUES.map((v) => `
    <div class="venue-card">
      <span class="venue-icon">${v.icon}</span>
      <h3>${venueName(v)}</h3>
      <p>${T[lang].venueDesc[v.key] || ""}</p>
      <a class="map-link" href="${mapsLink(v.mapQuery)}" target="_blank" rel="noopener">${T[lang].openMap} ↗</a>
    </div>`).join("");
}

/* ---------- Cart ---------- */
function lineItem(item) {
  const c = CONCERTS.find((x) => x.id === item.id);
  return { concert: c, unit: stagePrice(c, item.stage) };
}

function saveCart() {
  saveJSON("tk_cart", cart);
  $("#cartCount").textContent = cart.reduce((s, i) => s + i.qty, 0);
}

function addToCart(id, stageKey, qty) {
  const existing = cart.find((i) => i.id === id && i.stage === stageKey);
  if (existing) existing.qty = Math.min(10, existing.qty + qty);
  else cart.push({ id, stage: stageKey, qty: Math.min(10, qty) });
  saveCart();
  renderConcerts();
  showToast(T[lang].cartAdded);
}

function removeFromCart(idx) {
  cart.splice(idx, 1);
  saveCart();
  renderCart();
}

function renderCart() {
  const itemsEl = $("#cartItems");
  if (cart.length === 0) {
    itemsEl.innerHTML = `<p class="cart-empty">${T[lang].cartEmpty}</p>`;
    $("#cartTotal").textContent = "0 " + T[lang].priceUnit;
    $("#checkoutBtn").disabled = true;
    return;
  }
  $("#checkoutBtn").disabled = false;
  itemsEl.innerHTML = cart.map((item, i) => {
    const { concert, unit } = lineItem(item);
    return `
    <div class="cart-item">
      <div class="cart-item-info">
        <strong>${concert ? artistName(concert) : "?"}</strong>
        <span>${stageLabel(item.stage)} · ${item.qty} ${T[lang].ticketsUnit}</span>
        <span>${concert ? areaName(concert.area) : ""}</span>
      </div>
      <span class="cart-item-price">${fmtPrice(unit * item.qty)}</span>
      <button class="remove-btn" data-i="${i}" aria-label="remove">🗑️</button>
    </div>`;
  }).join("");
  const total = cart.reduce((s, i) => s + lineItem(i).unit * i.qty, 0);
  $("#cartTotal").textContent = fmtPrice(total);
}

/* ---------- Bookings database (IndexedDB + localStorage fallback) ---------- */
function openDB() {
  return new Promise((resolve) => {
    try {
      if (!("indexedDB" in window)) return resolve(null);
      const req = indexedDB.open("tazkartna", 1);
      req.onupgradeneeded = () => {
        try {
          if (!req.result.objectStoreNames.contains("bookings")) req.result.createObjectStore("bookings", { keyPath: "ref" });
        } catch (e) { /* ignore */ }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch (e) { resolve(null); }
  });
}

async function saveBooking(booking) {
  const ls = loadJSON("tk_bookings", []);
  ls.unshift(booking);
  saveJSON("tk_bookings", ls.slice(0, 50));
  const db = await openDB();
  if (!db) return;
  try {
    const tx = db.transaction("bookings", "readwrite");
    tx.objectStore("bookings").put(booking);
  } catch (e) { /* ignore */ }
}

async function getBookings() {
  const db = await openDB();
  if (db) {
    try {
      return await new Promise((resolve) => {
        const req = db.transaction("bookings", "readonly").objectStore("bookings").getAll();
        req.onsuccess = () => resolve(req.result || []);
        req.onerror = () => resolve(null);
      });
    } catch (e) { /* fall through */ }
  }
  return loadJSON("tk_bookings", []);
}

async function renderBookings() {
  const list = await getBookings();
  const box = $("#bookingsList");
  if (!list || list.length === 0) {
    box.innerHTML = `<p class="cart-empty">${T[lang].bookingsEmpty}</p>`;
    $("#clearBookings").disabled = true;
    return;
  }
  $("#clearBookings").disabled = false;
  box.innerHTML = list.map((b) => `
    <div class="booking-item">
      <div class="booking-head">
        <strong>${b.artistText || b.ref}</strong>
        <span class="booking-ref">${b.ref}</span>
      </div>
      <p>${fmtPrice(b.total)} · ${b.payment} · ${b.dateText}</p>
      <p class="booking-phone">${T[lang].phone}: ${b.phone}</p>
    </div>`).join("");
}

async function clearBookings() {
  const db = await openDB();
  if (db) {
    try { db.transaction("bookings", "readwrite").objectStore("bookings").clear(); } catch (e) { /* ignore */ }
  }
  saveJSON("tk_bookings", []);
  renderBookings();
}

/* ---------- UI helpers ---------- */
function showToast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.remove("hidden");
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.add("hidden"), 2600);
}

function openCart() { renderCart(); $("#cartDrawer").classList.add("open"); $("#cartOverlay").classList.remove("hidden"); }
function closeCart() { $("#cartDrawer").classList.remove("open"); $("#cartOverlay").classList.add("hidden"); }

/* ---------- Payment page ---------- */
let payMethod = "card";
let payProcessingTimer = null;

function payTotal() { return cart.reduce((s, i) => s + lineItem(i).unit * i.qty, 0); }

function renderPaymentSummary() {
  const rows = cart.map((item) => {
    const { concert, unit } = lineItem(item);
    return `<p><span>${concert ? artistName(concert) : "?"} — ${stageShort(item.stage)} × ${item.qty}</span><span>${fmtPrice(unit * item.qty)}</span></p>`;
  }).join("");
  $("#paySummary").innerHTML = rows + `<p class="total-line"><span>${T[lang].total}</span><span>${fmtPrice(payTotal())}</span></p>`;

  const side = cart.map((item) => {
    const { concert, unit } = lineItem(item);
    const date = concert ? (lang === "ar" ? concert.dateAr : concert.dateEn) : "";
    return `<div class="pay-side-item"><span>${concert ? artistName(concert) : "?"} — ${stageShort(item.stage)} × ${item.qty}<small>${date}</small></span><span>${fmtPrice(unit * item.qty)}</span></div>`;
  }).join("");
  $("#paySideItems").innerHTML = side;
  $("#paySideTotal").textContent = fmtPrice(payTotal());
}

function showPayStep(step) {
  $("#payFormStep").classList.toggle("hidden", step !== "form");
  $("#payProcessingStep").classList.toggle("hidden", step !== "processing");
  $("#paySuccessStep").classList.toggle("hidden", step !== "success");
}

function selectPayMethod(m) {
  payMethod = m;
  $$(".pay-method").forEach((b) => b.classList.toggle("active", b.dataset.method === m));
  $("#payCardFields").classList.toggle("hidden", m !== "card");
  $("#payVodaFields").classList.toggle("hidden", m !== "vodafone");
  $("#payCashFields").classList.toggle("hidden", m !== "cash");
  $("#payError").classList.add("hidden");
}

function openPayment() {
  closeCart();
  renderPaymentSummary();
  showPayStep("form");
  selectPayMethod("card");
  ["payName", "payPhone", "payCardNum", "payExpiry", "payCvv", "payCardHolder", "payVodaNum"].forEach((id) => { $("#" + id).value = ""; });
  $("#payError").classList.add("hidden");
  $("#paymentPage").classList.remove("hidden");
  $("#payName").focus();
}

function closePayment() {
  clearTimeout(payProcessingTimer);
  $("#paymentPage").classList.add("hidden");
}

function payCardDigits() { return $("#payCardNum").value.replace(/\D/g, ""); }

function luhnCheck(num) {
  let sum = 0, alt = false;
  for (let i = num.length - 1; i >= 0; i--) {
    let d = num.charCodeAt(i) - 48;
    if (alt) { d *= 2; if (d > 9) d -= 9; }
    sum += d; alt = !alt;
  }
  return sum % 10 === 0;
}

function validExpiry(val) {
  const m = /^(\d{2})\/(\d{2})$/.exec(val.replace(/\s/g, ""));
  if (!m) return false;
  const mm = +m[1], yy = +m[2];
  if (mm < 1 || mm > 12) return false;
  const now = new Date();
  const cy = now.getFullYear() % 100, cm = now.getMonth() + 1;
  return yy > cy || (yy === cy && mm >= cm);
}

function fallbackQR(seed) {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) { h ^= seed.charCodeAt(i); h = Math.imul(h, 16777619); }
  let s = h >>> 0;
  const rand = () => (s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296;
  const n = 21, sc = 9;
  const cell = [];
  for (let r = 0; r < n; r++) { cell[r] = []; for (let c = 0; c < n; c++) cell[r][c] = false; }
  [[0, 0], [0, n - 7], [n - 7, 0]].forEach(([fr, fc]) => {
    for (let r = fr; r < fr + 7; r++) for (let c = fc; c < fc + 7; c++) {
      const border = r === fr || r === fr + 6 || c === fc || c === fc + 6;
      const core = r >= fr + 2 && r <= fr + 4 && c >= fc + 2 && c <= fc + 4;
      if (border || core) cell[r][c] = true;
    }
  });
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
    if (cell[r][c]) continue;
    const quiet = (r < 8 && c < 8) || (r < 8 && c >= n - 8) || (r >= n - 8 && c < 8);
    if (quiet) continue;
    cell[r][c] = rand() > 0.5;
  }
  for (let i = 8; i < n - 8; i++) { cell[6][i] = i % 2 === 0; cell[i][6] = i % 2 === 0; }
  let rects = "";
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (cell[r][c]) rects += `<rect x='${c * sc}' y='${r * sc}' width='${sc - 1}' height='${sc - 1}'/>`;
  return `<svg viewBox='0 0 ${n * sc} ${n * sc}' xmlns='http://www.w3.org/2000/svg' role='img' aria-label='QR'>${rects}</svg>`;
}

function qrPayload(booking) {
  return ["HAFLA", "Ref: " + booking.ref, "Name: " + booking.name, "Phone: " + booking.phone, "Email: " + booking.email].join("\n");
}

function qrSvg(booking) {
  if (typeof qrcode !== "function") return fallbackQR(booking.ref);
  try {
    const qr = qrcode(0, "M");
    qr.addData(qrPayload(booking));
    qr.make();
    return qr.createSvgTag(4, 2);
  } catch (e) {
    return fallbackQR(booking.ref);
  }
}

/* Set this to your deployed Google Apps Script web app URL (see email-service.gs) */
const EMAIL_SERVICE_URL = "https://script.google.com/macros/s/AKfycbwubcjwQRGtnCsXUllpolsydsuY8IYf4GJSGpiB0iEUKSLFt1JcDgJ2iaQ08Es_oBqr/exec";

function brandName() {
  return (DB.meta && (lang === "ar" ? DB.meta.siteNameAr : DB.meta.siteNameEn)) || "حفلة";
}

function qrPngDataUrl(booking) {
  const qr = qrcode(0, "M");
  qr.addData(qrPayload(booking));
  qr.make();
  const size = qr.getModuleCount();
  const sc = 8;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = (size + 8) * sc;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#000";
  const off = 4 * sc;
  for (let r = 0; r < size; r++) for (let c = 0; c < size; c++) {
    if (qr.isDark(r, c)) ctx.fillRect(off + c * sc, off + r * sc, sc, sc);
  }
  return canvas.toDataURL("image/png");
}

function downloadQR(booking) {
  try {
    const a = document.createElement("a");
    a.download = "hafla-" + booking.ref + ".png";
    a.href = qrPngDataUrl(booking);
    a.click();
  } catch (e) {
    showToast(T[lang].errCardNum);
  }
}

function sendTicketEmail(booking, onDone) {
  if (!EMAIL_SERVICE_URL) { onDone(false, "not configured"); return; }
  try {
    const png = qrPngDataUrl(booking).split(",")[1];
    const date = booking.items.map((it) => it.date).filter((v, i, a) => a.indexOf(v) === i).join(" · ");
    const payload = {
      brand: brandName(),
      ref: booking.ref,
      name: booking.name,
      phone: booking.phone,
      email: booking.email,
      dateText: date,
      payment: booking.payment,
      totalText: fmtPrice(booking.total),
      itemsText: booking.artistText || "",
      qrPng: png
    };
    fetch(EMAIL_SERVICE_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload)
    })
      .then((r) => r.json())
      .then((j) => onDone(!!j.ok, j))
      .catch((err) => onDone(false, err));
  } catch (err) {
    onDone(false, err);
  }
}

function ticketHTML(booking) {
  const brand = brandName();
  const items = booking.items.map((it) => `
    <div class="pay-ticket-row"><span>${it.name} — ${stageShort(it.stage)} × ${it.qty}</span><span>${fmtPrice(it.price)}</span></div>
  `).join("");
  const date = booking.items.map((it) => it.date).filter((v, i, a) => a.indexOf(v) === i).join(" · ");
  return `
    <div class="pay-ticket-head">
      <span class="pay-ticket-brand">🎫 ${brand}</span>
      <span class="pay-ticket-ref">${booking.ref}</span>
    </div>
    ${items}
    <div class="pay-ticket-row"><small>${T[lang].ticketDate}</small><span>${date}</span></div>
    <div class="pay-ticket-row"><small>${T[lang].name}</small><span>${booking.name}</span></div>
    <div class="pay-ticket-row"><small>${T[lang].email}</small><span>${booking.email}</span></div>
    <div class="pay-ticket-row"><small>${T[lang].paidBy}</small><span>${booking.payment}</span></div>
    <div class="pay-ticket-row"><small>${T[lang].total}</small><strong>${fmtPrice(booking.total)}</strong></div>
    <div class="pay-ticket-qr">${qrSvg(booking)}<span>${T[lang].qrNote}</span></div>`;
}

function openBookings() {
  renderBookings();
  $("#bookingsModal").classList.remove("hidden");
}

/* ---------- Events ---------- */
$("#langToggle").addEventListener("click", () => {
  lang = lang === "ar" ? "en" : "ar";
  applyLang();
  renderConcerts();
  renderVenues();
  renderCart();
});

$("#searchInput").addEventListener("input", renderConcerts);
$("#genreFilter").addEventListener("change", renderConcerts);
$("#areaFilter").addEventListener("change", renderConcerts);
$("#sortFilter").addEventListener("change", renderConcerts);

$("#clearFilters").addEventListener("click", () => {
  $("#searchInput").value = "";
  $("#genreFilter").value = "all";
  $("#areaFilter").value = "all";
  $("#sortFilter").value = "date";
  renderConcerts();
});

$("#concertsGrid").addEventListener("click", (e) => {
  const card = e.target.closest(".card");
  if (!card) return;
  const id = Number(card.dataset.id);

  if (e.target.closest(".qty-minus") || e.target.closest(".qty-plus")) {
    const input = card.querySelector(".qty-input");
    let v = Number(input.value) || 1;
    v = e.target.closest(".qty-minus") ? Math.max(1, v - 1) : Math.min(10, v + 1);
    input.value = v;
    const item = cart.find((i) => i.id === id);
    if (item) { item.qty = v; saveCart(); renderCart(); }
  }

  if (e.target.closest(".add-btn")) {
    const stageKey = card.querySelector(".stage-select").value;
    const qty = Number(card.querySelector(".qty-input").value) || 1;
    addToCart(id, stageKey, qty);
  }
});

$("#concertsGrid").addEventListener("change", (e) => {
  if (e.target.classList.contains("stage-select")) {
    const card = e.target.closest(".card");
    const id = Number(card.dataset.id);
    const c = CONCERTS.find((x) => x.id === id);
    if (c) card.querySelector(".price-tag").textContent = fmtPrice(stagePrice(c, e.target.value));
  }
});

$("#cartButton").addEventListener("click", openCart);
$("#closeCart").addEventListener("click", closeCart);
$("#cartOverlay").addEventListener("click", closeCart);

$("#cartItems").addEventListener("click", (e) => {
  const btn = e.target.closest(".remove-btn");
  if (btn) removeFromCart(Number(btn.dataset.i));
});

$("#checkoutBtn").addEventListener("click", openPayment);
$("#payBack").addEventListener("click", () => { closePayment(); openCart(); });
$("#payDone").addEventListener("click", closePayment);
$("#shareDownload").addEventListener("click", () => { if (lastBooking) downloadQR(lastBooking); });

$$(".pay-method").forEach((b) => b.addEventListener("click", () => selectPayMethod(b.dataset.method)));

$("#payCardNum").addEventListener("input", (e) => {
  const d = e.target.value.replace(/\D/g, "").slice(0, 16);
  e.target.value = d.replace(/(.{4})/g, "$1 ").trim();
});
$("#payExpiry").addEventListener("input", (e) => {
  const d = e.target.value.replace(/\D/g, "").slice(0, 4);
  e.target.value = d.length > 2 ? d.slice(0, 2) + "/" + d.slice(2) : d;
});
$("#payCvv").addEventListener("input", (e) => { e.target.value = e.target.value.replace(/\D/g, "").slice(0, 4); });

$("#bookingsBtn").addEventListener("click", openBookings);
$("#closeBookings").addEventListener("click", () => $("#bookingsModal").classList.add("hidden"));
$("#clearBookings").addEventListener("click", clearBookings);

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeCart();
    $("#bookingsModal").classList.add("hidden");
    closePayment();
  }
});

$("#payForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const errEl = $("#payError");
  const name = $("#payName").value.trim();
  const phone = $("#payPhone").value.replace(/[\s-]/g, "").trim();
  const email = $("#payEmail").value.trim();

  if (!name) { errEl.textContent = T[lang].errName; errEl.classList.remove("hidden"); return; }
  if (!/^01\d{9}$/.test(phone)) { errEl.textContent = T[lang].errPhone; errEl.classList.remove("hidden"); return; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { errEl.textContent = T[lang].errEmail; errEl.classList.remove("hidden"); return; }

  if (payMethod === "card") {
    const card = payCardDigits();
    const expiry = $("#payExpiry").value.trim();
    const cvv = $("#payCvv").value.trim();
    if (card.length !== 16 || !luhnCheck(card)) { errEl.textContent = T[lang].errCardNum; errEl.classList.remove("hidden"); return; }
    if (!validExpiry(expiry)) { errEl.textContent = T[lang].errExpiry; errEl.classList.remove("hidden"); return; }
    if (!/^\d{3,4}$/.test(cvv)) { errEl.textContent = T[lang].errCvv; errEl.classList.remove("hidden"); return; }
    if (!$("#payCardHolder").value.trim()) { errEl.textContent = T[lang].errCardHolder; errEl.classList.remove("hidden"); return; }
  } else if (payMethod === "vodafone") {
    const w = $("#payVodaNum").value.replace(/[\s-]/g, "").trim();
    if (!/^01\d{9}$/.test(w)) { errEl.textContent = T[lang].errVoda; errEl.classList.remove("hidden"); return; }
  }

  const payLabels = { card: "payCard", vodafone: "payVodafone", cash: "payCash" };
  const paymentLabel = T[lang][payLabels[payMethod]];
  const total = payTotal();
  const ref = "TK-" + Math.floor(100000 + Math.random() * 900000);
  const items = cart.map((i) => {
    const { concert, unit } = lineItem(i);
    return {
      name: concert ? artistName(concert) : "?",
      date: concert ? (lang === "ar" ? concert.dateAr : concert.dateEn) : "",
      stage: i.stage,
      qty: i.qty,
      price: unit * i.qty
    };
  });
  const artistText = items.map((it) => `${it.name} (${stageShort(it.stage)} × ${it.qty})`).join(", ");

  const booking = {
    ref,
    name,
    phone,
    email,
    payment: paymentLabel,
    total,
    artistText,
    items,
    payDetail: payMethod === "card"
      ? "•••• " + payCardDigits().slice(-4)
      : (payMethod === "vodafone" ? $("#payVodaNum").value.replace(/[\s-]/g, "").trim() : ""),
    dateText: new Date().toLocaleString(lang === "ar" ? "ar-EG" : "en-GB"),
    createdAt: Date.now()
  };

  showPayStep("processing");
  $("#payBtn").disabled = true;
  payProcessingTimer = setTimeout(() => {
    saveBooking(booking);
    lastBooking = booking;
    cart = [];
    saveCart();
    renderConcerts();
    renderCart();
    $("#payTicket").innerHTML = ticketHTML(booking);
    $("#payBtn").disabled = false;
    showPayStep("success");
    if (EMAIL_SERVICE_URL) {
      sendTicketEmail(booking, (ok, err) => {
        if (ok) showToast(T[lang].emailSentToast);
        else showToast(T[lang].emailFailToast + (err ? " (" + err + ")" : ""));
      });
    }
  }, 1900);
});

/* ---------- Init ---------- */
applyLang();
renderConcerts();
renderVenues();
saveCart();

/* make sure the cart drawer never starts open */
$("#cartDrawer").classList.remove("open");
$("#cartOverlay").classList.add("hidden");

if (!window.TAZKARTNA_DB) {
  showToast(T[lang].noDbError);
}
