/* ============================================================
   CONFIG — edit links here. To go live on Google Play Production,
   change ANDROID_PLAY_STORE_LIVE to true. That is the only switch.
   Leave TELEGRAM_URL as "" to hide the Telegram button.
   ============================================================ */
const ANDROID_PLAY_STORE_LIVE = false;

const CONFIG = {
  IOS_APP_STORE_URL: "https://apps.apple.com/app/id6757632654",
  ANDROID_APK_URL: "https://github.com/HundefraN/zamar-releases/releases/download/v1.1.11/Zamar_Pro_v1.1.11.apk",
  TELEGRAM_URL: "",
  PLAY_STORE_PROD_URL: "https://play.google.com/store/apps/details?id=com.hundefra.zamar.app",
  PLAY_STORE_TESTING_URL: "https://play.google.com/apps/testing/com.hundefra.zamar.app",
  GOOGLE_GROUP_URL: "https://groups.google.com/g/zamar-pro-android-early-access",
  ANDROID_VERSION: "1.1.11",
  SITE_URL: "https://zamar.app",
  DEVELOPER_URL: "https://eben-dev.vercel.app",
};

const STRINGS = {
  en: {
    langToggle: "አማርኛ",
    navHow: "How it works",
    navFeatures: "Features",
    navDownload: "Download",
    getApp: "Get the app",
    eyebrow: "Official download",
    heroPre: "Find your",
    heroPost: "",
    roles: ["musician.", "singer.", "producer.", "studio."],
    title: "Download Zamar Pro",
    lede: "Connect with verified musicians, singers, producers, and recording studios.",
    chipMusicians: "Musicians",
    chipSingers: "Singers",
    chipProducers: "Producers",
    chipStudios: "Studios",
    rMusician: "Musician",
    rSinger: "Singer",
    rProducer: "Producer",
    rStudio: "Studio",
    iosSmall: "Download on the",
    iosBig: "App Store",
    apkSmall: "Direct download · v{version}",
    apkBig: "Zamar Pro for Android",
    androidBig: "Android APK",
    playSmall: "Get it on",
    playBig: "Google Play",
    androidSecondary: "Using Android? Download here",
    ctaQr: "On your computer? Scan the QR code",
    proof: "Verified musicians, singers, producers & studios",
    telegramCta: "Download via Telegram Channel",
    step1: "Tap Download anyway",
    step2: "Open file",
    step3: "Tap Install",
    earlySummary: "Prefer Google Play Early Access?",
    earlyStep1: "Join the Google Group",
    earlyStep2: "Open the Play Store testing page",
    joinGroup: "Join group",
    openTesting: "Open testing page",
    mockHello: "Good Evening,",
    mockProjects: "Your Projects",
    mockAgo: "3 Days ago",
    mockExplore: "Explore & Connect",
    mockArrangers: "Arrangers",
    mockInstruments: "Live Instruments",
    mockEngineers: "Sound Engineers",
    mockFeatured: "Featured",
    mockHome: "Home",
    mockDemo: "Vocal demo",
    floatVerified: "Verified profile",
    floatPlaying: "Now playing",
    floatConnected: "New connection",
    howKicker: "How it works",
    howTitle: "From idea to sound in three steps.",
    how1T: "Download the app",
    how1C: "Install Zamar Pro on iPhone or Android in seconds.",
    how2T: "Find the right talent",
    how2C: "Browse verified musicians, singers, producers, and studios.",
    how3T: "Connect and create",
    how3C: "Reach out directly and start making music together.",
    featKicker: "Why Zamar Pro",
    featTitle: "Built for people who make music.",
    f1T: "Verified talent",
    f1C: "Work with confidence. Profiles are verified, so you know who you're connecting with.",
    f2T: "Every role, one app",
    f2C: "Musicians, singers, producers, and recording studios, all in one place.",
    f3T: "Connect directly",
    f3C: "Reach the talent you need without the back-and-forth.",
    f4T: "iPhone & Android",
    f4C: "Available on the App Store and as a direct Android download.",
    dlKicker: "Get started",
    dlCopy: "Choose your device. It only takes a moment.",
    iphone: "iPhone",
    android: "Android",
    iosCardTitle: "App Store",
    iosCardCopy: "One tap to install Zamar Pro on iPhone.",
    apkCardTitle: "Direct APK",
    apkCardCopy: "Install v{version} now, then follow the 3 steps.",
    playCardTitle: "Google Play",
    playCardCopy: "Install Zamar Pro from the official Play Store listing.",
    scanKicker: "Phone camera",
    scanTitle: "Scan to open",
    privacy: "Privacy Policy",
    terms: "Terms",
    deleteAccount: "Account Deletion",
    childSafety: "Child Safety",
    support: "Support",
    fine: "Zamar Pro is for adults 18 and older.",
    developedBy: "Developed by:",
    dlGuideTitle: "Download started!",
    dlGuideSub: "Zamar Pro for Android · v{version}",
    dlGuideMsg: "Tap 'Open' when it finishes → tap 'Install'",
    dlGuideTip: 'If asked, tap "Download anyway"',
    dlGuideRetry: "Download again",
    dlGuideClose: "Close download guide",
    docTitle: "Zamar Pro — Download the music collaboration app",
    docDesc: "Download Zamar Pro, the official app connecting clients with verified musicians, singers, producers, and recording studios.",
  },
  am: {
    langToggle: "English",
    navHow: "እንዴት ይሠራል",
    navFeatures: "ባሕርያት",
    navDownload: "ያውርዱ",
    getApp: "መተግበሪያውን ያውርዱ",
    eyebrow: "ይፋዊ የማውረጃ ገጽ",
    heroPre: "",
    heroPost: "ያግኙ።",
    roles: ["ሙዚቀኛዎን", "ዘማሪዎን", "ፕሮዲውሰርዎን", "ስቱዲዮዎን"],
    title: "ዛማር ፕሮን ያውርዱ",
    lede: "ከተረጋገጡ ሙዚቀኞች፣ ዘማሪዎች፣ ፕሮዲውሰሮች እና የቀረጻ ስቱዲዮዎች ጋር ይገናኙ።",
    chipMusicians: "ሙዚቀኞች",
    chipSingers: "ዘማሪዎች",
    chipProducers: "ፕሮዲውሰሮች",
    chipStudios: "ስቱዲዮዎች",
    rMusician: "ሙዚቀኛ",
    rSinger: "ዘማሪ",
    rProducer: "ፕሮዲውሰር",
    rStudio: "ስቱዲዮ",
    iosSmall: "አሁን ያውርዱ",
    iosBig: "አፕ ስቶር",
    apkSmall: "ቀጥተኛ ማውረጃ · v{version}",
    apkBig: "ዛማር ፕሮ ለአንድሮይድ",
    androidBig: "የአንድሮይድ APK",
    playSmall: "አሁን ያውርዱ",
    playBig: "ጉግል ፕሌይ",
    androidSecondary: "አንድሮይድ ይጠቀማሉ? ከዚህ ያውርዱ",
    ctaQr: "ኮምፒውተር እየተጠቀሙ ነው? QR ኮዱን ስካን ያድርጉ",
    proof: "የተረጋገጡ ሙዚቀኞች፣ ዘማሪዎች፣ ፕሮዲውሰሮች እና ስቱዲዮዎች",
    telegramCta: "በቴሌግራም ቻናል ያውርዱ",
    step1: "Download anyway የሚለውን ይንኩ",
    step2: "ፋይሉን ይክፈቱ",
    step3: "Install የሚለውን ይንኩ",
    earlySummary: "በጉግል ፕሌይ ቀድመው ማውረድን ይመርጣሉ?",
    earlyStep1: "የጉግል ቡድኑን ይቀላቀሉ",
    earlyStep2: "የፕሌይ ስቶር የሙከራ ገጹን ይክፈቱ",
    joinGroup: "ቡድኑን ይቀላቀሉ",
    openTesting: "የሙከራ ገጹን ይክፈቱ",
    mockHello: "እንደምን አመሹ፣",
    mockProjects: "ፕሮጀክቶችዎ",
    mockAgo: "ከ3 ቀናት በፊት",
    mockExplore: "ይፈልጉና ይገናኙ",
    mockArrangers: "አቀናባሪዎች",
    mockInstruments: "የቀጥታ ሙዚቃ መሣሪያዎች",
    mockEngineers: "የድምፅ መሐንዲሶች",
    mockFeatured: "ተመራጭ",
    mockHome: "መነሻ",
    mockDemo: "የድምፅ ናሙና",
    floatVerified: "የተረጋገጠ መገለጫ",
    floatPlaying: "አሁን በመደመጥ ላይ",
    floatConnected: "አዲስ ግንኙነት",
    howKicker: "እንዴት ይሠራል",
    howTitle: "ከሐሳብ ወደ ድምፅ በሦስት ደረጃዎች።",
    how1T: "መተግበሪያውን ያውርዱ",
    how1C: "ዛማር ፕሮን በአይፎን ወይም በአንድሮይድ ላይ በሰከንዶች ውስጥ ይጫኑ።",
    how2T: "ትክክለኛውን ባለሙያ ያግኙ",
    how2C: "የተረጋገጡ ሙዚቀኞችን፣ ዘማሪዎችን፣ ፕሮዲውሰሮችን እና ስቱዲዮዎችን ይመልከቱ።",
    how3T: "ይገናኙና አብረው ይሥሩ",
    how3C: "በቀጥታ ያነጋግሯቸውና ሙዚቃ መሥራት ይጀምሩ።",
    featKicker: "ለምን ዛማር ፕሮ",
    featTitle: "ሙዚቃ ለሚሠሩ ሰዎች የተዘጋጀ።",
    f1T: "የተረጋገጡ ባለሙያዎች",
    f1C: "በልበ ሙሉነት ይሥሩ። መገለጫዎቹ የተረጋገጡ ስለሆኑ ከማን ጋር እንደሚገናኙ ያውቃሉ።",
    f2T: "ሁሉም ሙያዎች በአንድ መተግበሪያ",
    f2C: "ሙዚቀኞች፣ ዘማሪዎች፣ ፕሮዲውሰሮች እና የቀረጻ ስቱዲዮዎች፣ ሁሉም በአንድ ቦታ።",
    f3T: "በቀጥታ ይገናኙ",
    f3C: "የሚፈልጉትን ባለሙያ ያለ ውጣ ውረድ ያግኙ።",
    f4T: "አይፎን እና አንድሮይድ",
    f4C: "በአፕ ስቶር ላይ ይገኛል፤ ለአንድሮይድ ደግሞ በቀጥታ ማውረድ ይችላሉ።",
    dlKicker: "ይጀምሩ",
    dlCopy: "መሣሪያዎን ይምረጡ። ጥቂት ጊዜ ብቻ ይወስዳል።",
    iphone: "አይፎን",
    android: "አንድሮይድ",
    iosCardTitle: "አፕ ስቶር",
    iosCardCopy: "ዛማር ፕሮን በአይፎን ላይ በአንድ ንክኪ ይጫኑ።",
    apkCardTitle: "ቀጥተኛ APK",
    apkCardCopy: "ስሪት {version}ን አሁን ይጫኑ፤ ከዚያም ሦስቱን ደረጃዎች ይከተሉ።",
    playCardTitle: "ጉግል ፕሌይ",
    playCardCopy: "ዛማር ፕሮን ከይፋዊው የፕሌይ ስቶር ገጽ ይጫኑ።",
    scanKicker: "የስልክ ካሜራ",
    scanTitle: "ለመክፈት ስካን ያድርጉ",
    privacy: "የግላዊነት ፖሊሲ",
    terms: "የአጠቃቀም ውል",
    deleteAccount: "መለያ መሰረዝ",
    childSafety: "የሕፃናት ደህንነት",
    support: "እገዛ",
    fine: "ዛማር ፕሮ ዕድሜያቸው 18 ዓመት እና ከዚያ በላይ ለሆኑ አዋቂዎች ነው።",
    developedBy: "የተዘጋጀው በ:",
    dlGuideTitle: "ማውረድ ተጀምሯል!",
    dlGuideSub: "ዛማር ፕሮ ለአንድሮይድ · v{version}",
    dlGuideMsg: "ሲጠናቀቅ 'Open' የሚለውን ይንኩ → 'Install' የሚለውን ይንኩ",
    dlGuideTip: 'ከተጠየቁ "Download anyway" የሚለውን ይንኩ',
    dlGuideRetry: "እንደገና ያውርዱ",
    dlGuideClose: "የማውረጃ መመሪያውን ይዝጉ",
    docTitle: "ዛማር ፕሮ — የሙዚቃ ትብብር መተግበሪያውን ያውርዱ",
    docDesc: "ዛማር ፕሮን ያውርዱ — ደንበኞችን ከተረጋገጡ ሙዚቀኞች፣ ዘማሪዎች፣ ፕሮዲውሰሮች እና የቀረጻ ስቱዲዮዎች ጋር የሚያገናኝ ይፋዊ መተግበሪያ።",
  },
};

