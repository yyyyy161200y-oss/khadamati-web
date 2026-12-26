/* لوحة العميل — كل الشاشات بتقرا وتكتب بيانات حقيقية من نفس API الموقع */
(function () {
  "use strict";
  var K = window.KH;
  var view = document.getElementById("view");
  var state = { me: null, requests: [], bookings: [], wallet: null, notifs: [], cfg: {}, thread: null };

  /* لوحة العميل مش متاحة لحسابات الشركات ومقدمي الخدمة */
  if (K.hasSession && K.isProviderAccount && K.isProviderAccount()) {
    try { K.toast("هذه الصفحة مخصّصة لحسابات العملاء"); } catch (e) {}
    location.replace("index.html");
    return;
  }

  /* ---------- guest mode ---------- */
  function isGuest() { return !K.hasSession(); }
  var AFTER_KEY = "kh_after_login";
  function loginHref(nextHash) {
    var n = nextHash || ("panel.html" + (location.hash || "#/overview"));
    try { sessionStorage.setItem(AFTER_KEY, n); } catch (e) {}
    return "login.html?next=" + encodeURIComponent(n);
  }
  var GATE = {
    request: ["سجّل الدخول لإرسال طلبك", "يُحفظ الطلب على حسابك لمتابعة العروض والمواعيد والدفع. التسجيل بكود على بريدك لا يستغرق سوى دقيقة."],
    requests: ["سجّل الدخول للاطلاع على طلباتك", "تظهر طلباتك وحالتها لحظة بلحظة هنا بعد الدخول."],
    messages: ["سجّل الدخول للتواصل مع مقدّم الخدمة", "المحادثات مربوطة بطلباتك وعلى حسابك انت فقط."],
    wallet: ["سجّل الدخول للاطلاع على محفظتك", "الأرصدة والمدفوعات والحجوزات خاصة بحسابك."],
    profile: ["سجّل الدخول لتعديل بياناتك", "بياناتك وأمان حسابك تُدار من هنا بعد الدخول."],
    "default": ["سجّل الدخول للمتابعة", "هذه الخطوة تتطلب حسابًا على خدماتي."]
  };

  function gateModal(kind, nextHash) {
    var c = GATE[kind] || GATE["default"];
    var old = document.querySelector(".gate-modal");
    if (old && old.parentNode) old.parentNode.removeChild(old);
    var d = document.createElement("div");
    d.className = "gate-modal";
    d.innerHTML = '<div class="gate-bg" data-x></div>' +
      '<div class="gate-card" role="dialog" aria-modal="true" aria-labelledby="gateTitle">' +
        '<span class="gate-ico">' + K.icon("shield-check") + "</span>" +
        '<h2 id="gateTitle">' + K.esc(c[0]) + "</h2>" +
        '<p class="small muted">' + K.esc(c[1]) + "</p>" +
        '<div class="gate-actions">' +
          '<a class="btn btn-primary btn-block" href="' + loginHref(nextHash) + '">تسجيل الدخول / إنشاء حساب</a>' +
          '<button class="btn btn-ghost btn-block" type="button" data-x>كمّل كزيارة</button>' +
        "</div>" +
        '<p class="tiny muted" style="margin-top:10px">التصفح دون حساب أمر معتاد — هذه الخطوة فقط تتطلب التسجيل.</p>' +
      "</div>";
    document.body.appendChild(d);
    Array.prototype.forEach.call(d.querySelectorAll("[data-x]"), function (b) {
      b.addEventListener("click", function () { if (d.parentNode) d.parentNode.removeChild(d); });
    });
    document.addEventListener("keydown", function esc(e) {
      if (e.key === "Escape" && d.parentNode) { d.parentNode.removeChild(d); document.removeEventListener("keydown", esc); }
    });
    var first = d.querySelector(".gate-actions .btn-primary");
    if (first) first.focus();
  }

  function loadPublic() {
    return Promise.all([
      K.config().then(function (c) { state.cfg = c || {}; }).catch(function () { state.cfg = state.cfg || {}; }),
      K.api("/providers", { auth: false }).then(function (r) { state.providers = r.data || []; }).catch(function () { state.providers = state.providers || []; })
    ]).then(function () { return true; });
  }

  /* ---------- chrome ---------- */
  ["brandMark"].forEach(function (id) { var el = document.getElementById(id); if (el) el.innerHTML = '<img src="icon-192.png" alt="خدماتي">'; });
  Array.prototype.forEach.call(document.querySelectorAll("[data-ico]"), function (el) {
    el.innerHTML = K.icon(el.getAttribute("data-ico"));
  });

  var burger = document.getElementById("panelBurger");
  var side = document.getElementById("side");
  if (burger) burger.addEventListener("click", function (e) { e.stopPropagation(); side.classList.toggle("open"); });
  document.addEventListener("click", function (e) {
    if (side.classList.contains("open") && !side.contains(e.target) && e.target !== burger && !burger.contains(e.target)) side.classList.remove("open");
  });

  function renderSideUser() {
    var u = state.me || K.user() || {};
    var el = document.getElementById("sideUser");
    if (isGuest()) {
      el.classList.add("guest");
      el.innerHTML = '<span class="avatar">ز</span>' +
        "<div><b>زائر</b><span class=\"guest-sub\">أنت تتصفح كزائر</span></div>" +
        '<a class="btn btn-primary btn-sm side-login" href="' + loginHref() + '">دخول</a>';
      return;
    }
    el.innerHTML = '<span class="avatar">' + K.esc(K.initials(u.name || "عميل")) + "</span>" +
      "<div><b>" + K.esc(u.name || "عميل") + "</b><span>" + K.esc(u.email || u.phone || "") + "</span></div>" +
      '<button type="button" id="sideLogout" title="خروج">' + K.icon("logout") + "</button>";
    el.classList.remove("guest");
    var b = document.getElementById("sideLogout");
    if (b) b.addEventListener("click", K.logout);
  }

  function setTitle(title, sub) {
    document.getElementById("pageTitle").textContent = title;
    document.getElementById("pageSub").textContent = sub || "";
    document.title = title + " | لوحة العميل — خدماتي";
  }

  function markNav(name) {
    Array.prototype.forEach.call(document.querySelectorAll("[data-nav]"), function (a) {
      a.classList.toggle("on", a.getAttribute("data-nav") === name);
    });
    side.classList.remove("open");
  }

  function loading(text) {
    view.innerHTML = '<div class="block"><div class="block-body"><div class="loading-note"><span class="spinner"></span> ' + K.esc(text || "جارٍ التحميل…") + "</div></div></div>";
  }

  function failBlock(err, retry) {
    if (err && err.status === 401) {
      try { K.setToken(""); K.setUser(""); K.setSession(false); } catch (e) {}
      state.me = null;
      renderSideUser();
      K.toast("انتهت الجلسة — سجّل الدخول مرة أخرى.");
      return route();
    }
    view.innerHTML = '<div class="block"><div class="block-body">' +
      '<div class="empty" style="border:0;padding:10px">' + '<div class="ico">' + K.icon("bell") + "</div>" +
      "<h3>حصلت مشكلة</h3><p>" + K.esc(err && err.message ? err.message : "جرّب تحديث الصفحة.") + "</p>" +
      (retry ? '<button class="btn btn-primary" type="button" id="retryBtn">حاول مرة أخرى</button>' : "") +
      "</div></div></div>";
    var b = document.getElementById("retryBtn");
    if (b) b.addEventListener("click", retry);
  }

  /* ---------- data ---------- */
  function loadAll() {
    return Promise.all([
      K.api("/requests").then(function (r) { state.requests = (r.data || []).slice().sort(function (a, b) { return b.id - a.id; }); }).catch(function () { state.requests = []; }),
      K.api("/bookings").then(function (r) { state.bookings = (r.data || []).slice().sort(function (a, b) { return b.id - a.id; }); }).catch(function () { state.bookings = []; }),
      K.api("/wallet").then(function (r) { state.wallet = r.data || null; }).catch(function () { state.wallet = null; }),
      K.api("/notifications").then(function (r) { state.notifs = r.data || []; }).catch(function () { state.notifs = []; }),
      K.config().then(function (c) { state.cfg = c || {}; }).catch(function () { state.cfg = {}; }),
      K.api("/providers").then(function (r) { state.providers = r.data || []; }).catch(function () { state.providers = []; })
    ]).then(function () {
      var active = state.requests.filter(function (r) { return ["open", "pending", "payment_pending", "confirmed", "in_progress", "completion_pending"].indexOf(r.status) >= 0; }).length;
      var threads = state.requests.filter(function (r) { return ["payment_pending", "confirmed", "in_progress", "completion_pending", "completed"].indexOf(r.status) >= 0; }).length;
      badge("badgeRequests", active);
      badge("badgeMessages", threads);
      return true;
    });
  }

  function badge(id, n) {
    var el = document.getElementById(id);
    if (!el) return;
    if (n > 0) { el.textContent = n; el.classList.remove("hide"); } else { el.classList.add("hide"); }
  }

  function catName(id) {
    var c = (state.cfg.categories || []).filter(function (x) { return x.id === id; })[0];
    return c ? c.name : (id || "—");
  }
  function catObj(id) {
    return (state.cfg.categories || []).filter(function (x) { return x.id === id; })[0] || { id: id };
  }
  /* الترحيب: أول كلمتين لو الاسم طويل، وإلا الاسم كامل */
  function greetingName(name) {
    var parts = String(name || "").trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return "";
    if (parts.length === 1) return parts[0];
    return parts.slice(0, 2).join(" ");
  }

  function money(v) { return K.money(v); }
  function providerName(id, offer) {
    if (offer && (offer.providerName || offer.provider_name)) return offer.providerName || offer.provider_name;
    var p = (state.providers || []).filter(function (x) { return Number(x.id) === Number(id); })[0];
    return p ? p.name : ("مقدم الخدمة #" + id);
  }

  /* ---------- router ---------- */
  function route() {
    var hash = (location.hash || "#/overview").replace(/^#\/?/, "");
    var parts = hash.split("/");
    var name = parts[0] || "overview";
    if (isGuest()) {
      if (name === "requests" || name === "messages" || name === "wallet" || name === "profile") return gatePage(name);
      return renderGuestHome();
    }
    if (name === "requests" && parts[1]) return openRequest(Number(parts[1]));
    if (name === "messages" && parts[1]) return renderThread(Number(parts[1]));
    if (name === "overview") return renderOverview();
    if (name === "requests") return renderRequests();
    if (name === "messages") return renderMessages();
    if (name === "wallet") return renderWallet();
    if (name === "profile") return renderProfile();
    renderOverview();
  }
  window.addEventListener("hashchange", route);

  /* ---------- guest views ---------- */
  function catsBlock(title) {
    var cats = (state.cfg.categories || []).filter(function (c) { return c.active !== false; });
    var total = cats.length;
    var shown = cats.slice(0, 10);
    return '<div class="block"><div class="block-head"><h2>' + K.esc(title || "التصنيفات") + '</h2>' +
      '<div class="end"><span class="tiny muted">عرض ' + shown.length + ' من ' + total + ' تصنيف</span> <a class="btn btn-ghost btn-sm" href="services.html">كل الخدمات</a></div></div>' +
      '<div class="block-body">' + (shown.length ? '<div class="cat-grid">' + shown.map(function (c) {
        return '<a class="cat-card" href="service.html?id=' + encodeURIComponent(c.id) + '">' +
          '<span class="art"' + K.catStyle(c.id) + '>' + K.art(c.id) + "</span><b>" + K.esc(c.name) + "</b>" +
          "<span>" + (c.services || []).length + " خدمة</span>" +
          '<span class="go">' + K.icon("arrow-left") + "</span></a>";
      }).join("") + "</div>" : emptyInline("لا توجد تصنيفات لعرضها", "حدّث الصفحة، أو تصفّح كل التصنيفات من صفحة الخدمات.", "services.html", "كل التصنيفات")) + "</div></div>";
  }

  function renderGuestHome() {
    markNav("overview");
    setTitle("نظرة عامة", "أنت تتصفح كزائر — يمكنك الدخول في أي وقت");
    loading();
    loadPublic().then(function () {
      var cats = (state.cfg.categories || []).filter(function (c) { return c.active !== false; });
      var svcCount = 0;
      cats.forEach(function (c) { svcCount += (c.services || []).length; });
      var provs = state.providers || [];
      var provCount = Number((state.cfg && state.cfg.approvedProviders) || provs.length || 0);
      view.innerHTML =
        '<div class="guest-hero">' +
          '<div class="gh-txt"><span class="tag teal">أنت تتصفح كزائر</span>' +
            "<h2>أهلاً بك في خدماتي</h2>" +
            "<p>تصفّح التصنيفات والخدمات كلها دون حساب. وعند رغبتك في الطلب أو متابعة طلبك نطلب منك التسجيل — بكود على بريدك، في دقيقة واحدة.</p>" +
            '<div class="gate-actions">' +
              '<a class="btn btn-primary" href="' + loginHref() + '">تسجيل الدخول / إنشاء حساب</a>' +
              '<a class="btn btn-ghost" href="services.html">تصفح الخدمات</a>' +
            "</div>" +
          "</div>" +
          '<span class="gh-art">' + K.art((cats[0] && cats[0].id) || "other") + "</span>" +
        "</div>" +
        '<div class="stat-grid">' +
          stat("doc", "تصنيفات الخدمات", cats.length, "كلها متاحة للتصفح دون حساب") +
          stat("star", "خدمات جاهزة", svcCount, "اختر الخدمة وأرسل طلبك") +
          (provCount > 0
            ? stat("user", "مقدمو خدمة", provCount, "بعد التحقق من بياناتهم")
            : stat("shield-check", "ضمان الدفع", "محمي", "المبلغ يُحتجز حتى التسليم")) +
        "</div>" +
        catsBlock("التصنيفات — اضغط على أي تصنيف") +
        '<div class="block"><div class="block-head"><h2>كيف يسير طلبك</h2></div><div class="block-body"><div class="steps">' +
          [["1", "أرسل طلبك", "اختر التصنيف واكتب تفاصيل الخدمة وميزانيتك."],
           ["2", "استلم عروضًا", "مقدمو الخدمة يرسلوا عروضهم وأسعارهم على طلبك."],
           ["3", "اختر وادفع بأمان", "يُحتجز المبلغ في الضمان حتى إتمام الخدمة."],
           ["4", "تابع وقيّم", "تابع الحالة والرسائل، وبعد التنفيذ يُحرَّر المبلغ لمقدّم الخدمة."]].map(function (st) {
            return '<div class="step"><span class="n">' + st[0] + "</span><h3>" + K.esc(st[1]) + "</h3><p>" + K.esc(st[2]) + "</p></div>";
          }).join("") +
        "</div></div></div>" +
        '<div class="block"><div class="block-head"><h2>هل لديك حساب بالفعل؟</h2></div>' +
          '<div class="block-body" style="display:flex;gap:10px;flex-wrap:wrap;align-items:center">' +
            '<a class="btn btn-primary" href="' + loginHref() + '">تسجيل الدخول</a>' +
            '<span class="small muted">أو كمّل من الموقع: <a href="services.html">تصفح الخدمات</a> · <a href="track.html">تتبّع طلب</a></span>' +
          "</div></div>";
    }).catch(function (err) { failBlock(err, renderGuestHome); });
  }

  function gatePage(kind) {
    markNav(kind);
    var c = GATE[kind] || GATE["default"];
    var titles = {
      requests: ["طلباتي", "كل طلباتك وحالتها لحظة بلحظة"],
      messages: ["الرسائل", "محادثاتك مع مقدمي الخدمة"],
      wallet: ["المحفظة والمستحقات", "أرصدتك وحجوزاتك"],
      profile: ["بياناتي والإعدادات", "بياناتك وأمان حسابك"]
    };
    var t = titles[kind] || ["نظرة عامة", ""];
    setTitle(t[0], t[1]);
    var points = {
      requests: ["حالة كل طلب لحظة بلحظة", "العروض التي تصل على طلبك", "إلغاء أو متابعة الطلب في أي وقت"],
      messages: ["محادثة لكل طلب", "تتفق على التفاصيل قبل التنفيذ", "كل الرسائل محفوظة على حسابك"],
      wallet: ["المحتجز في الضمان والرصيد المتاح", "كل حركة على حسابك", "حجوزاتك وحالة الدفع"],
      profile: ["اسمك وبياناتك", "كلمة المرور وأمان الحساب", "تسجيل الخروج من أي جهاز"]
    }[kind] || [];
    loading();
    loadPublic().then(function () {
      view.innerHTML =
        '<div class="block"><div class="block-body gate-body">' +
          '<span class="gate-ico">' + K.icon("shield-check") + "</span>" +
          "<h2>" + K.esc(c[0]) + "</h2>" +
          '<p class="small muted">' + K.esc(c[1]) + "</p>" +
          (points.length ? '<ul class="gate-list">' + points.map(function (x) { return "<li>" + K.icon("check") + K.esc(x) + "</li>"; }).join("") + "</ul>" : "") +
          '<div class="gate-actions">' +
            '<a class="btn btn-primary" href="' + loginHref("panel.html#/" + kind) + '">تسجيل الدخول / إنشاء حساب</a>' +
            '<a class="btn btn-ghost" href="services.html">تصفح الخدمات</a>' +
          "</div>" +
        "</div></div>" +
        catsBlock("تصفّح التصنيفات دون حساب");
    }).catch(function (err) { failBlock(err, function () { gatePage(kind); }); });
  }

  /* ---------- overview ---------- */
  function renderOverview() {
    markNav("overview");
    setTitle("نظرة عامة", "كل ما يحدث في طلباتك من مكان واحد");
    loading();
    loadAll().then(function () {
      var me = state.me || {};
      var active = state.requests.filter(function (r) { return ["open", "pending", "payment_pending", "confirmed", "in_progress", "completion_pending"].indexOf(r.status) >= 0; });
      var openOffers = 0;
      state.bookings.forEach(function (b) { if (b.status === "payment_pending") openOffers += 1; });
      var held = state.wallet ? Number(state.wallet.held || 0) : 0;
      var last = state.requests.slice(0, 4);
      var notifs = state.notifs.slice(0, 4);

      view.innerHTML =
        '<div class="block" style="background:linear-gradient(150deg,#f2fbfa,#fff)"><div class="block-body" style="display:flex;gap:16px;align-items:center;flex-wrap:wrap">' +
          '<span class="art art-lg">' + K.art((state.requests[0] && state.requests[0].categoryId) || "other") + "</span>" +
          '<div style="flex:1;min-width:220px"><h2 style="font-size:19px">' + (greetingName(me.name) ? "أهلاً " + K.esc(greetingName(me.name)) : "أهلاً بك") + "</h2>" +
          '<p class="small muted">' + (active.length ? "لديك " + active.length + " طلب جارٍ الآن." : "لا توجد طلبات جارية — ابدأ طلبًا جديدًا في دقيقة.") + "</p></div>" +
          '<a class="btn btn-primary" href="request.html">اطلب خدمة</a>' +
        "</div></div>" +

        '<div class="stat-grid">' +
          stat("doc", "طلبات شغالة", active.length, "من إجمالي " + state.requests.length + " طلب", true) +
          stat("bell", "حجوزات بانتظار الدفع", openOffers, openOffers ? "افتح المحفظة أو الطلب" : "لا توجد مستحقات") +
          stat("wallet", "محتجز في المحفظة", money(held), state.wallet ? "الرصيد المتاح: " + money(state.wallet.balance || 0) : "المحفظة غير متاحة") +
          stat("star", "إجمالي المدفوع", money(state.wallet ? state.wallet.paid || 0 : 0), "على كل حجوزاتك") +
        "</div>" +

        '<div class="block"><div class="block-head"><h2>آخر طلباتك</h2><div class="end"><a class="btn btn-ghost btn-sm" href="#/requests">كل الطلبات</a></div></div>' +
          '<div class="block-body flush">' + (last.length ? last.map(reqRow).join("") : emptyInline("لا توجد طلبات بعد", "أرسل أول طلب وستجده هنا.", "request.html", "اطلب خدمة")) + "</div></div>" +

        '<div class="block"><div class="block-head"><h2>آخر الإشعارات</h2></div>' +
          '<div class="block-body">' + (notifs.length ? notifs.map(function (n) {
            var title = n.title || n.subject || "إشعار";
            var body = n.body || n.message || n.text || "";
            return '<div class="kv-row"><div><b style="display:block;font-size:13.5px">' + K.esc(title) + "</b>" +
              (body ? '<span class="small muted">' + K.esc(body) + "</span>" : "") + '</div><span class="tiny">' + K.date(n.createdAt || n.created_at, true) + "</span></div>";
          }).join("") : '<p class="small muted">لا توجد إشعارات حاليًا.</p>') + "</div></div>";
    }).catch(function (err) { failBlock(err, renderOverview); });
  }

  function stat(ico, label, value, desc, teal) {
    return '<div class="stat' + (teal ? " teal" : "") + '"><span class="k">' + K.icon(ico) + K.esc(label) + "</span>" +
      "<b>" + K.esc(String(value)) + '</b><span class="d">' + K.esc(desc) + "</span></div>";
  }

  function reqRow(r) {
    return '<a class="req-row" href="#/requests/' + r.id + '">' +
      '<span class="ico">' + K.art(r.categoryId) + "</span>" +
      '<div class="main"><b>' + K.esc(r.title) + "</b>" +
      '<div class="sub"><span>#' + r.id + "</span><span>" + K.esc(r.location || "") + (r.area ? " — " + K.esc(r.area) : "") + "</span><span>" + K.date(r.createdAt) + "</span></div></div>" +
      '<div class="end">' + K.statusBadge(K.REQ_STATUS, r.status) + '<span class="tiny muted">' + K.budgetText(r.budgetMin, r.budgetMax) + "</span></div></a>";
  }

  function emptyInline(title, text, href, cta) {
    return '<div class="empty" style="border:0;border-radius:0;padding:34px 20px"><div class="ico">' + K.icon("doc") + "</div><h3>" + K.esc(title) + "</h3><p>" + K.esc(text) + "</p>" +
      (href ? '<a class="btn btn-primary btn-sm" href="' + href + '">' + K.esc(cta) + "</a>" : "") + "</div>";
  }

  /* ---------- requests ---------- */
  var reqFilter = "all";
  function renderRequests() {
    markNav("requests");
    setTitle("طلباتي", "كل طلباتك وحالتها لحظة بلحظة");
    loading();
    loadAll().then(function () {
      var counts = {};
      state.requests.forEach(function (r) { counts[r.status] = (counts[r.status] || 0) + 1; });
      var filters = [["all", "الكل", state.requests.length], ["open", "مفتوح للعروض", counts.open || 0], ["payment_pending", "بانتظار الدفع", counts.payment_pending || 0],
                     ["confirmed", "مؤكد", counts.confirmed || 0], ["in_progress", "جارٍ التنفيذ", counts.in_progress || 0], ["completed", "مكتمل", counts.completed || 0], ["cancelled", "ملغي", (counts.cancelled || 0) + (counts.rejected || 0)]];
      var list = state.requests.filter(function (r) { return reqFilter === "all" || (reqFilter === "cancelled" ? ["cancelled", "rejected"].indexOf(r.status) >= 0 : r.status === reqFilter); });

      view.innerHTML =
        '<div class="block"><div class="block-head"><h2>كل الطلبات</h2><div class="end"><a class="btn btn-primary btn-sm" href="request.html">طلب جديد</a></div></div>' +
        '<div class="block-body" style="border-bottom:1px solid var(--sand-200)"><div class="chips">' +
          filters.map(function (f) { return '<button class="chip' + (reqFilter === f[0] ? " on" : "") + '" data-f="' + f[0] + '">' + K.esc(f[1]) + ' <span class="count">' + f[2] + "</span></button>"; }).join("") +
        "</div></div>" +
        '<div class="block-body flush">' + (list.length ? list.map(reqRow).join("") : emptyInline("لا توجد طلبات في هذا التصنيف", "جرّب فلترًا آخر أو أرسل طلبًا جديدًا.", "request.html", "اطلب خدمة")) + "</div></div>";

      Array.prototype.forEach.call(view.querySelectorAll("[data-f]"), function (b) {
        b.addEventListener("click", function () { reqFilter = b.getAttribute("data-f"); renderRequests(); });
      });
    }).catch(function (err) { failBlock(err, renderRequests); });
  }

  function openRequest(id) {
    markNav("requests");
    var r = state.requests.filter(function (x) { return Number(x.id) === id; })[0];
    if (!r) {
      loading("جارٍ جلب الطلب…");
      return K.api("/requests/" + id).then(function (res) {
        var d = res.data || {};
        state.requests.unshift(d.request);
        showDrawer(d.request, d.offers || [], d.booking || null);
      }).catch(function (err) { failBlock(err, function () { openRequest(id); }); });
    }
    K.api("/requests/" + id).then(function (res) {
      var d = res.data || {};
      showDrawer(d.request || r, d.offers || [], d.booking || null);
    }).catch(function () { showDrawer(r, [], null); });
  }

  function showDrawer(r, offers, booking) {
    setTitle("طلب #" + r.id, r.title);
    if (!document.querySelector(".drawer")) {
      var d = document.createElement("div");
      d.className = "drawer";
      d.innerHTML = '<div class="drawer-bg" data-close></div><div class="drawer-panel"><div class="drawer-head">' +
        '<h2 id="drawerTitle"></h2><button class="btn btn-ghost btn-sm" data-close type="button">إغلاق</button></div>' +
        '<div class="drawer-body" id="drawerBody"></div></div>';
      document.body.appendChild(d);
      Array.prototype.forEach.call(d.querySelectorAll("[data-close]"), function (b) {
        b.addEventListener("click", function () { d.classList.remove("open"); if (location.hash.indexOf("/requests/") === 0) location.hash = "#/requests"; });
      });
    }
    var drawer = document.querySelector(".drawer");
    drawer.classList.add("open");
    document.getElementById("drawerTitle").textContent = r.title;
    var body = document.getElementById("drawerBody");
    var accepted = offers.filter(function (o) { return o.status === "accepted"; })[0];
    var canCancel = ["open", "pending", "payment_pending"].indexOf(r.status) >= 0 && !(booking && booking.paymentStatus === "success");

    body.innerHTML =
      '<div class="block"><div class="block-body">' +
        '<div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap">' +
          '<span class="art">' + K.art(r.categoryId) + "</span>" +
          '<div style="flex:1;min-width:160px"><div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">' + K.statusBadge(K.REQ_STATUS, r.status) +
          '<span class="badge">#' + r.id + "</span></div>" +
          '<p class="small muted" style="margin-top:6px">' + K.esc(catName(r.categoryId)) + " • " + K.esc(r.location || "") + (r.area ? " — " + K.esc(r.area) : "") + "</p></div>" +
        "</div>" +
        '<div class="divider"></div>' +
        '<dl class="kv"><dt>الميزانية</dt><dd>' + K.budgetText(r.budgetMin, r.budgetMax) + "</dd>" +
        "<dt>الموعد المفضل</dt><dd>" + K.date(r.preferredDate, true) + "</dd>" +
        "<dt>العنوان</dt><dd>" + K.esc(r.address || "—") + "</dd>" +
        "<dt>تاريخ الطلب</dt><dd>" + K.date(r.createdAt, true) + "</dd></dl>" +
        '<div class="divider"></div><p class="small muted" style="white-space:pre-line">' + K.esc(r.description || "") + "</p>" +
        '<div style="display:flex;gap:8px;margin-top:14px;flex-wrap:wrap">' +
          '<a class="btn btn-soft btn-sm" href="#/messages/' + r.id + '">الرسائل</a>' +
          (canCancel ? '<button class="btn btn-ghost btn-sm" id="cancelReq" type="button">إلغاء الطلب</button>' : "") +
        "</div>" +
      "</div></div>" +

      '<div class="block"><div class="block-head"><h2>حالة الطلب</h2></div><div class="block-body">' + timeline(r, booking) + "</div></div>" +

      '<div class="block"><div class="block-head"><h2>العروض (' + offers.length + ")</h2></div><div class=\"block-body\">" +
        (offers.length ? offers.map(function (o) { return offerCard(o, accepted); }).join("") : '<p class="small muted">لا توجد عروض بعد — فور وصول عرض سيظهر هنا.</p>') +
      "</div></div>" +

      (booking ? '<div class="block"><div class="block-head"><h2>الحجز #' + booking.id + "</h2><div class=\"end\">" + K.statusBadge(K.BOOK_STATUS, booking.status || "payment_pending") + "</div></div>" +
        '<div class="block-body"><dl class="kv"><dt>قيمة الخدمة</dt><dd>' + money(booking.amount) + "</dd>" +
        (booking.customerTotal && booking.customerTotal !== booking.amount ? "<dt>عمولة المنصة</dt><dd>" + money(booking.customerTotal - booking.amount) + "</dd><dt>الإجمالي المطلوب</dt><dd><b>" + money(booking.customerTotal) + "</b></dd>" : "") +
        "<dt>حالة الدفع</dt><dd>" + (booking.paymentStatus === "success" ? "تم الدفع" : "لم يتم الدفع") + "</dd>" +
        "<dt>حالة الضمان</dt><dd>" + escrowLabel(booking.escrowStatus) + "</dd>" +
        "<dt>الموعد</dt><dd>" + K.date(booking.scheduledDate, true) + "</dd></dl>" +
        (booking.paymentStatus === "success" ? "" : '<button class="btn btn-primary btn-block" data-pay="' + booking.id + '">ادفع ' + money(booking.customerTotal || booking.amount) + "</button>") +
        (booking.paymentStatus === "success" && K.COMPLETE_ROUTE && booking.status === "completion_pending" ? '<button class="btn btn-primary btn-block" data-complete="' + booking.id + '">تأكيد إتمام الخدمة</button>' : "") +
        "</div></div>" : "");

    bindPay();

    var cancel = document.getElementById("cancelReq");
    if (cancel) cancel.addEventListener("click", function () {
      var reason = window.prompt("سبب الإلغاء (اختياري):", "غيّرت رأيي");
      if (reason === null) return;
      cancel.classList.add("is-loading"); cancel.textContent = "جارٍ الإلغاء…";
      K.api("/requests/" + r.id + "/cancel", { body: { reason: reason || "إلغاء من لوحة العميل" } }).then(function () {
        K.toast("تم إلغاء الطلب");
        drawer.classList.remove("open");
        loadAll().then(renderRequests);
      }).catch(function (err) {
        cancel.classList.remove("is-loading"); cancel.textContent = "إلغاء الطلب";
        K.toast(err.message || "تعذّر إلغاء الطلب حاليًا.");
      });
    });
  }

  function escrowLabel(s) {
    var map = { held: "محتجز لدى خدماتي", released: "أُفرج عنه لمقدم الخدمة", pending: "بانتظار الدفع", refunded: "مسترجع", unavailable: "غير متاح" };
    return map[s] || (s || "—");
  }

  function offerCard(o, accepted) {
    var isAcc = o.status === "accepted";
    return '<div class="offer' + (isAcc ? " accepted" : "") + '" style="margin-bottom:10px">' +
      '<div class="offer-head"><div><span class="badge ' + (isAcc ? "ok" : "info") + '">' + (isAcc ? "العرض المختار" : "عرض") + "</span>" +
      '<div class="small muted" style="margin-top:6px">' + K.esc(o.description || "") + "</div></div>" +
      '<div style="text-align:left"><div class="price">' + money(o.price) + '</div><div class="tiny muted">' + K.esc(o.duration || "") + "</div></div></div>" +
      '<dl class="kv" style="margin-top:8px"><dt>الموعد</dt><dd>' + K.date(o.scheduledDate, true) + "</dd>" +
      (o.includes ? "<dt>شامل</dt><dd>" + K.esc(o.includes) + "</dd>" : "") +
      (o.excludes ? "<dt>غير شامل</dt><dd>" + K.esc(o.excludes) + "</dd>" : "") + "</dl></div>";
  }

  function timeline(r, booking) {
    var steps = [["تم إرسال الطلب", "وصل طلبك للمنصة"], ["الطلب مفتوح لمقدمي الخدمة", "يرونه ويرسلون عروضهم"],
                 ["اختيار العرض", "تختار العرض الأنسب لك"], ["تأكيد الحجز", "يُحدَّد الموعد مع مقدّم الخدمة"],
                 ["تنفيذ الخدمة", "يصل مقدم الخدمة في الموعد"], ["إتمام الخدمة", "تأكيد إتمام الخدمة"]];
    var idx = { pending: 0, draft: 0, open: 1, payment_pending: 2, confirmed: 3, in_progress: 4, completion_pending: 5, completed: 6 }[r.status] || 0;
    if (booking) {
      if (booking.status === "confirmed" && idx < 3) idx = 3;
      if (booking.status === "in_progress" && idx < 4) idx = 4;
      if (booking.status === "completion_pending" && idx < 5) idx = 5;
      if (booking.status === "completed") idx = 6;
    }
    if (r.status === "cancelled" || r.status === "rejected") {
      return '<div class="form-error" style="margin:0">' + (r.status === "cancelled" ? "الطلب اتلغى." : "الطلب مرفوض.") + "</div>";
    }
    return '<ul class="timeline">' + steps.map(function (s, i) {
      var cls = i < idx ? "done" : (i === idx ? "now" : "");
      return '<li class="tl ' + cls + '"><span class="pt">' + (i < idx ? K.icon("check") : "") + "</span><div><h4>" + K.esc(s[0]) + "</h4><p>" + K.esc(s[1]) + "</p></div></li>";
    }).join("") + "</ul>";
  }

  /* ---------- messages ---------- */
  function renderMessages() {
    markNav("messages");
    setTitle("الرسائل", "كل محادثاتك مع مقدمي الخدمة");
    loading();
    loadAll().then(function () {
      var withBooking = state.requests.filter(function (r) { return ["payment_pending", "confirmed", "in_progress", "completion_pending", "completed"].indexOf(r.status) >= 0; });
      var list = withBooking.length ? withBooking : state.requests;
      view.innerHTML = '<div class="block"><div class="block-head"><h2>المحادثات</h2><div class="end"><span class="tiny muted">محادثة لكل طلب</span></div></div>' +
        '<div class="block-body flush">' + (list.length ? list.map(function (r) {
          return '<a class="thread-row" href="#/messages/' + r.id + '">' +
            '<span class="ico art art-sm">' + K.art(r.categoryId) + "</span>" +
            '<div class="main"><b>' + K.esc(r.title) + '</b><div class="prev">' + K.esc(catName(r.categoryId)) + " • " + K.date(r.createdAt) + "</div></div>" +
            '<div class="end">' + K.statusBadge(K.REQ_STATUS, r.status) + "</div></a>";
        }).join("") : emptyInline("لا توجد محادثات بعد", "تُفتح المحادثات مع مقدمي الخدمة على طلباتك.", "request.html", "اطلب خدمة")) + "</div></div>";
    }).catch(function (err) { failBlock(err, renderMessages); });
  }

  function renderThread(requestId) {
    markNav("messages");
    var r = state.requests.filter(function (x) { return Number(x.id) === requestId; })[0];
    setTitle("محادثة الطلب #" + requestId, r ? r.title : "");
    loading("بنجيب الرسائل…");
    Promise.all([
      K.api("/requests/" + requestId + "/messages").catch(function () { return { data: [] }; }),
      K.api("/requests/" + requestId).catch(function () { return { data: {} }; })
    ]).then(function (both) {
      var msgs = both[0].data || [];
      var detail = both[1].data || {};
      var offers = detail.offers || [];
      var providerIds = [];
      offers.forEach(function (o) { if (providerIds.indexOf(Number(o.providerId)) < 0) providerIds.push(Number(o.providerId)); });
      var accepted = offers.filter(function (o) { return o.status === "accepted"; })[0];
      var defaultProvider = accepted ? Number(accepted.providerId) : (providerIds[0] || 0);
      var providerOffer = accepted || offers.filter(function (o) { return Number(o.providerId) === defaultProvider; })[0] || null;
      var meId = (state.me || {}).id;
      view.innerHTML =
        '<div class="block"><div class="block-head">' +
          '<a class="btn btn-ghost btn-sm" href="#/messages">رجوع</a>' +
          "<h2>" + K.esc(r ? r.title : "طلب #" + requestId) + "</h2>" +
          '<div class="end"><button class="btn btn-ghost btn-sm" id="refreshMsgs" type="button">تحديث</button>' +
          (r ? '<a class="btn btn-soft btn-sm" href="#/requests/' + requestId + '">تفاصيل الطلب</a>' : "") + "</div></div>" +
          '<div class="block-body"><div class="msg-thread" id="thread">' +
            (msgs.length ? msgs.map(function (m) { return bubble(m, meId); }).join("") : '<p class="small muted">' +
              (providerIds.length ? "لا توجد رسائل في هذه المحادثة بعد — اكتب أول رسالة." : "المحادثة بتفتح لما يوصل عرض من مقدم خدمة على الطلب.") + "</p>") +
          "</div>" +
          (providerIds.length
            ? (providerIds.length > 1
                ? '<div class="field" style="margin-top:10px"><label class="field-label" for="msgProvider">إلى مَن ترسل؟</label><select id="msgProvider">' +
                  providerIds.map(function (pid) { return '<option value="' + pid + '"' + (pid === defaultProvider ? " selected" : "") + ">" + K.esc(providerName(pid)) + "</option>"; }).join("") +
                  "</select></div>"
                : '<p class="tiny muted" style="margin-top:8px">المحادثة مع: <b>' + K.esc(providerName(defaultProvider, providerOffer)) + "</b></p>") +
              '<form class="composer" id="msgForm"><textarea id="msgBody" placeholder="اكتب رسالتك لمقدم الخدمة…" rows="1"></textarea>' +
              '<button class="btn btn-primary" type="submit" id="sendMsg">إرسال</button></form>' +
              '<p class="tiny muted" style="margin-top:8px">تصل الرسائل إلى مقدم الخدمة المسؤول عن طلبك.</p>'
            : '<div class="form-ok" style="margin-top:12px">لا يوجد مقدّم خدمة مرتبط بالطلب بعد، لذا لا توجد محادثة تبدأها. فور وصول عرض تُفتح المحادثة تلقائيًا.</div>') +
          "</div></div>";

      var thread = document.getElementById("thread");
      thread.scrollTop = thread.scrollHeight;
      var refresh = document.getElementById("refreshMsgs");
      if (refresh) refresh.addEventListener("click", function () { renderThread(requestId); });

      var msgForm = document.getElementById("msgForm");
      if (msgForm) msgForm.addEventListener("submit", function (e) {
        e.preventDefault();
        var box = document.getElementById("msgBody");
        var text = box.value.trim();
        if (!text) { box.focus(); return; }
        var btn = document.getElementById("sendMsg");
        var sel = document.getElementById("msgProvider");
        var pid = sel ? Number(sel.value) : defaultProvider;
        btn.classList.add("is-loading"); btn.textContent = "جارٍ الإرسال…";
        K.api("/requests/" + requestId + "/messages", { body: { body: text, providerId: pid } }).then(function () {
          box.value = "";
          btn.classList.remove("is-loading"); btn.textContent = "إرسال";
          renderThread(requestId);
        }).catch(function (err) {
          btn.classList.remove("is-loading"); btn.textContent = "إرسال";
          K.toast(err.message || "تعذّر إرسال الرسالة حاليًا.");
        });
      });
    }).catch(function (err) { failBlock(err, function () { renderThread(requestId); }); });
  }

  function bubble(m, meId) {
    var sender = m.senderId || m.userId || m.fromUserId || m.authorId;
    var mine = sender != null && meId != null && Number(sender) === Number(meId);
    if (!mine && (m.author === "user" || m.role === "customer")) mine = true;
    var text = m.body || m.text || m.message || m.content || "";
    var who = m.senderName || m.authorName || (mine ? "انت" : "مقدم الخدمة");
    return '<div class="msg' + (mine ? " me" : "") + '">' + K.esc(text) +
      '<span class="t">' + K.esc(who) + " • " + K.date(m.createdAt || m.created_at, true) + "</span></div>";
  }

  var payBound = false;
  function bindPay() {
    if (payBound) return;
    payBound = true;
    document.addEventListener("click", function (ev) {
      var cbtn = ev.target && ev.target.closest ? ev.target.closest("[data-complete]") : null;
      if (cbtn) {
        ev.preventDefault(); ev.stopPropagation();
        cbtn.classList.add("is-loading");
        K.completeBooking(cbtn.getAttribute("data-complete")).then(function (r) {
          cbtn.classList.remove("is-loading");
          if (r) location.reload();
        }).catch(function (err) { cbtn.classList.remove("is-loading"); toast(err.message || "تعذر تأكيد الإتمام"); });
        return;
      }
      var btn = ev.target && ev.target.closest ? ev.target.closest("[data-pay]") : null;
      if (!btn) return;
      ev.preventDefault(); ev.stopPropagation();
      btn.classList.add("is-loading");
      K.payBooking(btn.getAttribute("data-pay")).then(function (r) {
        btn.classList.remove("is-loading");
        if (r) location.reload();
      }).catch(function (err) { btn.classList.remove("is-loading"); toast(err.message || "تعذر الدفع"); });
    }, true);
  }

  /* ---------- wallet ---------- */
  function renderWallet() {
    markNav("wallet");
    setTitle("المحفظة والمستحقات", "أرصدتك وكل حركة على حسابك");
    loading();
    loadAll().then(function () {
      var w = state.wallet;
      if (!w) {
        view.innerHTML = '<div class="block"><div class="block-body">' + emptyInline("المحفظة غير متاحة حاليًا", "حاول تحديث الصفحة بعد قليل.", null, null) + "</div></div>";
        return;
      }
      var entries = w.entries || [];
      var cur = w.currency || (state.cfg && (state.cfg.currency || state.cfg.baseCurrency)) || "OMR";
      view.innerHTML =
        '<div class="wallet-grid">' +
          '<div class="wallet-card primary"><span>المحتجز في الضمان</span><b>' + money(w.held || 0) + "</b></div>" +
          '<div class="wallet-card"><span>الرصيد المتاح</span><b>' + money(w.balance || 0) + "</b></div>" +
          '<div class="wallet-card"><span>إجمالي المدفوع</span><b>' + money(w.paid || 0) + "</b></div>" +
          '<div class="wallet-card"><span>المسترد</span><b>' + money(w.refunded || 0) + "</b></div>" +
          '<div class="wallet-card"><span>المُفرج عنه</span><b>' + money(w.released || 0) + "</b></div>" +
        "</div>" +

        '<div class="block"><div class="block-head"><h2>حركات المحفظة</h2><div class="end"><span class="tiny muted">العملة: ' + K.esc(cur) + "</span></div></div>" +
        '<div class="block-body flush">' + (entries.length ? '<div class="tbl-wrap"><table class="tbl"><thead><tr>' +
          "<th>الحركة</th><th>المبلغ</th><th>الحالة</th><th>التاريخ</th><th>الطلب</th></tr></thead><tbody>" +
          entries.map(function (e) {
            var kind = e.kind || e.type || (Number(e.amount) < 0 ? "refund" : "payment");
            var kindLabel = kind === "refund" ? "استرجاع" : kind === "payment" ? "دفعة" : (e.reason || "حركة");
            var stMap = { success: ["مكتمل", "ok"], completed: ["مكتمل", "ok"], failed: ["فشل", "danger"],
                          pending: ["بانتظار الدفع", "warn"], processing: ["قيد المعالجة", "info"],
                          refunded: ["مسترد", "ok"], cancelled: ["ملغي", "danger"] };
            var stInfo = stMap[e.status] || [e.status || "—", ""];
            var st = '<span class="badge ' + stInfo[1] + '">' + K.esc(stInfo[0]) + "</span>";
            return "<tr>" +
              '<td data-l="الحركة"><b>' + K.esc(kindLabel) + "</b>" + (e.reason && kind !== e.reason ? '<div class="tiny muted">' + K.esc(e.reason) + "</div>" : "") + "</td>" +
              '<td data-l="المبلغ" class="num">' + money(Math.abs(Number(e.amount || 0))) + "</td>" +
              '<td data-l="الحالة">' + st + "</td>" +
              '<td data-l="التاريخ">' + K.date(e.createdAt, true) + "</td>" +
              '<td data-l="الطلب">' + (e.requestId ? '<a href="#/requests/' + e.requestId + '">#' + e.requestId + "</a>" : "—") + "</td></tr>";
          }).join("") + "</tbody></table></div>"
          : '<div class="block-body"><p class="small muted">لا توجد حركات على المحفظة بعد. بمجرد حجز خدمة ستجد الحركة هنا.</p></div>') +
        "</div></div>" +

        '<div class="block"><div class="block-head"><h2>حجوزاتك</h2></div><div class="block-body flush">' +
          (state.bookings.length ? '<div class="tbl-wrap"><table class="tbl"><thead><tr><th>الحجز</th><th>المبلغ</th><th>الحالة</th><th>الدفع</th><th>التاريخ</th></tr></thead><tbody>' +
            state.bookings.map(function (b) {
              return '<tr class="row-link" onclick="location.hash=\'#/requests/' + b.requestId + '\'">' +
                '<td data-l="الحجز">#' + b.id + "</td>" +
                '<td data-l="المبلغ" class="num">' + money(b.customerTotal || b.amount) + "</td>" +
                '<td data-l="الحالة">' + K.statusBadge(K.BOOK_STATUS, b.status || "payment_pending") + "</td>" +
                '<td data-l="الدفع">' + (b.paymentStatus === "success" ? "مدفوع" : '<button class="btn btn-primary btn-sm" data-pay="' + b.id + '">ادفع ' + money(b.customerTotal || b.amount) + "</button>") + "</td>" +
                '<td data-l="التاريخ">' + K.date(b.createdAt || b.scheduledDate) + "</td></tr>";
            }).join("") + "</tbody></table></div>"
            : '<div class="block-body"><p class="small muted">لا توجد حجوزات بعد.</p></div>') +
        "</div></div>";
    }).catch(function (err) { failBlock(err, renderWallet); });
    bindPay();
  }

  /* ---------- profile ---------- */
  function renderProfile() {
    markNav("profile");
    setTitle("بياناتي والإعدادات", "بياناتك، أمان حسابك، وتسجيل الخروج");
    var u = state.me || K.user() || {};
    view.innerHTML =
      '<div class="block"><div class="block-head"><h2>البيانات الأساسية</h2></div><div class="block-body">' +
        '<div id="profileMsg"></div>' +
        '<form id="profileForm" novalidate><div class="form-grid">' +
          '<div class="field"><label class="field-label" for="pName">الاسم</label>' +
          '<input type="text" id="pName" value="' + K.esc(u.name || "") + '" autocomplete="name"><span class="field-error" id="pNameErr"></span></div>' +
          '<div class="field"><label class="field-label" for="pEmail">البريد الإلكتروني</label>' +
          '<input type="email" id="pEmail" value="' + K.esc(u.email || "") + '" dir="ltr" style="text-align:left" disabled>' +
          '<span class="field-hint">البريد مرتبط بحسابك ويُؤكَّد بكود التحقق.</span></div>' +
          (u.phone ? '<div class="field"><label class="field-label">الموبايل</label><input type="text" value="' + K.esc(u.phone) + '" dir="ltr" style="text-align:left" disabled></div>' : "") +
        "</div>" +
        '<button class="btn btn-primary" type="submit" id="saveProfile">حفظ التعديلات</button></form>' +
      "</div></div>" +

      '<div class="block"><div class="block-head"><h2>أمان الحساب</h2></div><div class="block-body">' +
        '<div id="pwMsg"></div>' +
        '<form id="pwForm" novalidate><div class="form-grid">' +
          '<div class="field"><label class="field-label" for="newPw">كلمة مرور جديدة</label>' +
          '<input type="password" id="newPw" placeholder="٦ حروف أو أرقام على الأقل" autocomplete="new-password" dir="ltr" style="text-align:left">' +
          '<span class="field-error" id="newPwErr"></span></div>' +
          '<div class="field"><label class="field-label" for="newPw2">تأكيد كلمة المرور</label>' +
          '<input type="password" id="newPw2" placeholder="أعد كتابتها" autocomplete="new-password" dir="ltr" style="text-align:left">' +
          '<span class="field-error" id="newPw2Err"></span></div>' +
        "</div>" +
        '<button class="btn btn-ghost" type="submit" id="savePw">تحديث كلمة المرور</button>' +
        '<p class="tiny muted" style="margin-top:10px">إذا كان دخولك بكود التحقق فقط، يمكنك تعيين كلمة مرور من هنا واستخدامها بعد ذلك.</p>' +
      "</div></div>" +

      '<div class="block"><div class="block-head"><h2>الحساب</h2></div><div class="block-body">' +
        '<div class="kv-row"><span>نوع الحساب</span><b>' + (u.accountType === "company" ? "شركة" : u.accountType === "worker" ? "مقدم خدمة" : "عميل") + "</b></div>" +
        '<div class="kv-row"><span>حالة البريد</span><b>' + (u.emailVerified ? "متأكد ✓" : "غير متأكد") + "</b></div>" +
        '<div class="kv-row"><span>الجلسة</span><b>مفتوحة على الجهاز هذا</b></div>' +
        '<div style="display:flex;gap:10px;margin-top:16px;flex-wrap:wrap">' +
          '<a class="btn btn-ghost" href="account.html">النسخة المبسّطة من حسابي</a>' +
          '<button class="btn btn-ghost" id="logoutBtn" type="button" style="color:var(--danger);border-color:#f3cdc6">تسجيل الخروج</button>' +
        "</div>" +
      "</div></div>";

    var logout = document.getElementById("logoutBtn");
    if (logout) logout.addEventListener("click", K.logout);

    document.getElementById("profileForm").addEventListener("submit", function (e) {
      e.preventDefault();
      var name = document.getElementById("pName").value.trim();
      var errEl = document.getElementById("pNameErr");
      errEl.textContent = "";
      if (name.length < 3) { errEl.textContent = "اكتب اسمك (٣ حروف على الأقل)."; return; }
      var btn = document.getElementById("saveProfile");
      btn.classList.add("is-loading"); btn.textContent = "جارٍ الحفظ…";
      K.api("/auth/profile", { body: { name: name } }).then(function (res) {
        state.me = res.data || state.me;
        K.setUser(state.me);
        renderSideUser();
        btn.classList.remove("is-loading"); btn.textContent = "حفظ التعديلات";
        document.getElementById("profileMsg").innerHTML = '<div class="form-ok">تم حفظ بياناتك.</div>';
        K.toast("تم حفظ التعديلات");
      }).catch(function (err) {
        btn.classList.remove("is-loading"); btn.textContent = "حفظ التعديلات";
        document.getElementById("profileMsg").innerHTML = '<div class="form-error">' + K.esc(err.message || "تعذّر الحفظ حاليًا.") + "</div>";
      });
    });

    document.getElementById("pwForm").addEventListener("submit", function (e) {
      e.preventDefault();
      var pw = document.getElementById("newPw").value;
      var pw2 = document.getElementById("newPw2").value;
      document.getElementById("newPwErr").textContent = "";
      document.getElementById("newPw2Err").textContent = "";
      if (pw.length < 6) { document.getElementById("newPwErr").textContent = "٦ حروف أو أرقام على الأقل."; return; }
      if (pw !== pw2) { document.getElementById("newPw2Err").textContent = "كلمتا المرور غير متطابقتين."; return; }
      var btn = document.getElementById("savePw");
      btn.classList.add("is-loading"); btn.textContent = "جارٍ التحديث…";
      K.api("/auth/password/set", { body: { password: pw } }).then(function () {
        btn.classList.remove("is-loading"); btn.textContent = "تحديث كلمة المرور";
        document.getElementById("newPw").value = ""; document.getElementById("newPw2").value = "";
        document.getElementById("pwMsg").innerHTML = '<div class="form-ok">تم تحديث كلمة المرور.</div>';
        K.toast("تم تحديث كلمة المرور");
      }).catch(function (err) {
        btn.classList.remove("is-loading"); btn.textContent = "تحديث كلمة المرور";
        document.getElementById("pwMsg").innerHTML = '<div class="form-error">' + K.esc(err.message || "تعذّر تحديث كلمة المرور.") + "</div>";
      });
    });
  }

  /* ---------- boot ---------- */
  function wireGuestCtas() {
    if (!isGuest()) return;
    var top = document.querySelector(".panel-top-actions a.btn-ghost");
    if (top) { top.textContent = "دخول"; top.setAttribute("href", loginHref()); top.className = "btn btn-soft btn-sm"; }
    Array.prototype.forEach.call(document.querySelectorAll('a[href="request.html"], a[href^="request.html?"]'), function (a) {
      a.addEventListener("click", function (e) {
        e.preventDefault();
        gateModal("request", a.getAttribute("href") || "request.html");
      });
    });
  }

  if (isGuest()) {
    state.me = null;
    renderSideUser();
    wireGuestCtas();
    route();
  } else {
    K.me().then(function (u) {
      if (!u) { state.me = null; renderSideUser(); wireGuestCtas(); route(); return; }
      state.me = u;
      renderSideUser();
      route();
    });
  }
})();
