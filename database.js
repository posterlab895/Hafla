/* =====================================================================
   TAZKARTNA — LOCAL DATABASE (catalog)
   ---------------------------------------------------------------------
   This is the site's database. All concerts, venues and stages live
   here. To add or update a concert, edit this file and reload the page.
   The app loads it automatically through <script src="database.js">.
   ===================================================================== */
window.TAZKARTNA_DB = {
  meta: {
    siteNameAr: "حفلة",
    siteNameEn: "Hafla",
    season: "Yalla Sahel 2026",
    updated: "2026-08-09",
    region: "New Alamein — North Coast, Egypt"
  },

  /* -------- Stages (ticket categories) -------- */
  stages: [
    { key: "standard", labelAr: "Standard", labelEn: "Standard", icon: "💺", mult: 1 },
    { key: "gold",     labelAr: "Gold",     labelEn: "Gold",     icon: "🥇", mult: 1.6 },
    { key: "vip",      labelAr: "VIP",      labelEn: "VIP",      icon: "💎", mult: 2.4 }
  ],

  /* -------- Venues (with Google Maps queries) -------- */
  venues: [
    { key: "u-arena",   nameAr: "مسرح U Arena",                nameEn: "U Arena",              icon: "🏟️", mapQuery: "U Arena New Alamein" },
    { key: "porto-golf",nameAr: "مسرح بورتو جولف مارينا",       nameEn: "Porto Golf Marina",    icon: "🏖️", mapQuery: "Porto Golf Marina North Coast Egypt" },
    { key: "dbay",      nameAr: "مسرح دابيه",                  nameEn: "D-BAY",                icon: "🌊", mapQuery: "D-BAY North Coast Egypt" },
    { key: "downtown",  nameAr: "داون تاون العلمين الجديدة",   nameEn: "Downtown New Alamein", icon: "🌆", mapQuery: "Downtown New Alamein Egypt" },
    { key: "marassi",   nameAr: "مسرح شاطئ مراسي",             nameEn: "Marassi Beach Stage",  icon: "⛱️", mapQuery: "Marassi North Coast Egypt" }
  ],

  /* -------- Artists -------- */
  artists: [
    { slug: "amr-diab",     nameAr: "عمرو دياب",       nameEn: "Amr Diab",          genre: "pop",       emoji: "👑" },
    { slug: "tamer-hosny",  nameAr: "تامر حسني",       nameEn: "Tamer Hosny",       genre: "pop",       emoji: "⭐" },
    { slug: "sherine",      nameAr: "شيرين",           nameEn: "Sherine",           genre: "tarab",     emoji: "🎤" },
    { slug: "wegz",         nameAr: "ويجز",            nameEn: "Wegz",              genre: "mahraganat",emoji: "🤖" },
    { slug: "angham",       nameAr: "أنغام",           nameEn: "Angham",            genre: "tarab",     emoji: "🌸" },
    { slug: "assala",       nameAr: "أصالة نصري",      nameEn: "Assala Nasri",      genre: "tarab",     emoji: "🎤" },
    { slug: "elissa",       nameAr: "إليسا",           nameEn: "Elissa",            genre: "tarab",     emoji: "🌹" },
    { slug: "tamer-ashour", nameAr: "تامر عاشور",      nameEn: "Tamer Ashour",      genre: "tarab",     emoji: "🌹" },
    { slug: "nawal",        nameAr: "نوال الزغبي",     nameEn: "Nawal El Zoghbi",   genre: "tarab",     emoji: "🎶" },
    { slug: "wael",         nameAr: "وائل جسار",       nameEn: "Wael Jassar",       genre: "tarab",     emoji: "🎶" },
    { slug: "hakim",        nameAr: "حكيم",            nameEn: "Hakim",             genre: "shaabi",    emoji: "🪕" },
    { slug: "hamaki",       nameAr: "محمد حماقي",      nameEn: "Mohamed Hamaki",    genre: "pop",       emoji: "🎙️" },
    { slug: "cairokee",     nameAr: "كايروكي",         nameEn: "Cairokee",          genre: "rock",      emoji: "🎸" },
    { slug: "khairat",      nameAr: "عمر خيرت",        nameEn: "Omar Khairat",      genre: "tarab",     emoji: "🎻" },
    { slug: "mounir",       nameAr: "محمد منير",       nameEn: "Mohamed Mounir",    genre: "tarab",     emoji: "🎻" },
    { slug: "shaker",       nameAr: "هاني شاكر",       nameEn: "Hany Shaker",       genre: "tarab",     emoji: "🕺" },
    { slug: "hamza",        nameAr: "حمزة نمرة",       nameEn: "Hamza Namira",      genre: "rock",      emoji: "🪗" },
    { slug: "essam-sasa",   nameAr: "عصام صاصا",       nameEn: "Essam Sasa",        genre: "mahraganat",emoji: "🔥" },
    { slug: "lecy",         nameAr: "ليجي",            nameEn: "Lege-Cy",           genre: "mahraganat",emoji: "⚡" },
    { slug: "pablo",        nameAr: "مروان بابلو",     nameEn: "Marwan Pablo",      genre: "mahraganat",emoji: "🧠" },
    { slug: "ramadan",      nameAr: "محمد رمضان",      nameEn: "Mohamed Ramadan",   genre: "mahraganat",emoji: "👑" },
    { slug: "bahaa",        nameAr: "بهاء سلطان",      nameEn: "Bahaa Sultan",      genre: "pop",       emoji: "🌙" },
    { slug: "ahmed-saad",   nameAr: "أحمد سعد",        nameEn: "Ahmed Saad",        genre: "shaabi",    emoji: "💃" },
    { slug: "disco",        nameAr: "ديسكو مصر",       nameEn: "Disco Misr",        genre: "shaabi",    emoji: "🪩" },
    { slug: "massar",       nameAr: "مسار إجباري",     nameEn: "Massar Egbari",     genre: "rock",      emoji: "🌊" },
    /* -------- Trending + classic (added) -------- */
    { slug: "ramy-sabry",   nameAr: "رامي صبري",       nameEn: "Ramy Sabry",        genre: "pop",       emoji: "🎶" },
    { slug: "ramy-gamal",   nameAr: "رامي جمال",       nameEn: "Ramy Gamal",        genre: "tarab",     emoji: "🎤" },
    { slug: "mostafa-el-gen",nameAr: "مصطفى الجين",    nameEn: "Mostafa El Gen",    genre: "mahraganat",emoji: "⚡" },
    { slug: "hamo-morshedy",nameAr: "حمود المرشدي",    nameEn: "Hamo El Morshedy",  genre: "mahraganat",emoji: "🔥" },
    { slug: "hamo-bika",    nameAr: "حمودة بيكا",      nameEn: "Hamo Bika",         genre: "shaabi",    emoji: "💥" },
    { slug: "hamo-tikha",   nameAr: "حمودة التيكها",   nameEn: "Hamo El Tikha",     genre: "mahraganat",emoji: "🧨" },
    { slug: "afroto",       nameAr: "أفروتو",          nameEn: "Afroto",            genre: "mahraganat",emoji: "🎤" },
    { slug: "karim-cristiano",nameAr: "كريم كريستيانو",nameEn: "Karim Cristiano",   genre: "mahraganat",emoji: "👑" },
    { slug: "hassan-shakosh",nameAr: "حسن شاكوش",      nameEn: "Hassan Shakosh",    genre: "shaabi",    emoji: "🎺" },
    { slug: "madfaagya",    nameAr: "المدفعجية",       nameEn: "El Madfaagya",      genre: "mahraganat",emoji: "💣" },
    { slug: "mohamed-fouad",nameAr: "محمد فؤاد",       nameEn: "Mohamed Fouad",     genre: "pop",       emoji: "🎙️" },
    { slug: "mostafa-amar", nameAr: "مصطفى قمر",       nameEn: "Mostafa Amar",      genre: "pop",       emoji: "🕺" }
  ],

  /* -------- Concerts -------- */
  concerts: [
    { id: 1,  slug: "tamer-hosny", artistAr: "تامر حسني",            artistEn: "Tamer Hosny",            genre: "pop",        area: "alamein", venue: "u-arena",    dateSort: "2026-08-13", dateAr: "الخميس 13 أغسطس",   dateEn: "Thu, Aug 13", timeAr: "9:00 م", timeEn: "9:00 PM", base: 850, emoji: "⭐" },
    { id: 2,  slug: "disco",       artistAr: "ديسكو مصر",            artistEn: "Disco Misr",            genre: "shaabi",     area: "dbay",    venue: "dbay",      dateSort: "2026-08-13", dateAr: "الخميس 13 أغسطس",   dateEn: "Thu, Aug 13", timeAr: "10:00 م", timeEn: "10:00 PM", base: 350, emoji: "🪩" },
    { id: 4,  slug: "ramadan",     artistAr: "محمد رمضان",           artistEn: "Mohamed Ramadan",       genre: "mahraganat", area: "marina",  venue: "porto-golf",dateSort: "2026-08-14", dateAr: "الجمعة 14 أغسطس",   dateEn: "Fri, Aug 14", timeAr: "9:00 م", timeEn: "9:00 PM", base: 700, emoji: "👑" },
    { id: 5,  slug: "sherine",     artistAr: "شيرين",                artistEn: "Sherine",               genre: "tarab",      area: "marina",  venue: "porto-golf",dateSort: "2026-08-15", dateAr: "السبت 15 أغسطس",   dateEn: "Sat, Aug 15", timeAr: "9:30 م", timeEn: "9:30 PM", base: 750, emoji: "🎤" },
    { id: 6,  slug: "amr-diab",    artistAr: "عمرو دياب",            artistEn: "Amr Diab",              genre: "pop",        area: "alamein", venue: "u-arena",    dateSort: "2026-08-21", dateAr: "الجمعة 21 أغسطس",   dateEn: "Fri, Aug 21", timeAr: "9:00 م", timeEn: "9:00 PM", base: 900, emoji: "👑" },
    { id: 7,  slug: "elissa",      artistAr: "إليسا وتامر عاشور",    artistEn: "Elissa & Tamer Ashour", genre: "tarab",      area: "alamein", venue: "u-arena",    dateSort: "2026-08-21", dateAr: "الجمعة 21 أغسطس",   dateEn: "Fri, Aug 21", timeAr: "10:00 م", timeEn: "10:00 PM", base: 800, emoji: "🌹" },
    { id: 8,  slug: "nawal",       artistAr: "نوال الزغبي ووائل جسار", artistEn: "Nawal El Zoghbi & Wael Jassar", genre: "tarab", area: "dbay", venue: "dbay", dateSort: "2026-08-21", dateAr: "الجمعة 21 أغسطس", dateEn: "Fri, Aug 21", timeAr: "10:30 م", timeEn: "10:30 PM", base: 650, emoji: "🎶" },
    { id: 9,  slug: "assala",      artistAr: "أصالة نصري",           artistEn: "Assala Nasri",          genre: "tarab",      area: "alamein", venue: "u-arena",    dateSort: "2026-08-22", dateAr: "السبت 22 أغسطس",   dateEn: "Sat, Aug 22", timeAr: "9:30 م", timeEn: "9:30 PM", base: 850, emoji: "🎤" },
    { id: 10, slug: "hamaki",      artistAr: "محمد حماقي",           artistEn: "Mohamed Hamaki",        genre: "pop",        area: "alamein", venue: "u-arena",    dateSort: "2026-08-27", dateAr: "الخميس 27 أغسطس",   dateEn: "Thu, Aug 27", timeAr: "9:00 م", timeEn: "9:00 PM", base: 700, emoji: "🎙️" },
    { id: 11, slug: "cairokee",    artistAr: "كايروكي",              artistEn: "Cairokee",              genre: "rock",       area: "alamein", venue: "u-arena",    dateSort: "2026-08-28", dateAr: "الجمعة 28 أغسطس",   dateEn: "Fri, Aug 28", timeAr: "9:00 م", timeEn: "9:00 PM", base: 600, emoji: "🎸" },
    { id: 12, slug: "khairat",     artistAr: "عمر خيرت",             artistEn: "Omar Khairat",          genre: "tarab",      area: "alamein", venue: "u-arena",    dateSort: "2026-09-03", dateAr: "الخميس 3 سبتمبر",   dateEn: "Thu, Sep 3", timeAr: "9:00 م", timeEn: "9:00 PM", base: 800, emoji: "🎻" },
    { id: 13, slug: "wegz",        artistAr: "ويجز",                 artistEn: "Wegz",                  genre: "mahraganat", area: "alamein", venue: "u-arena",    dateSort: "2026-09-04", dateAr: "الجمعة 4 سبتمبر",   dateEn: "Fri, Sep 4", timeAr: "9:30 م", timeEn: "9:30 PM", base: 650, emoji: "🤖" },
    { id: 14, slug: "shaker",      artistAr: "هاني شاكر",            artistEn: "Hany Shaker",           genre: "tarab",      area: "alamein", venue: "u-arena",    dateSort: "2026-09-10", dateAr: "الخميس 10 سبتمبر",   dateEn: "Thu, Sep 10", timeAr: "9:00 م", timeEn: "9:00 PM", base: 450, emoji: "🕺" },
    { id: 15, slug: "massar",      artistAr: "مسار إجباري",          artistEn: "Massar Egbari",         genre: "rock",       area: "alamein", venue: "marassi",    dateSort: "2026-09-10", dateAr: "الخميس 10 سبتمبر",   dateEn: "Thu, Sep 10", timeAr: "8:30 م", timeEn: "8:30 PM", base: 400, emoji: "🌊" },
    { id: 16, slug: "pablo",       artistAr: "مروان بابلو وليجي",    artistEn: "Marwan Pablo & Lege-Cy", genre: "mahraganat", area: "alamein", venue: "u-arena", dateSort: "2026-09-11", dateAr: "الجمعة 11 سبتمبر",   dateEn: "Fri, Sep 11", timeAr: "10:00 م", timeEn: "10:00 PM", base: 600, emoji: "🧠" },
    { id: 17, slug: "hakim",       artistAr: "حكيم",                 artistEn: "Hakim",                 genre: "shaabi",     area: "alamein", venue: "downtown",  dateSort: "2026-09-11", dateAr: "الجمعة 11 سبتمبر",   dateEn: "Fri, Sep 11", timeAr: "9:30 م", timeEn: "9:30 PM", base: 500, emoji: "🪕" },
    { id: 18, slug: "angham",      artistAr: "أنغام",                artistEn: "Angham",                genre: "tarab",      area: "alamein", venue: "u-arena",    dateSort: "2026-09-18", dateAr: "الجمعة 18 سبتمبر",   dateEn: "Fri, Sep 18", timeAr: "9:00 م", timeEn: "9:00 PM", base: 700, emoji: "🌸" },
    { id: 19, slug: "essam-sasa",  artistAr: "عصام صاصا",            artistEn: "Essam Sasa",            genre: "mahraganat", area: "alamein", venue: "downtown",  dateSort: "2026-09-18", dateAr: "الجمعة 18 سبتمبر",   dateEn: "Fri, Sep 18", timeAr: "11:00 م", timeEn: "11:00 PM", base: 400, emoji: "🔥" },
    { id: 20, slug: "hamza",       artistAr: "حمزة نمرة",            artistEn: "Hamza Namira",          genre: "rock",       area: "alamein", venue: "downtown",  dateSort: "2026-09-24", dateAr: "الخميس 24 سبتمبر",   dateEn: "Thu, Sep 24", timeAr: "8:30 م", timeEn: "8:30 PM", base: 450, emoji: "🪗" },
    { id: 21, slug: "bahaa",       artistAr: "بهاء سلطان",           artistEn: "Bahaa Sultan",          genre: "pop",        area: "marina",  venue: "porto-golf",dateSort: "2026-09-24", dateAr: "الخميس 24 سبتمبر",   dateEn: "Thu, Sep 24", timeAr: "10:00 م", timeEn: "10:00 PM", base: 550, emoji: "🌙" },
    { id: 22, slug: "mounir",      artistAr: "محمد منير",            artistEn: "Mohamed Mounir",        genre: "tarab",      area: "alamein", venue: "downtown",  dateSort: "2026-09-25", dateAr: "الجمعة 25 سبتمبر",   dateEn: "Fri, Sep 25", timeAr: "8:30 م", timeEn: "8:30 PM", base: 500, emoji: "🎻" },
    { id: 23, slug: "ahmed-saad",  artistAr: "أحمد سعد",             artistEn: "Ahmed Saad",            genre: "shaabi",     area: "marina",  venue: "porto-golf",dateSort: "2026-09-26", dateAr: "السبت 26 سبتمبر",   dateEn: "Sat, Sep 26", timeAr: "10:00 م", timeEn: "10:00 PM", base: 550, emoji: "💃" },
    /* -------- Trending + classic concerts (added) -------- */
    { id: 24, slug: "ramy-sabry",  artistAr: "رامي صبري",            artistEn: "Ramy Sabry",            genre: "pop",        area: "alamein", venue: "u-arena",    dateSort: "2026-10-01", dateAr: "الخميس 1 أكتوبر",   dateEn: "Thu, Oct 1", timeAr: "9:00 م", timeEn: "9:00 PM", base: 700, emoji: "🎶" },
    { id: 25, slug: "ramy-gamal",  artistAr: "رامي جمال",            artistEn: "Ramy Gamal",            genre: "tarab",      area: "marina",  venue: "porto-golf",dateSort: "2026-10-02", dateAr: "الجمعة 2 أكتوبر",   dateEn: "Fri, Oct 2", timeAr: "9:00 م", timeEn: "9:00 PM", base: 600, emoji: "🎤" },
    { id: 26, slug: "mostafa-el-gen", artistAr: "مصطفى الجين",       artistEn: "Mostafa El Gen",        genre: "mahraganat", area: "dbay",    venue: "dbay",      dateSort: "2026-10-02", dateAr: "الجمعة 2 أكتوبر",   dateEn: "Fri, Oct 2", timeAr: "11:00 م", timeEn: "11:00 PM", base: 350, emoji: "⚡" },
    { id: 27, slug: "hamo-morshedy", artistAr: "حمود المرشدي",       artistEn: "Hamo El Morshedy",      genre: "mahraganat", area: "alamein", venue: "downtown",  dateSort: "2026-10-03", dateAr: "السبت 3 أكتوبر",    dateEn: "Sat, Oct 3", timeAr: "11:00 م", timeEn: "11:00 PM", base: 400, emoji: "🔥" },
    { id: 28, slug: "hamo-bika",   artistAr: "حمودة بيكا",           artistEn: "Hamo Bika",             genre: "shaabi",     area: "dbay",    venue: "dbay",      dateSort: "2026-10-03", dateAr: "السبت 3 أكتوبر",    dateEn: "Sat, Oct 3", timeAr: "10:00 م", timeEn: "10:00 PM", base: 400, emoji: "💥" },
    { id: 29, slug: "hamo-tikha",  artistAr: "حمودة التيكها",        artistEn: "Hamo El Tikha",         genre: "mahraganat", area: "alamein", venue: "downtown",  dateSort: "2026-10-08", dateAr: "الخميس 8 أكتوبر",   dateEn: "Thu, Oct 8", timeAr: "11:00 م", timeEn: "11:00 PM", base: 350, emoji: "🧨" },
    { id: 31, slug: "afroto",      artistAr: "أفروتو",               artistEn: "Afroto",                genre: "mahraganat", area: "alamein", venue: "u-arena",    dateSort: "2026-10-09", dateAr: "الجمعة 9 أكتوبر",   dateEn: "Fri, Oct 9", timeAr: "10:00 م", timeEn: "10:00 PM", base: 500, emoji: "🎤" },
    { id: 32, slug: "karim-cristiano", artistAr: "كريم كريستيانو",   artistEn: "Karim Cristiano",       genre: "mahraganat", area: "alamein", venue: "downtown",  dateSort: "2026-10-10", dateAr: "السبت 10 أكتوبر",   dateEn: "Sat, Oct 10", timeAr: "11:00 م", timeEn: "11:00 PM", base: 400, emoji: "👑" },
    { id: 33, slug: "hassan-shakosh", artistAr: "حسن شاكوش",         artistEn: "Hassan Shakosh",        genre: "shaabi",     area: "dbay",    venue: "dbay",      dateSort: "2026-10-10", dateAr: "السبت 10 أكتوبر",   dateEn: "Sat, Oct 10", timeAr: "10:00 م", timeEn: "10:00 PM", base: 350, emoji: "🎺" },
    { id: 34, slug: "madfaagya",   artistAr: "المدفعجية",            artistEn: "El Madfaagya",          genre: "mahraganat", area: "alamein", venue: "downtown",  dateSort: "2026-10-15", dateAr: "الخميس 15 أكتوبر",  dateEn: "Thu, Oct 15", timeAr: "11:30 م", timeEn: "11:30 PM", base: 300, emoji: "💣" },
    { id: 36, slug: "mohamed-fouad", artistAr: "محمد فؤاد",          artistEn: "Mohamed Fouad",         genre: "pop",        area: "alamein", venue: "u-arena",    dateSort: "2026-10-16", dateAr: "الجمعة 16 أكتوبر",  dateEn: "Fri, Oct 16", timeAr: "9:00 م", timeEn: "9:00 PM", base: 650, emoji: "🎙️" },
    { id: 37, slug: "mostafa-amar", artistAr: "مصطفى قمر",           artistEn: "Mostafa Amar",          genre: "pop",        area: "marina",  venue: "porto-golf",dateSort: "2026-10-17", dateAr: "السبت 17 أكتوبر",   dateEn: "Sat, Oct 17", timeAr: "9:00 م", timeEn: "9:00 PM", base: 550, emoji: "🕺" },
    { id: 38, slug: "tamer-ashour", artistAr: "تامر عاشور",          artistEn: "Tamer Ashour",          genre: "tarab",      area: "alamein", venue: "u-arena",    dateSort: "2026-10-23", dateAr: "الجمعة 23 أكتوبر",  dateEn: "Fri, Oct 23", timeAr: "9:30 م", timeEn: "9:30 PM", base: 750, emoji: "🌹" },
    { id: 39, slug: "lecy",        artistAr: "ليجي",                 artistEn: "Lege-Cy",               genre: "mahraganat", area: "alamein", venue: "downtown",  dateSort: "2026-10-24", dateAr: "السبت 24 أكتوبر",   dateEn: "Sat, Oct 24", timeAr: "11:00 م", timeEn: "11:00 PM", base: 450, emoji: "⚡" }
  ]
};