var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

function detectOS() {
  var ua = navigator.userAgent || "";
  var iOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  if (iOS) return "ios";
  if (/Android/i.test(ua)) return "android";
  return "desktop";
}

function currentLang() {
  try {
    var saved = localStorage.getItem("zamar-lang");
    if (saved === "am" || saved === "en") return saved;
  } catch (e) { }
  return (navigator.language || "").toLowerCase().indexOf("am") === 0 ? "am" : "en";
}

function fill(text, version) {
  return String(text).replace(/\{version\}/g, version);
}

function applyLinks() {
  var androidHref = ANDROID_PLAY_STORE_LIVE ? CONFIG.PLAY_STORE_PROD_URL : CONFIG.ANDROID_APK_URL;
  var map = {
    ios: CONFIG.IOS_APP_STORE_URL,
    apk: CONFIG.ANDROID_APK_URL,
    play: CONFIG.PLAY_STORE_PROD_URL,
    android: androidHref,
    telegram: CONFIG.TELEGRAM_URL,
    group: CONFIG.GOOGLE_GROUP_URL,
    testing: CONFIG.PLAY_STORE_TESTING_URL,
    developer: CONFIG.DEVELOPER_URL,
  };

  document.querySelectorAll("[data-link]").forEach(function (el) {
    var key = el.getAttribute("data-link");
    if (map[key]) el.setAttribute("href", map[key]);
  });

  var telegramOn = Boolean(CONFIG.TELEGRAM_URL && CONFIG.TELEGRAM_URL.trim());
  document.querySelectorAll(".telegram-btn").forEach(function (el) {
    el.hidden = !telegramOn;
    if (telegramOn) {
      el.setAttribute("href", CONFIG.TELEGRAM_URL);
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener");
    }
  });

  document.documentElement.dataset.play = ANDROID_PLAY_STORE_LIVE ? "live" : "apk";
  document.querySelectorAll(".android-play").forEach(function (el) {
    el.hidden = !ANDROID_PLAY_STORE_LIVE;
  });
}

