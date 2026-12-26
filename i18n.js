/* خدماتي — طبقة اللغة: عربي (افتراضي) وإنجليزي. الترجمة بالمطابقة النصية. */
(function () {
  "use strict";

  var LANG_KEY = "khadamati_lang";

  var DICT = {
    /* ===== عام ===== */
    "تخطَّ إلى المحتوى": "Skip to content",
    "خدماتي": "Khadamati",
    "الرئيسية": "Home",
    "الخدمات": "Services",
    "مقدمو الخدمة": "Service providers",
    "تتبع طلبك": "Track your request",
    "حسابي": "My account",
    "دخول": "Sign in",
    "تسجيل الدخول": "Sign in",
    "اطلب خدمة": "Request a service",
    "القائمة": "Menu",
    "العملة": "Currency",
    "ابحث": "Search",
    "كل التصنيفات": "All categories",
    "مساعدة": "Help",
    "كيف يعمل؟": "How it works?",
    "أسئلة متكررة": "FAQ",
    "طلباتي وحجوزاتي": "My requests & bookings",
    "الأسعار بالريال العماني — يمكنك تغيير العملة من أعلى الصفحة": "Prices are in Omani Rial — you can change the currency at the top of the page",

    "خدماتي | خدمات منزلية وصيانة في عُمان — تكييف وسباكة وكهرباء وتنظيف": "Khadamati | Home services and maintenance in Oman — AC, plumbing, electrical and cleaning",

    /* ===== الرئيسية ===== */
    "خدمات منزلية في محافظتك": "Home services in your governorate",
    "اطلب أي خدمة لمنزلك": "Request any service for your home",
    "ودعنا نجد لك": "and let us find you the",
    "الأفضل": "best",
    "صيانة، تنظيف، سباكة، كهرباء، نقل أثاث ومشاوير وغيرها. اكتب ما تحتاجه، واستلم عروضًا بأسعار واضحة، واختر الأنسب لك.":
      "Maintenance, cleaning, plumbing, electrical work, furniture moving, errands and more. Describe what you need, receive offers with clear prices, and pick what suits you.",
    "تصنيف خدمة": "Service categories",
    "خدمة متاحة": "Available services",
    "محافظة": "Governorates",
    "مقدم خدمة": "Service providers",
    "طلبك يُتابع معك": "Your request stays with you",
    "من الطلب حتى التسليم": "From request to delivery",
    "تم إرسال الطلب": "Request sent",
    "وصل لمقدمي الخدمة في تصنيفك": "Delivered to providers in your category",
    "وصلتك عروض": "Offers received",
    "السعر والمدة وكل التفاصيل واضحة": "Price, duration and all details are clear",
    "تختار العرض": "You choose the offer",
    "وتبدأ متابعة الحجز خطوة بخطوة": "and follow the booking step by step",
    "كل ما يحتاجه منزلك في مكان واحد": "Everything your home needs in one place",
    "اختر التصنيف المناسب وابدأ طلبك في دقيقة.": "Pick the category you need and start your request in a minute.",
    "ثلاث خطوات من إرسال الطلب حتى إتمام الخدمة.": "Three simple steps from request to completion.",
    "اطلب": "Request",
    "اختر التصنيف واكتب تفاصيل الخدمة، وحدد المحافظة والمنطقة والميزانية المتوقعة.":
      "Pick a category, describe the service, and set the governorate, area and preferred date.",
    "استلم عروضًا": "Receive offers",
    "مقدّمو خدمة بعد التحقق من بياناتهم في تصنيفك يرسلون عروضًا تتضمن السعر والمدة وكل التفاصيل.":
      "Verified providers in your category send offers with price, duration and full details.",
    "اختر وتابع": "Choose and follow up",
    "قارن العروض واختر الأنسب، وتابع حالة الطلب خطوة بخطوة من حسابك.":
      "Compare offers, choose the best one, and follow your request step by step from your account.",
    "مقدمو خدمة على المنصة": "Service providers on the platform",
    "شركات وأفراد نتحقق من هويتهم ومستنداتهم قبل ظهورهم على المنصة.":
      "Companies and individuals whose identity and documents are verified before they appear on the platform.",
    "الاعتماد يعني: مراجعة بيانات الهوية والسجل التجاري (للشركات)، وإثبات الخبرة في التصنيف الذي يعملون فيه، وتعهدًا بالجودة.":
      "Verification means: identity and commercial registration review (for companies), proof of experience in their category, and a quality commitment.",
    "اعرض الكل": "View all",
    "تصنيفات الخدمات": "Service categories",
    "خدماتي منصة خدمات منزلية في عُمان: تكييف وسباكة وكهرباء ونجارة وتنظيف ونقل أثاث في كل محافظات عُمان. اختر التصنيف وأرسل طلبك، وستستلم عروضًا بأسعار واضحة من مقدّمين يتم التحقق من بياناتهم.":
      "Khadamati is a home services platform in Oman: air conditioning, plumbing, electrical, carpentry, cleaning and furniture moving across all governorates of Oman. Choose a category, send your request, and receive clear offers from verified providers.",

    /* ===== الأقسام (أسماء من الـAPI) ===== */
    "التكييف والتبريد": "Air conditioning & cooling",
    "السباكة والمياه": "Plumbing & water",
    "الكهرباء والإنارة": "Electrical & lighting",
    "الصبغ والترميم والعزل": "Painting, restoration & insulation",
    "النجارة": "Carpentry",
    "المفروشات": "Furnishings",
    "الحدادة": "Metalwork",
    "الزجاج": "Glass",
    "صيانة الأجهزة": "Appliance repair",
    "التنظيف": "Cleaning",
    "مكافحة الحشرات": "Pest control",
    "الأرضيات والترميم": "Flooring & restoration",
    "الإنترنت والأمان والمنزل الذكي": "Internet, security & smart home",
    "الحدائق والنخيل": "Gardens & palm trees",
    "تجهيزات السلامة وكبار السن": "Safety & elderly care equipment",
    "الخدمات الطبية المنزلية": "Home medical services",
    "نقل الأثاث": "Furniture moving",
    "المشاوير المنزلية": "Errands",
    "توصيل المشتريات": "Shopping delivery",
    "المناسبات والضيافة": "Events & hospitality",
    "الهدايا والورد": "Gifts & flowers",
    "التصوير والمونتاج": "Photography & video",
    "غسيل وتلميع السيارات": "Car wash & detailing",
    "صيانة السيارات": "Car maintenance",
    "سحب ومساعدة مركبات": "Towing & roadside help",
    "تأجير المعدات": "Equipment rental",
    "خدمة أخرى": "Other service",
    "البيت والسكن": "Home & living",
    "الأمان والحدائق": "Security & gardens",
    "النقل والمشاوير": "Transport & errands",
    "السيارات": "Cars",
    "المناسبات": "Events"
  };


  /* ===== الخدمات / الطلب / الدخول ===== */
  var MORE = {
    "كل الخدمات والتصنيفات | خدماتي": "All services and categories | Khadamati",
    "اطلب خدمة منزلية | خدماتي": "Request a home service | Khadamati",
    "تسجيل الدخول | خدماتي": "Sign in | Khadamati",
    "كل الخدمات في مكان واحد": "All services in one place",
    "ابحث بالاسم أو اختر التصنيف، أو تصفّح مقدّمي خدمة بعد التحقق من بياناتهم واطلب منهم مباشرة.":
      "Search by name, pick a category, or browse verified service providers and order from them directly.",
    "التصنيفات": "Categories",
    "كل المحافظات": "All governorates",
    "اطلب خدمتك": "Request your service",
    "جارٍ تجهيز النموذج…": "Preparing the form…",
    "قبل ما تبعت": "Before you send",
    "اكتب تفاصيل واضحة تساعد مقدم الخدمة يسعّر بدقة.": "Write clear details that help the provider price accurately.",
    "تستطيع الاتفاق على السعر النهائي من خلال العروض التي تصلك.": "You can agree the final price through the offers you receive.",
    "لا تدفع أي مبلغ عند إرسال الطلب.": "You do not pay anything when sending the request.",
    "تتابع العروض وحالة الطلب من حسابك.": "You follow offers and request status from your account.",
    "إن احتجت مساعدة في وصف المشكلة، اكتب ما تراه أو تسمعه بدقة، وأي تفاصيل عن المكان.":
      "If you need help describing the problem, write exactly what you see or hear, plus any details about the place.",
    "أنت تتصفح كزائر — جهّز طلبك بشكل معتاد. عند الإرسال نسجّلك بكود على بريدك، ويعود كل ما كتبته كما هو.":
      "You are browsing as a guest — prepare your request normally. When you send it we sign you up with a code by email, and everything you wrote comes back as it is.",
    "سجّل الدخول لإرسال طلبك": "Sign in to send your request",
    "لإرسال طلبك إلى مقدّمي الخدمة وإعادة العروض إليك، يلزمك حساب — وكل ما كتبته محفوظ وسيعود إليك كما هو.":
      "To send your request to providers and receive offers you need an account — everything you wrote is saved and will come back as it is.",
    "تسجيل الدخول / إنشاء حساب": "Sign in / Create account",
    "رجوع للفورم": "Back to the form",
    "التصنيف": "Category",
    "نوع الخدمة": "Service type",
    "عنوان الطلب": "Request title",
    "تفاصيل الطلب": "Request details",
    "كلما كانت التفاصيل أوضح، كانت العروض أدق.": "The clearer the details, the more accurate the offers.",
    "المحافظة": "Governorate",
    "المنطقة": "Area / district",
    "العنوان بالتفصيل": "Full address",
    "التاريخ المفضل": "Preferred date",
    "اختر اليوم": "Choose the day",
    "الوقت المفضل": "Preferred time",
    "9 الصبح": "9 AM",
    "12 الضهر": "12 PM",
    "3 العصر": "3 PM",
    "6 المغرب": "6 PM",
    "أرسل الطلب": "Send request",
    "بإرسالك الطلب توافق على مشاركة تفاصيله مع مقدمي خدمة بعد التحقق من بياناتهم في تصنيفه.":
      "By sending the request you agree to share its details with verified providers in its category.",
    "استعدنا مسودة طلبك التي كتبتها قبل الدخول — راجعها وأرسلها.": "We restored the draft you wrote before signing in — review it and send.",
    "راجع الحقول المعلّمة بالأحمر قبل ما تبعت.": "Review the fields marked in red before sending.",
    "طلبك جاهز ومحفوظ. سجّل الدخول وسنعيدك إلى هنا بكل البيانات لإرساله بضغطة واحدة.":
      "Your request is ready and saved. Sign in and we will bring you back here with all the data to send in one click.",
    "مثال: صيانة تكييف سبليت في غرفة النوم": "Example: Split AC maintenance in the bedroom",
    "اكتب المشكلة أو الخدمة المطلوبة بالتفصيل، وأي معلومات تساعد مقدّم الخدمة.":
      "Describe the problem or the service you need in detail, and anything that helps the provider.",
    "مثال: الدقي": "Example: Al Khuwair",
    "اسم الشارع ورقم العقار والعلامة المميزة": "Street name, building number and a landmark",
    "ادخل حسابك": "Sign in to your account",
    "يُرسَل كود التحقق إلى بريدك الإلكتروني، ولا يستغرق سوى ثانية.": "A verification code is sent to your email — it takes a second.",
    "بريدك الإلكتروني": "Your email",
    "كود التحقق": "Verification code",
    "البريد الإلكتروني": "Email address",
    "الاسم": "Name",
    "(للحسابات الجديدة)": "(for new accounts)",
    "أرسل لي كود التحقق": "Send me the verification code",
    "كود التحقق الخاص بك": "Your verification code",
    "صالح ١٠ دقايق": "Valid for 10 minutes",
    "أرسلناه إلى": "Sent to",
    "اكتب الكود المكوّن من ٦ أرقام": "Enter the 6-digit code",
    "تأكيد الكود": "Confirm the code",
    "إعادة إرسال الكود": "Resend the code",
    "تغيير البريد": "Change the email",
    "تم تأكيد بريدك. هل ترغب في تعيين كلمة مرور للدخول بها بعد ذلك؟ (اختياري)":
      "Your email is confirmed. Would you like to set a password for future sign-ins? (optional)",
    "كلمة المرور": "Password",
    "حفظ كلمة المرور والدخول": "Save the password and sign in",
    "الدخول من غير كلمة مرور": "Sign in without a password",
    "هل لديك كلمة مرور؟": "Have a password?",
    "الدخول بكلمة المرور": "Sign in with a password",
    "دخول": "Sign in",
    "باستخدامك خدماتي، توافق على شروط الاستخدام وسياسة الخصوصية.": "By using Khadamati you agree to the Terms of Use and Privacy Policy.",
    "حساب واحد لكل طلبات منزلك": "One account for all your home requests",
    "تابع كل طلباتك وحجوزاتك في مكان واحد": "Follow all your requests and bookings in one place",
    "استلم عروضًا من مقدّمين يتم التحقق من بياناتهم وقارنها": "Receive offers from verified providers and compare them",
    "اعرف حالة كل طلب خطوة بخطوة": "Know the status of every request step by step",
    "انت داخل بالفعل": "You are already signed in",
    "خروج": "Sign out",
    "اسمك": "Your name",
    "٦ حروف أو أرقام على الأقل": "At least 6 letters or digits",
    "بيانات الطلب أو الميزانية غير صالحة": "Request data or budget is invalid",
    "خدمات منزلية وصيانة ومشاوير من مقدمي خدمة بعد التحقق من بياناتهم في محافظتك، بطلب واحد وعروض واضحة.":
      "Home services, maintenance and errands from verified providers in your governorate, with one request and clear offers.",
    "الأسعار بالجنيه المصري": "Prices are in Omani Rial",
    "الكل": "All",
    "مقدم خدمة": "Service provider"
  };
  Object.keys(MORE).forEach(function (k) { DICT[k] = MORE[k]; });

  var ATTRS = {
    "ابحث عن خدمة… مثل: صيانة تكييف، سباكة، تنظيف شقة": "Search for a service… e.g. AC maintenance, plumbing, apartment cleaning"
  };

  function lang() {
    try { return localStorage.getItem(LANG_KEY) === "en" ? "en" : "ar"; } catch (e) { return "ar"; }
  }
  function setLang(l) {
    try { localStorage.setItem(LANG_KEY, l === "en" ? "en" : "ar"); } catch (e) {}
  }
  function t(text) {
    var key = String(text || "").trim();
    return DICT[key] || text;
  }
  function apply(root) {
    root = root || document;
    if (lang() !== "en") return;
    var doc = document.documentElement;
    doc.setAttribute("lang", "en");
    doc.setAttribute("dir", "ltr");
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var node, changed = [];
    while ((node = walker.nextNode())) {
      var raw = node.nodeValue;
      var key = raw ? raw.trim() : "";
      if (!key) continue;
      var lead = raw.match(/^\s*/)[0];
      var trail = raw.match(/\s*$/)[0];
      if (DICT[key]) { node.nodeValue = lead + DICT[key] + trail; continue; }
      /* قائمة مفصولة بنقطة: «تنظيف وصيانة • تركيب وفك» */
      if (key.indexOf(" • ") > 0) {
        var segs = key.split(" • ");
        var anySeg = segs.some(function (x) { return DICT[x.trim()]; });
        if (anySeg) {
          node.nodeValue = lead + segs.map(function (x) { var y = x.trim(); return DICT[y] || y; }).join(" • ") + trail;
          continue;
        }
      }
      /* رقم + كلمة: «3 خدمة» */
      var m3 = key.match(/^([\d٠-٩]+)\s+(.{2,})$/) || key.match(/^(.{2,})\s+([\d٠-٩]+)$/);
      if (m3) {
        var a = m3[1].trim(), b = m3[2].trim();
        if (DICT[b]) { node.nodeValue = lead + a + " " + DICT[b] + trail; continue; }
        if (DICT[a]) { node.nodeValue = lead + DICT[a] + " " + b + trail; continue; }
      }
      /* «اسحب كل الرصيد (12.500 ر.ع)» — نترجم العنوان ونحتفظ بالقيمة */
      var m4 = key.match(/^(.{2,60}?)\s*\(([^)]*)\)$/);
      if (m4 && DICT[m4[1].trim()]) {
        node.nodeValue = lead + DICT[m4[1].trim()] + " (" + m4[2] + ")" + trail;
        continue;
      }
      /* جملة مركّبة: «التصنيف: التكييف» — نترجم البادئة فقط */
      var m2 = key.match(/^([^:：]{2,40})([:：]\s*)([\s\S]*)$/);
      if (m2 && DICT[m2[1].trim()]) {
        var val = m2[3].trim();
        var valOut = DICT[val] || val;
        node.nodeValue = lead + DICT[m2[1].trim()] + m2[2] + valOut + trail;
        continue;
      }
    }
    if (root === document || root === document.body) {
      var dt = document.title ? document.title.trim() : "";
      if (dt && DICT[dt]) document.title = DICT[dt];
    }
    var els = root.querySelectorAll ? root.querySelectorAll("[placeholder],[aria-label],[alt],[title]") : [];
    Array.prototype.forEach.call(els, function (el) {
      ["placeholder", "aria-label", "alt", "title"].forEach(function (a) {
        var v = el.getAttribute(a);
        if (v && ATTRS[v.trim()]) el.setAttribute(a, ATTRS[v.trim()]);
        else if (v && DICT[v.trim()]) el.setAttribute(a, DICT[v.trim()]);
      });
    });
  }

  /* المحتوى الديناميكي بيترجم أول ما يتضاف للصفحة */
  function watch() {
    if (lang() !== "en" || !window.MutationObserver) return;
    var pending = null;
    var obs = new MutationObserver(function (list) {
      var has = list.some(function (m) { return m.addedNodes && m.addedNodes.length; });
      if (!has) return;
      clearTimeout(pending);
      pending = setTimeout(function () { apply(document); }, 40);
    });
    obs.observe(document.body, { childList: true, subtree: true });
  }

  /* اسم مجموعة جاي من الـAPI: لو مش موجود في خريطة الترجمة،
     نعرض ترجمة افتراضية بدل ما يظهر عربي في الواجهة الإنجليزية */
  function groupLabel(ar) {
    if (lang() !== "en") return ar;
    if (DICT[ar]) return DICT[ar];
    try { (window.__i18nMissing = window.__i18nMissing || []).push(ar); } catch (e) {}
    return "Services";
  }
  window.KH_I18N = { lang: lang, setLang: setLang, t: t, apply: apply, groupLabel: groupLabel, DICT: DICT };
  if (lang() === "en") {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", watch);
    else watch();
  }
  if (lang() === "en") {
    document.documentElement.setAttribute("lang", "en");
    document.documentElement.setAttribute("dir", "ltr");
    if (document.readyState !== "loading") apply(document);
    else document.addEventListener("DOMContentLoaded", function () { apply(document); });
  }
})();
