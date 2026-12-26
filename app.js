/* خدماتي — موقع العميل. طبقة مشتركة: الاتصال بالـAPI، الهوية، التنقل، التنسيق. */
(function () {
  "use strict";

  var API = window.KH_API_BASE || "https://api-production-e8afb08e.up.railway.app/api/v1";
  var TOKEN_KEY = "khadamati_token";
  var USER_KEY = "khadamati_user";
  var SESS_KEY = "khadamati_session";
  var CACHE_KEY = "khadamati_config_v1";
  var CUR_KEY = "khadamati_currency";
  var CUR_DEFAULT = "OMR";
  var CUR_SYMBOLS = { OMR: "ر.ع", SAR: "ر.س", AED: "د.إ", USD: "$", EUR: "€" };
  var CUR_NAMES = { EGP: "الريال العماني", OMR: "الريال العماني", SAR: "الريال السعودي", AED: "الدرهم الإماراتي", USD: "الدولار الأمريكي", EUR: "اليورو" };
  var CUR_FALLBACK_DECIMALS = { OMR: 3, SAR: 2, AED: 2, USD: 2, EUR: 2 };
  var CUR_STATE = { currency: "", decimals: 3, rate: null, baseDecimals: 2, baseCurrency: "", rates: null };

  /* ---------- icons ---------- */
  var S = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">';
  var ICONS = {
    "snow-outline": S + '<path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9"/><path d="M12 6.5 9.6 4.4M12 6.5l2.4-2.1M12 17.5l-2.4 2.1M12 17.5l2.4 2.1"/></svg>',
    "water-outline": S + '<path d="M12 3.5s6 6.4 6 10.2a6 6 0 0 1-12 0C6 9.9 12 3.5 12 3.5Z"/></svg>',
    "flash-outline": S + '<path d="M13.5 3 6 13.5h5l-.8 7.5 7.8-10.7h-5.2L13.5 3Z"/></svg>',
    "color-palette-outline": S + '<path d="M12 3.5a8.5 8.5 0 1 0 0 17c1.4 0 2-.9 2-1.8 0-1.6-1.7-1.8-1.7-3.2 0-1.1.9-1.9 2-1.9h2.1a4.6 4.6 0 0 0 4.6-4.6C21 5.7 17 3.5 12 3.5Z"/><circle cx="8" cy="10" r="1.1" fill="currentColor" stroke="none"/><circle cx="12" cy="7.6" r="1.1" fill="currentColor" stroke="none"/><circle cx="15.6" cy="9.4" r="1.1" fill="currentColor" stroke="none"/></svg>',
    "hammer-outline": S + '<path d="M14.5 5.5 18 9M4 20l6.5-6.5M9.5 4.5l3 3-2.2 2.2-3-3zM12.5 7.5 20 15l-2.5 2.5-7.5-7.5z"/></svg>',
    "home-outline": S + '<path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1v-9.5Z"/></svg>',
    "construct-outline": S + '<path d="M14.5 3.5 9 9l1.8 1.8 5.5-5.5-1.8-1.8ZM8 11.5l4.5 4.5M6.5 14 4 16.5 7.5 20l2.5-2.5"/><circle cx="17" cy="17" r="3.2"/></svg>',
    "build-outline": S + '<rect x="4" y="4" width="16" height="16" rx="2.5"/><path d="M9 4v16M4 10h5"/></svg>',
    "hardware-chip-outline": S + '<rect x="7" y="7" width="10" height="10" rx="2"/><path d="M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4"/></svg>',
    "sparkles-outline": S + '<path d="M12 3.5 13.7 9l5.5 1.7-5.5 1.7L12 18l-1.7-5.6L4.8 10.7 10.3 9 12 3.5Z"/><path d="M18.5 16.5 19.2 18.4 21 19l-1.8.7-.7 1.8-.7-1.8L16 19l1.8-.6.7-1.9Z"/></svg>',
    "bug-outline": S + '<rect x="7" y="8" width="10" height="12" rx="5"/><path d="M9.5 8V6.5a2.5 2.5 0 0 1 5 0V8M4 12h3M17 12h3M4.5 17h2.5M17 17h2.5M5 7.5 7 9M19 7.5 17 9"/></svg>',
    "cube-outline": S + '<path d="M12 3.2 20 7.6v8.8L12 20.8 4 16.4V7.6l8-4.4Z"/><path d="M4 7.6 12 12l8-4.4M12 12v8.8"/></svg>',
    "wifi-outline": S + '<path d="M3.5 9.2a13 13 0 0 1 17 0M6.8 12.6a8.6 8.6 0 0 1 10.4 0M10 16a4.2 4.2 0 0 1 4 0"/><circle cx="12" cy="19" r="1.2" fill="currentColor" stroke="none"/></svg>',
    "leaf-outline": S + '<path d="M20 4c0 8-5 12.5-11 12.5-2.4 0-4-1.2-4-3.2C5 8.6 10.5 4.4 20 4Z"/><path d="M4 20c2.5-4.5 6-7.5 10-9.5"/></svg>',
    "shield-outline": S + '<path d="M12 3.5 19 6v5.5c0 4.4-3 7.6-7 9-4-1.4-7-4.6-7-9V6l7-2.5Z"/><path d="m9.2 12 2 2 3.6-3.8"/></svg>',
    "medkit-outline": S + '<rect x="3.5" y="7.5" width="17" height="12" rx="2.5"/><path d="M9 7.5V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1.5M12 11v5M9.5 13.5h5"/></svg>',
    "car-outline": S + '<path d="M4.5 15.5v2a1 1 0 0 0 1 1h1.5a1 1 0 0 0 1-1v-2M16 15.5v2a1 1 0 0 0 1 1h1.5a1 1 0 0 0 1-1v-2"/><path d="M4 15.5h16v-3.2l-1.8-4.1a2 2 0 0 0-1.8-1.2H7.6a2 2 0 0 0-1.8 1.2L4 12.3v3.2Z"/><path d="M4.6 12.3h14.8"/></svg>',
    "bicycle-outline": S + '<circle cx="6" cy="17" r="3.2"/><circle cx="18" cy="17" r="3.2"/><path d="M9 17h6l-3-7h-2.5M13.5 6.5h2.2l1.6 3.6"/></svg>',
    "bag-handle-outline": S + '<path d="M5 8.5h14l-1 11a2 2 0 0 1-2 1.8H8a2 2 0 0 1-2-1.8l-1-11Z"/><path d="M9 8.5V7a3 3 0 0 1 6 0v1.5"/></svg>',
    "balloon-outline": S + '<path d="M12 3.5c3 0 5 2.4 5 5.4 0 3.4-2.6 6-5 6s-5-2.6-5-6c0-3 2-5.4 5-5.4Z"/><path d="M12 15v2.2c0 1.2 1 1.6 1 2.6a1.6 1.6 0 0 1-3.2 0"/></svg>',
    "gift-outline": S + '<rect x="3.5" y="9" width="17" height="11" rx="2"/><path d="M3.5 13h17M12 9v11M8.6 9a2.6 2.6 0 1 1 0-5.2C10.8 3.8 12 9 12 9s1.2-5.2 3.4-5.2a2.6 2.6 0 1 1 0 5.2"/></svg>',
    "camera-outline": S + '<path d="M3.5 9.5h3l1.6-2.4h7.8L17.5 9.5h3v9a1.5 1.5 0 0 1-1.5 1.5H5a1.5 1.5 0 0 1-1.5-1.5v-9Z"/><circle cx="12" cy="14" r="3.2"/></svg>',
    "car-sport-outline": S + '<path d="M3.5 16v1.5h3V16M17.5 16v1.5h3V16"/><path d="M3.5 16h17l-1.6-4.2a2.4 2.4 0 0 0-2.2-1.5H7.3a2.4 2.4 0 0 0-2.2 1.5L3.5 16Z"/><path d="M6.5 16v-2.2M17.5 16v-2.2"/></svg>',
    "ellipsis-horizontal-outline": S + '<circle cx="6" cy="12" r="1.4" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none"/><circle cx="18" cy="12" r="1.4" fill="currentColor" stroke="none"/></svg>',
    "search": S + '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/></svg>',
    "arrow-left": S + '<path d="M19 12H5M11 6l-6 6 6 6"/></svg>',
    "check": S + '<path d="m5 12.5 4.5 4.5L19 7"/></svg>',
    "shield-check": S + '<path d="M12 3.5 19 6v5.5c0 4.4-3 7.6-7 9-4-1.4-7-4.6-7-9V6l7-2.5Z"/><path d="m9 12 2 2 4-4.2"/></svg>',
    "star": '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3.6l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 17l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9L12 3.6Z"/></svg>',
    "clock": S + '<circle cx="12" cy="12" r="8.2"/><path d="M12 7.5V12l3 1.8"/></svg>',
    "pin": S + '<path d="M12 21s6.5-5.4 6.5-10.2A6.5 6.5 0 0 0 5.5 10.8C5.5 15.6 12 21 12 21Z"/><circle cx="12" cy="10.5" r="2.4"/></svg>',
    "user": S + '<circle cx="12" cy="8.2" r="3.8"/><path d="M4.8 20c.6-3.6 3.6-5.6 7.2-5.6s6.6 2 7.2 5.6"/></svg>',
    "bell": S + '<path d="M6.5 10a5.5 5.5 0 0 1 11 0c0 4 1.5 5.5 1.5 5.5H5S6.5 14 6.5 10Z"/><path d="M10 19a2 2 0 0 0 4 0"/></svg>',

    "chatbubble-outline": S + '<path d="M20.2 12.1c0 3.6-3.7 6.6-8.2 6.6-1 0-2-.15-2.9-.42L4 20l1.35-3.4C4.5 15.3 4 13.8 4 12.1 4 8.5 7.7 5.5 12 5.5s8.2 3 8.2 6.6Z"/></svg>',    "logout": S + '<path d="M14 5.5H6.5a1.5 1.5 0 0 0-1.5 1.5v10a1.5 1.5 0 0 0 1.5 1.5H14"/><path d="M17 8.5 20.5 12 17 15.5M11 12h9"/></svg>',
    "plus": S + '<path d="M12 5v14M5 12h14"/></svg>',
    "menu": S + '<path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    "spark": S + '<path d="M12 3.5 13.7 9l5.5 1.7-5.5 1.7L12 18l-1.7-5.6L4.8 10.7 10.3 9 12 3.5Z"/></svg>',
    "wallet": S + '<rect x="3.5" y="6.5" width="17" height="12" rx="2.5"/><path d="M3.5 10.5h17M16.5 14.5h1.5"/></svg>',
    "doc": S + '<path d="M6.5 3.5h7l4.5 4.5v12a1 1 0 0 1-1 1h-10a1 1 0 0 1-1-1v-15a1 1 0 0 1 1-1Z"/><path d="M13 3.5V8h4.5M9 12h6M9 16h4"/></svg>'
  };
  function icon(name, cls) {
    var svg = ICONS[name] || ICONS["ellipsis-horizontal-outline"];
    if (cls) return svg.replace("<svg ", '<svg class="' + cls + '" ');
    return svg;
  }
  /* ألوان الأقسام — بالِت هادئ متكامل مع هوية الموقع (تيل أساس) */
  var CAT_COLOR = {
    ac: "#0E7C7B", plumbing: "#1D6FA5", electric: "#C08A2E", paint: "#A65A8C",
    carpentry: "#A9752F", furniture: "#7A6BA8", metal: "#5B6B7C", glass: "#2F8FA8",
    appliances: "#4C7A4C", cleaning: "#2E9E7E", pest: "#6E7F3A", renovation: "#B0703C",
    smart: "#3C6FA0", garden: "#4E8A3E", safety: "#B0563C", medical: "#2F8E6E",
    moving: "#8A6A3C", errands: "#4E7B8A", delivery: "#B07A2B", events: "#A8557A",
    gifts: "#B04A6A", photo: "#55637F", carwash: "#2F7FA0", carrepair: "#7A4B3C",
    towing: "#5C6B4A", rental: "#6A5A8A", other: "#5B6B7C"
  };
  function tint(hex, amount) {
    var n = parseInt(String(hex).replace("#", ""), 16);
    var r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
    function mix(c) { return Math.round(c + (255 - c) * amount); }
    return "rgb(" + mix(r) + "," + mix(g) + "," + mix(b) + ")";
  }
  /* ستايل جاهز للعنصر الذي جواه رسم القسم */
  function catStyle(id) {
    var c = CAT_COLOR[id];
    if (!c) return "";
    return ' style="color:' + c + ";background:linear-gradient(160deg," + tint(c, 0.92) + ",#fff);border-color:" + tint(c, 0.78) + '"';
  }

  function catIcon(cat) { return icon(cat && cat.icon ? cat.icon : "ellipsis-horizontal-outline"); }
  function art(cat) {
    var id = cat && typeof cat === "object" ? cat.id : cat;
    if (window.KH_ART) return window.KH_ART.art(id || "");
    return icon("ellipsis-horizontal-outline");
  }

  /* ---------- storage / auth ---------- */
  function token() { try { return localStorage.getItem(TOKEN_KEY) || ""; } catch (e) { return ""; } }
  function setToken(t) { try { t ? localStorage.setItem(TOKEN_KEY, t) : localStorage.removeItem(TOKEN_KEY); } catch (e) {} }
  function user() { try { return JSON.parse(localStorage.getItem(USER_KEY) || "null"); } catch (e) { return null; } }
  function setUser(u) { try { u ? localStorage.setItem(USER_KEY, JSON.stringify(u)) : localStorage.removeItem(USER_KEY); } catch (e) {} }
  function hasSession() {
    try { return !!token() || localStorage.getItem(SESS_KEY) === "1"; } catch (e) { return !!token(); }
  }
  function setSession(on) {
    try { on ? localStorage.setItem(SESS_KEY, "1") : localStorage.removeItem(SESS_KEY); } catch (e) {}
  }
  function locale() {
    try { return localStorage.getItem("khadamati_lang") === "en" ? "en-GB" : "ar-OM"; } catch (e) { return "ar-OM"; }
  }
  function accountType() {
    var u = user();
    return (u && (u.accountType || u.type)) || "customer";
  }
  /* القيم المؤكدة من الـAPI: customer | company | worker (config.allowedAccountTypes) */
  function isProviderAccount() {
    return accountType() !== "customer";
  }
  /* صفحات الزبون (طلب/تتبع/حساب) مش متاحة لحسابات الشركات ومقدمي الخدمة */
  function guardCustomerPage() {
    if (!hasSession() || !isProviderAccount()) return;
    toast("هذه الصفحة مخصّصة لحسابات العملاء");
    setTimeout(function () { location.replace("index.html"); }, 1400);
  }

  function logout() {
    if (hasSession()) { try { api("/auth/logout", { body: {} }).catch(function () {}); } catch (e) {} }
    setToken(""); setUser(""); setSession(false);
    location.href = "index.html";
  }

  /* ---------- api ---------- */
  function api(path, opts) {
    opts = opts || {};
    var headers = { "content-type": "application/json" };
    /* العملة بتتبعت كـ?currency= فقط. الهيدر X-Display-Currency بيكسر الـCORS
       (preflight مرفوض من السيرفر) فمش بنستخدمه. */
    var displayCurrency = currencyCode();
    if (displayCurrency && !/[?&]currency=/.test(path)) {
      path += (path.indexOf("?") >= 0 ? "&" : "?") + "currency=" + encodeURIComponent(displayCurrency);
    }
    if (opts.auth !== false && token()) headers.authorization = "Bearer " + token();
    var init = { method: opts.method || (opts.body !== undefined ? "POST" : "GET"), headers: headers, credentials: "include" };
    if (opts.body !== undefined) init.body = JSON.stringify(opts.body);
    return fetch(API + path, init).then(function (res) {
      return res.text().then(function (raw) {
        var data = null;
        try { data = raw ? JSON.parse(raw) : null; } catch (e) { data = null; }
        if (data && data.pricing) applyPricing(data.pricing);
        if (data && data.data && data.data.pricing) applyPricing(data.data.pricing);
        if (!res.ok) {
          var err = new Error((data && (data.error || data.message)) || "تعذر إكمال الطلب، حاول مرة أخرى.");
          err.status = res.status;
          err.code = data && data.code;
          if (res.status === 401 && opts.auth !== false) { setToken(""); setUser(""); setSession(false); }
          throw err;
        }
        return data;
      });
    }, function () {
      var err = new Error("تعذّر الوصول إلى الخادم. تأكد من الاتصال بالإنترنت وحاول مرة أخرى.");
      err.status = 0;
      throw err;
    });
  }

  /* رسالة مفهومة لما السيرفر يقع أو يرجع 5xx — مش نص الخطأ الخام */
  function apiErrorText(err, fallback) {
    if (!err) return fallback || "حصلت مشكلة غير متوقعة.";
    if (err.status === 0) return "تعذّر الوصول إلى الخادم. تأكد من الاتصال بالإنترنت وحاول مرة أخرى.";
    if (err.status >= 500) return "خدمة الطلبات غير متاحة حاليًا. حدّث الصفحة بعد لحظات.";
    return err.message || fallback || "حصلت مشكلة غير متوقعة.";
  }

  function config(force) {
    if (!force) {
      try {
        var cached = JSON.parse(sessionStorage.getItem(CACHE_KEY) || "null");
        if (cached && cached.at && Date.now() - cached.at < 2 * 60 * 1000) { applyCurrencyInfo(cached.data); return Promise.resolve(cached.data); }
      } catch (e) {}
    }
    /* cache-buster من أجل لا توجد رد قديم متخزن (المحافظات/العملات بتتغير) */
    return api("/config?_=" + Date.now(), { auth: false }).then(function (res) {
      var data = res && res.data ? res.data : {};
      applyCurrencyInfo(data);
      try { sessionStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), data: data })); } catch (e) {}
      return data;
    });
  }

  function me() {
    if (!hasSession()) return Promise.resolve(null);
    return api("/auth/me").then(function (res) { var u = res.data; setUser(u); setSession(true); return u; })
      .catch(function () { setToken(""); setUser(""); setSession(false); return null; });
  }

  /* ---------- format ---------- */
  /* المسار الحقيقي للدفع — مكان واحد فقط (عقد الباك إند) */
  var PAY_ROUTE = "/bookings/:id/mock-pay";
  function payBooking(bookingId, outcome) {
    return api(PAY_ROUTE.replace(":id", encodeURIComponent(bookingId)), {
      method: "POST",
      body: { outcome: outcome || "success" }
    }).then(function (res) {
      var d = (res && res.data) || {};
      var b = d.booking || d;
      if (b && b.paymentStatus && b.paymentStatus !== "success") {
        var e = new Error("لم يكتمل الدفع. يمكنك المحاولة مرة أخرى.");
        e.retry = true;
        throw e;
      }
      toast("تم الدفع، والمبلغ محتجز لحد إتمام الخدمة.");
      return res || true;
    });
  }
  /* مسار تأكيد الإتمام — بانتظار العقد من الباك إند. أول ما يتحدد الزرار سيظهر لوحده. */
  var COMPLETE_ROUTE = "/bookings/:id/action";
  function completeBooking(bookingId) {
    if (!COMPLETE_ROUTE) {
      toast("تأكيد الإتمام غير متاح حاليًا.");
      return Promise.resolve(null);
    }
    return api(COMPLETE_ROUTE.replace(":id", encodeURIComponent(bookingId)), { method: "POST", body: { action: "complete" } }).then(function (res) {
      toast("تم تأكيد إتمام الخدمة. شكرًا!");
      return res || true;
    });
  }
  /* ---------- العملات ---------- */
  function currency() { try { return localStorage.getItem(CUR_KEY) || ""; } catch (e) { return ""; } }
  function setCurrency(code) {
    try { code ? localStorage.setItem(CUR_KEY, code) : localStorage.removeItem(CUR_KEY); } catch (e) {}
    if (code) CUR_STATE.currency = code;
  }
  function currencyCode() { return currency() || CUR_STATE.currency || CUR_DEFAULT; }
  function currencySymbol(code) { var c = code || currencyCode(); return CUR_SYMBOLS[c] || c; }
  function currencyName(code) { var c = code || currencyCode(); return CUR_NAMES[c] || currencySymbol(c); }
  function currencyDecimals(code) {
    var c = code || currencyCode();
    if (CUR_STATE.currency === c && CUR_STATE.decimals != null) return Number(CUR_STATE.decimals);
    var list = CUR_STATE.rates || [];
    for (var i = 0; i < list.length; i++) {
      if (list[i] && list[i].code === c && list[i].decimals != null) return Number(list[i].decimals);
    }
    return CUR_FALLBACK_DECIMALS[c] != null ? CUR_FALLBACK_DECIMALS[c] : 2;
  }
  function applyPricing(p) {
    if (!p || !p.currency) return;
    CUR_STATE.currency = p.currency;
    CUR_STATE.decimals = p.decimals != null ? Number(p.decimals) : currencyDecimals(p.currency);
    if (p.rate != null) CUR_STATE.rate = Number(p.rate);
    if (p.baseCurrency) CUR_STATE.baseCurrency = String(p.baseCurrency);
    if (p.baseDecimals != null) CUR_STATE.baseDecimals = Number(p.baseDecimals);
  }

  /* السيرفر بيستقبل ميزانية الطلب بالعملة الأساسية (أصغر وحدة)،
     والمستخدم بيكتب بالعملة المعروضة، فبنحوّل هنا: معروض ÷ rate × ١٠^baseDecimals */
  function toBaseMinor(amount) {
    var n = Number(amount);
    if (!isFinite(n)) return 0;
    var code = currencyCode();
    var rate = CUR_STATE.rate;
    if (CUR_STATE.currency !== code || !rate) {
      var list = CUR_STATE.rates || [];
      for (var i = 0; i < list.length; i++) {
        if (list[i] && list[i].code === code && list[i].rate != null) { rate = Number(list[i].rate); break; }
      }
    }
    if (!rate || !isFinite(rate) || rate <= 0) return Math.round(n * Math.pow(10, currencyDecimals(code)));
    var baseDec = CUR_STATE.baseDecimals != null ? CUR_STATE.baseDecimals : 2;
    return Math.round((n / rate) * Math.pow(10, baseDec));
  }
  function applyCurrencyInfo(info) {
    if (!info) return;
    if (info.rates && info.rates.length) CUR_STATE.rates = info.rates;
    if (info.defaultCurrency && !CUR_STATE.currency) CUR_STATE.currency = info.defaultCurrency;
    if (info.currency && !CUR_STATE.currency) CUR_STATE.currency = info.currency;
    if (info.currencyDecimals != null && info.currency) CUR_STATE.decimals = Number(info.currencyDecimals);
    if (info.baseDecimals != null) CUR_STATE.baseDecimals = Number(info.baseDecimals);
    if (info.baseCurrency) CUR_STATE.baseCurrency = String(info.baseCurrency);
  }

  /* المبالغ بترجع من السيرفر متحوّلة بالفعل ومعاها كتلة pricing.
     بنقسم على ١٠^decimals (مش على ١٠٠ ثابتة) وبعدها رمز العملة. */
  function money(v, pricing) {
    var n = Number(v);
    if (!isFinite(n)) return "—";
    var p = pricing && pricing.currency ? pricing : CUR_STATE;
    var code = p.currency || currencyCode();
    var dec = p.decimals != null ? Number(p.decimals) : currencyDecimals(code);
    var value = n / Math.pow(10, dec);
    var txt = new Intl.NumberFormat("ar-EG-u-nu-latn", { minimumFractionDigits: 0, maximumFractionDigits: dec }).format(value);
    return txt + " " + currencySymbol(code);
  }
  /* ميزانية اختيارية: عند عدم تحديد ميزانية نعرض هذه العبارة بدل الأصفار */
  function budgetText(min, max) {
    var a = Number(min) || 0, b = Number(max) || 0;
    if (!a && !b) return "بدون ميزانية محددة";
    if (a && b && a !== b) return money(a) + " — " + money(b);
    return money(b || a);
  }
  function date(v, withTime) {
    if (!v) return "—";
    var d = new Date(v);
    if (isNaN(d.getTime())) return String(v);
    var o = { day: "numeric", month: "long", year: "numeric" };
    if (withTime) { o.hour = "2-digit"; o.minute = "2-digit"; }
    var loc = locale() === "en-GB" ? "en-GB" : "ar-EG-u-nu-latn";
    return new Intl.DateTimeFormat(loc, o).format(d);
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function initials(name) {
    var raw = String(name || "").trim();
    var arabicOnly = raw.replace(/[^\u0621-\u064A\s]/g, " ").trim();
    var parts = (arabicOnly || raw).split(/\s+/).filter(Boolean);
    var first = parts[0] ? parts[0][0] : "";
    if (!/[\u0621-\u064A]/.test(first)) first = "ح";
    var second = parts[1] ? parts[1][0] : "";
    if (second && !/[\u0621-\u064A]/.test(second)) second = "";
    return first + second;
  }
  function qs(name) { return new URLSearchParams(location.search).get(name); }

  var REQ_STATUS = {
    draft: ["مسودة", ""],
    pending: ["بانتظار موافقة الإدارة", "warn"],
    open: ["مفتوح للعروض", "info"],
    payment_pending: ["بانتظار الدفع", "warn"],
    confirmed: ["مؤكد", "ok"],
    in_progress: ["جارٍ التنفيذ", "info"],
    completion_pending: ["بانتظار تأكيد الإنجاز", "warn"],
    completed: ["مكتمل", "ok"],
    cancelled: ["ملغي", "danger"],
    rejected: ["مرفوض", "danger"]
  };
  var BOOK_STATUS = {
    payment_pending: ["بانتظار الدفع", "warn"],
    confirmed: ["مؤكد", "ok"],
    in_progress: ["جارٍ التنفيذ", "info"],
    completion_pending: ["بانتظار تأكيد الإنجاز", "warn"],
    completed: ["مكتمل", "ok"],
    cancelled: ["ملغي", "danger"],
    disputed: ["نزاع مفتوح", "danger"]
  };
  function statusBadge(map, key) {
    var s = map[key] || [key || "—", ""];
    return '<span class="badge ' + s[1] + '">' + esc(s[0]) + "</span>";
  }

  /* ---------- chrome ---------- */
  function currencyOptions(selected) {
    /* لا توجد جنيه مصري في المبدّل (السوق عُماني)، وباقي العملات الذي في rates */
    var list = (CUR_STATE.rates && CUR_STATE.rates.length)
      ? CUR_STATE.rates.filter(function (r) { return r && r.code && r.code !== "EGP"; })
      : [{ code: "OMR" }, { code: "SAR" }, { code: "AED" }, { code: "USD" }, { code: "EUR" }];
    return list.map(function (r) {
      var code = r && r.code ? r.code : String(r);
      var label = currentLang() === "en" ? currencySymbol(code) + " — " + code : currencySymbol(code);
      return '<option value="' + esc(code) + '"' + (code === selected ? " selected" : "") + ">" + esc(label) + "</option>";
    }).join("");
  }
  function currentLang() {
    try { return window.KH_I18N ? KH_I18N.lang() : "ar"; } catch (e) { return "ar"; }
  }
  function langSwitch() {
    var isEn = currentLang() === "en";
    return '<button class="lang-switch" id="langSwitch" type="button" aria-label="' + (isEn ? "التبديل إلى العربية" : "Switch to English") + '" title="' + (isEn ? "العربية" : "English") + '">' + (isEn ? "ع" : "EN") + "</button>";
  }
  function currencySwitch() {
    var cur = currencyCode();
    return '<label class="cur-switch" title="عملة العرض"><span class="cur-label">' + (currentLang() === "en" ? "Currency:" : "العملة:") + "</span>" +
      '<select id="currencySwitch" aria-label="اختر عملة العرض">' + currencyOptions(cur) + "</select></label>";
  }
  function headHTML(active) {
    var u = user();
    var link = function (href, label, key) {
      return '<a href="' + href + '"' + (active === key ? ' class="active" aria-current="page"' : "") + ">" + label + "</a>";
    };
    var account = u
      ? '<a class="btn btn-ghost btn-sm" href="panel.html">' + icon("user") + " " + esc(String(u.name || "حسابي").split(" ")[0]) + "</a>"
      : '<a class="btn btn-ghost btn-sm" href="login.html">دخول</a>';
    return '<header class="site-head"><div class="wrap">' +
      '<a class="brand" href="index.html"><span class="brand-mark">' + '<img src="icon-192.png" alt="" width="38" height="38">' + "</span>خدماتي</a>" +
      '<nav class="nav" id="siteNav">' +
      link("index.html", "الرئيسية", "home") +
      link("services.html", "الخدمات", "services") +
      link("services.html?tab=providers", "مقدمو الخدمة", "providers") +
      link("track.html", "تتبع طلبك", "track") +
      link("panel.html", "حسابي", "account") +
      "</nav>" +
      '<div class="head-actions">' +
      langSwitch() +
      currencySwitch() +
      '<a class="btn btn-primary btn-sm" href="request.html">اطلب خدمة</a>' +
      account +
      '<button class="burger" id="burger" aria-label="القائمة">' + icon("menu") + "</button>" +
      "</div></div></header>";
  }
  function footHTML() {
    return '<footer class="site-foot"><div class="wrap">' +
      '<div class="foot-grid">' +
      '<div><div class="foot-brand"><span class="brand-mark">' + '<img src="icon-192.png" alt="" width="38" height="38">' + "</span>خدماتي</div>" +
      '<p class="small" style="color:#a8ccca;max-width:34ch">خدمات منزلية وصيانة ومشاوير من مقدمي خدمة بعد التحقق من بياناتهم في محافظتك، بطلب واحد وعروض واضحة.</p></div>' +
      "<div><h4>الخدمات</h4><ul>" +
      '<li><a href="services.html">كل التصنيفات</a></li>' +
      '<li><a href="services.html?tab=providers">مقدمو الخدمة</a></li>' +
      '<li><a href="request.html">اطلب خدمة</a></li>' +
      "</ul></div>" +
      "<div><h4>حسابي</h4><ul>" +
      '<li><a href="login.html">تسجيل الدخول</a></li>' +
      '<li><a href="account.html">طلباتي وحجوزاتي</a></li>' +
      '<li><a href="track.html">تتبع طلبك</a></li>' +
      "</ul></div>" +
      "<div><h4>مساعدة</h4><ul>" +
      '<li><a href="index.html#how">كيف يعمل؟</a></li>' +
      '<li><a href="index.html#faq">أسئلة متكررة</a></li>' +
      "</ul></div>" +
      "</div>" +
      '<div class="foot-note"><span>© ' + new Date().getFullYear() + " خدماتي. كل الحقوق محفوظة.</span><span>الأسعار ب" + esc(currencyName()) + " — يمكنك تغيير العملة من أعلى الصفحة</span></div>" +
      "</div></footer>";
  }
  function mountChrome(active) {
    var h = document.getElementById("siteHeader");
    if (h) h.outerHTML = headHTML(active);
    var f = document.getElementById("siteFooter");
    if (f) f.outerHTML = footHTML();
    var burger = document.getElementById("burger");
    if (burger) burger.addEventListener("click", function () {
      document.getElementById("siteNav").classList.toggle("open");
    });
    var langBtn = document.getElementById("langSwitch");
    if (langBtn) langBtn.addEventListener("click", function () {
      var next = currentLang() === "en" ? "ar" : "en";
      if (window.KH_I18N) KH_I18N.setLang(next);
      location.reload();
    });
    if (window.KH_I18N) window.KH_I18N.apply(document);
    var sw = document.getElementById("currencySwitch");
    if (sw) {
      sw.addEventListener("change", function () {
        setCurrency(sw.value);
        location.reload();
      });
      if (!CUR_STATE.rates || !CUR_STATE.rates.length) {
        api("/currencies", { auth: false }).then(function (res) {
          var d = (res && res.data) || {};
          applyCurrencyInfo(d);
          var sel = document.getElementById("currencySwitch");
          if (!sel) return;
          sel.innerHTML = currencyOptions(currencyCode());
          sel.value = currencyCode();
        }).catch(function () {});
      }
    }
  }

  function toast(msg) {
    var el = document.querySelector(".toast");
    if (!el) { el = document.createElement("div"); el.className = "toast"; document.body.appendChild(el); }
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(el._t);
    el._t = setTimeout(function () { el.classList.remove("show"); }, 3200);
  }

  function skeleton(n, h) {
    var out = "";
    for (var i = 0; i < (n || 3); i++) out += '<div class="skel" style="height:' + (h || 110) + 'px"></div>';
    return out;
  }

  function emptyState(title, text, ctaHref, ctaLabel, icoName) {
    return '<div class="empty"><div class="ico">' + icon(icoName || "search") + "</div><h3>" + esc(title) + "</h3><p>" + esc(text) + "</p>" +
      (ctaHref ? '<a class="btn btn-primary" href="' + ctaHref + '">' + esc(ctaLabel) + "</a>" : "") + "</div>";
  }

  window.KH = {
    /* مكان واحد فقط لمسار الدفع. لم غير موصول — بانتظار عقد المسار من الباك إند. */
    PAY_ROUTE: PAY_ROUTE,
    COMPLETE_ROUTE: COMPLETE_ROUTE,
    completeBooking: completeBooking,
    payBooking: payBooking,
    API: API, api: api, config: config, me: me, token: token, setToken: setToken,
    hasSession: hasSession, setSession: setSession,
    accountType: accountType, isProviderAccount: isProviderAccount, guardCustomerPage: guardCustomerPage,
    apiErrorText: apiErrorText, locale: locale, catStyle: catStyle, CAT_COLOR: CAT_COLOR,
    user: user, setUser: setUser, logout: logout,
    money: money, budgetText: budgetText, date: date, esc: esc, initials: initials, qs: qs, icon: icon, catIcon: catIcon, art: art,
    currency: currency, setCurrency: setCurrency, currencyCode: currencyCode,
    currencySymbol: currencySymbol, currencyName: currencyName, currencyDecimals: currencyDecimals, toBaseMinor: toBaseMinor,
    applyPricing: applyPricing,
    statusBadge: statusBadge, REQ_STATUS: REQ_STATUS, BOOK_STATUS: BOOK_STATUS,
    mountChrome: mountChrome, toast: toast, skeleton: skeleton, emptyState: emptyState
  };
})();