/* ---------- Hero role rotator ---------- */
var rotator = { el: null, index: 0, timer: 0 };

function setRole(i, animate) {
  var dict = STRINGS[document.documentElement.lang] || STRINGS.en;
  var el = rotator.el;
  if (!el) return;
  rotator.index = i % dict.roles.length;
  var word = dict.roles[rotator.index];
  if (!animate || reduceMotion) {
    el.textContent = word;
    return;
  }
  el.classList.add("is-out");
  setTimeout(function () {
    el.textContent = word;
    el.classList.remove("is-out");
    el.classList.add("is-in");
    void el.offsetWidth;
    el.classList.remove("is-in");
  }, 420);
}

function startRotator() {
  rotator.el = document.getElementById("rotator");
  if (!rotator.el || reduceMotion) return;
  clearInterval(rotator.timer);
  rotator.timer = setInterval(function () {
    if (!document.hidden) setRole(rotator.index + 1, true);
  }, 2600);
}

function applyLang(lang) {
  var dict = STRINGS[lang] || STRINGS.en;
  document.documentElement.lang = lang;
  document.documentElement.dataset.lang = lang;
  document.title = dict.docTitle;

  var desc = document.querySelector('meta[name="description"]');
  if (desc) desc.setAttribute("content", dict.docDesc);

  document.querySelectorAll("[data-i18n]").forEach(function (el) {
    var key = el.getAttribute("data-i18n");
    if (key in dict) el.textContent = fill(dict[key], CONFIG.ANDROID_VERSION);
  });

  document.querySelectorAll("[data-i18n-guide]").forEach(function (el) {
    var key = el.getAttribute("data-i18n-guide");
    if (key in dict) renderGuideMsg(el, fill(dict[key], CONFIG.ANDROID_VERSION));
  });

  var closeBtn = document.getElementById("dlGuideClose");
  if (closeBtn && dict.dlGuideClose) {
    closeBtn.setAttribute("aria-label", dict.dlGuideClose);
  }

  document.querySelectorAll(".headline .line").forEach(function (line) {
    line.hidden = !line.textContent.trim();
  });

  setRole(rotator.index, false);

  try {
    localStorage.setItem("zamar-lang", lang);
  } catch (e) { }
}

function renderGuideMsg(el, text) {
  el.textContent = "";
  var parts = String(text).split(/('[^']+'|→)/g);
  parts.forEach(function (part) {
    if (!part) return;
    if (part === "→") {
      var arrow = document.createElement("span");
      arrow.className = "dl-guide-arrow";
      arrow.textContent = "→";
      el.appendChild(arrow);
    } else if (part.length > 2 && part[0] === "'" && part[part.length - 1] === "'") {
      var chip = document.createElement("b");
      chip.className = "dl-guide-key";
      chip.textContent = part;
      el.appendChild(chip);
    } else {
      el.appendChild(document.createTextNode(part));
    }
  });
}

/* ---------- Android APK download guide ---------- */
function initDownloadGuide() {
  var guide = document.getElementById("dlGuide");
  var closeBtn = document.getElementById("dlGuideClose");
  if (!guide) return;

  var hideTimer = 0;

  function showGuide() {
    clearTimeout(hideTimer);
    guide.hidden = false;
    guide.classList.remove("is-pulsing");
    void guide.offsetWidth;
    guide.classList.add("is-open", "is-pulsing");
  }

  function hideGuide() {
    guide.classList.remove("is-open", "is-pulsing");
    clearTimeout(hideTimer);
    hideTimer = setTimeout(function () {
      if (!guide.classList.contains("is-open")) guide.hidden = true;
    }, reduceMotion ? 0 : 320);
  }

  document.addEventListener("click", function (e) {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var link = e.target && e.target.closest ? e.target.closest("a[data-link]") : null;
    if (!link) return;
    var kind = link.getAttribute("data-link");
    var isApk = kind === "apk" || (kind === "android" && !ANDROID_PLAY_STORE_LIVE);
    if (isApk) showGuide();
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", hideGuide);
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && guide.classList.contains("is-open")) {
      hideGuide();
    }
  });
}

/* ---------- Sticky nav state ---------- */
function initNav() {
  var nav = document.getElementById("nav");
  if (!nav) return;
  var ticking = false;
  function update() {
    nav.classList.toggle("is-scrolled", window.scrollY > 8);
    ticking = false;
  }
  window.addEventListener("scroll", function () {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }, { passive: true });
  update();
}

/* ---------- Scroll reveal ---------- */
function initReveal() {
  var items = document.querySelectorAll("[data-reveal]");
  if (!("IntersectionObserver" in window) || reduceMotion) {
    items.forEach(function (el) { el.classList.add("is-in"); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-in");
        io.unobserve(entry.target);
      }
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
  items.forEach(function (el) { io.observe(el); });
}

/* ---------- Pointer effects (desktop only) ---------- */
function initPointer() {
  if (!finePointer || reduceMotion) return;

  var visual = document.getElementById("heroVisual");
  var hero = visual && visual.closest(".hero");
  if (visual && hero) {
    var target = { x: 0, y: 0 };
    var frame = 0;
    hero.addEventListener("pointermove", function (e) {
      var r = visual.getBoundingClientRect();
      target.x = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (r.width / 2)));
      target.y = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / (r.height / 2)));
      if (!frame) frame = requestAnimationFrame(applyTilt);
    });
    hero.addEventListener("pointerleave", function () {
      target.x = 0;
      target.y = 0;
      if (!frame) frame = requestAnimationFrame(applyTilt);
    });
    function applyTilt() {
      frame = 0;
      var s = visual.style;
      s.setProperty("--ry", (target.x * 9).toFixed(2) + "deg");
      s.setProperty("--rx", (target.y * -7).toFixed(2) + "deg");
      s.setProperty("--px", target.x.toFixed(3));
      s.setProperty("--py", target.y.toFixed(3));
    }
  }

  document.querySelectorAll(".spot").forEach(function (card) {
    card.addEventListener("pointermove", function (e) {
      var r = card.getBoundingClientRect();
      card.style.setProperty("--x", e.clientX - r.left + "px");
      card.style.setProperty("--y", e.clientY - r.top + "px");
    });
  });
}

/* ---------- Live spectrum canvas ---------- */
function initSpectrum() {
  var canvas = document.getElementById("spectrum");
  if (!canvas || !canvas.getContext) return;
  var ctx = canvas.getContext("2d");
  var w = 0, h = 0, bars = 0, vals, grad, raf = 0, running = false, visible = false;
  var pointerX = -1, pointerBoost = 0;
  var start = performance.now();
  var BAR = 3, GAP = 4;

  function resize() {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    if (!w || !h) return;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    bars = Math.floor(w / (BAR + GAP));
    vals = new Float32Array(bars);
    grad = ctx.createLinearGradient(0, 0, w, 0);
    grad.addColorStop(0, "#6b93ff");
    grad.addColorStop(0.5, "#5fc9b4");
    grad.addColorStop(1, "#8ff08b");
    draw(start + 1200, true);
  }

  function draw(now, instant) {
    var t = (now - start) / 1000;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = grad;
    var offset = (w - bars * (BAR + GAP) + GAP) / 2;
    pointerBoost += ((pointerX >= 0 ? 1 : 0) - pointerBoost) * 0.08;
    for (var i = 0; i < bars; i++) {
      var x = i / bars;
      var env = Math.pow(Math.sin(Math.PI * x), 0.7);
      var n =
        Math.sin(x * 23 + t * 2.3) * 0.45 +
        Math.sin(x * 51 - t * 3.7) * 0.3 +
        Math.sin(x * 9 + t * 1.1) * 0.25;
      var v = (0.12 + 0.88 * Math.abs(n)) * (0.25 + 0.75 * env);
      if (pointerBoost > 0.01 && pointerX >= 0) {
        var d = x - pointerX;
        v += Math.exp(-(d * d) / 0.002) * 0.55 * pointerBoost;
      }
      vals[i] = instant ? v : vals[i] + (v - vals[i]) * 0.18;
      var bh = Math.max(2, Math.min(1, vals[i]) * h * 0.92);
      ctx.globalAlpha = 0.35 + 0.65 * env;
      ctx.fillRect(offset + i * (BAR + GAP), (h - bh) / 2, BAR, bh);
    }
    ctx.globalAlpha = 1;
  }

  function loop(now) {
    draw(now, false);
    raf = requestAnimationFrame(loop);
  }

  function setRunning(on) {
    if (reduceMotion) return;
    if (on && !running) {
      running = true;
      raf = requestAnimationFrame(loop);
    } else if (!on && running) {
      running = false;
      cancelAnimationFrame(raf);
    }
  }

  if ("ResizeObserver" in window) new ResizeObserver(resize).observe(canvas);
  else window.addEventListener("resize", resize);
  resize();

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      visible = entries[0].isIntersecting;
      setRunning(visible && !document.hidden);
    }).observe(canvas);
  } else {
    visible = true;
    setRunning(true);
  }
  document.addEventListener("visibilitychange", function () {
    setRunning(visible && !document.hidden);
  });

  if (finePointer) {
    var wrap = canvas.parentElement;
    window.addEventListener("pointermove", function (e) {
      var r = wrap.getBoundingClientRect();
      var near = e.clientY > r.top - 160 && e.clientY < r.bottom + 160;
      pointerX = near ? (e.clientX - r.left) / r.width : -1;
    }, { passive: true });
  }
}

function init() {
  document.documentElement.dataset.os = detectOS();
  rotator.el = document.getElementById("rotator");
  applyLinks();
  applyLang(currentLang());

  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  var toggle = document.getElementById("langToggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      applyLang(document.documentElement.lang === "am" ? "en" : "am");
    });
  }

  initNav();
  initDownloadGuide();
  initReveal();
  initPointer();
  initSpectrum();
  startRotator();
}

init();
