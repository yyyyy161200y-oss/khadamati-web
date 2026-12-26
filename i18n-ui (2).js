/* خدماتي — ترجمة بقية نصوص الواجهة (المرحلة الثانية، الدفعة الثالثة). */
(function () {
  "use strict";
  var I = window.KH_I18N;
  if (!I || !I.DICT) return;

  var UI = {
    /* ===== عام / فوتر ===== */
    "© 2026 خدماتي. كل الحقوق محفوظة.": "© 2026 Khadamati. All rights reserved.",
    "كل الخدمات": "All services",
    "خدمات جاهزة": "Services ready to book",
    "طلب خدمة": "Service request",
    "تتبّع طلب": "Track a request",
    "زائر": "Guest",
    "محمي": "Protected",
    "ضمان الدفع": "Payment protection",
    "أهلاً بك في خدماتي": "Welcome to Khadamati",
    "أو كمّل من الموقع:": "Or continue on the site:",
    "هل لديك حساب بالفعل؟": "Already have an account?",
    "هل لديك شركة أو مؤسسة؟": "Have a company or business?",
    "سجّل شركتك في خدماتي": "Register your company on Khadamati",
    "سجّل كمقدم خدمة": "Register as a service provider",
    "سجّل الدخولك الأول": "Sign in first",
    "شروط الاستخدام": "Terms of use",
    "سياسة الخصوصية": "Privacy policy",
    "أوافق على": "I agree to the",
    "وببند فضّ النزاعات.": "and to the disputes clause.",
    "باستخدامك خدماتي، توافق على": "By using Khadamati you agree to the",
    "٥٪": "5%",

    /* ===== الرئيسية ===== */
    "كيف يسير طلبك": "How your request works",
    "اختر الخدمة وأرسل طلبك": "Pick the service and send your request",
    "اختر التصنيف أو اكتب اسم الخدمة في البحث، وأكمل تفاصيل الطلب: الوصف، والمحافظة والمنطقة، والميزانية التقريبية. وفور إرسال الطلب تصلك عروض من مقدّمين يتم التحقق من بياناتهم.":
      "Pick a category or search for the service, then fill in the request: description, governorate and area, and the approximate budget. As soon as you send it, verified providers send you offers.",
    "مقدمو الخدمة يرسلوا عروضهم وأسعارهم على طلبك.": "Service providers send their offers and prices on your request.",
    "اختر وادفع بأمان": "Choose and pay safely",
    "يُحتجز المبلغ في الضمان حتى إتمام الخدمة.": "The amount is held in escrow until the service is completed.",
    "تابع وقيّم": "Follow up and rate",
    "تابع الحالة والرسائل، وبعد التنفيذ يُحرَّر المبلغ لمقدّم الخدمة.":
      "Follow the status and messages; after completion the amount is released to the provider.",
    "التصنيفات — اضغط على أي تصنيف": "Categories — tap any category",
    "عرض 10 من 27 تصنيف": "Showing 10 of 27 categories",
    "كلها متاحة للتصفح دون حساب": "All of it can be browsed without an account",
    "تصفّح التصنيفات والخدمات كلها دون حساب. وعند رغبتك في الطلب أو متابعة طلبك نطلب منك التسجيل — بكود على بريدك، في دقيقة واحدة.":
      "Browse all categories and services without an account. When you want to request or track a request, we ask you to sign in — with a code sent to your email, one minute.",
    "الاعتماد يعني: مراجعة بيانات الهوية والسجل التجاري (للشركات)، وإثبات الخبرة في التصنيف الذي يعملون فيه، وتعهد بمواعيد الرد على الطلبات. ويُجدَّد الاعتماد سنويًا.":
      "Verification means: a review of identity details and the commercial register (for companies), proof of experience in the category they serve, and a commitment to response times. Verification is renewed every year.",
    "من يقدّم الخدمة؟": "Who provides the service?",
    "مقدّمون يتم التحقق من هويتهم وسجلهم وإثبات خبرتهم قبل ظهورهم على المنصة. التسجيل مفتوح الآن، وفور اعتماد مقدّمين في محافظتك سيظهرون هنا.":
      "Providers are verified for identity, record and experience before they appear on the platform. Registration is open now, and once providers in your governorate are approved they will appear here.",
    "هل الأسعار نهائية؟": "Are the prices final?",
    "السعر الوارد في العرض هو سعر الخدمة كما حدده مقدّم الخدمة، وتطّلع على تفاصيله (ما يشمل وما لا يشمل والمدة) قبل الاختيار.":
      "The price in an offer is the service price as set by the provider, and you see its details (what is included, what is excluded and the duration) before you choose.",
    "التسجيل إجباري؟": "Is registration required?",
    "يمكنك تصفح كل الخدمات والتصنيفات ومقدمي الخدمة دون تسجيل. التسجيل بكود تحقق مطلوب فقط عند إرسال طلب أو متابعته.":
      "You can browse all services, categories and providers without registering. Registration with a verification code is needed only when you send or track a request.",
    "أقدر أتابع طلبي؟": "Can I track my request?",
    "نعم، من صفحة «تتبع طلبك» أو من حسابك تستطيع رؤية حالة الطلب والعروض التي وصلتك وكل خطوة في الحجز.":
      "Yes — from the Track your request page or your account you see the request status, the offers you received and every step of the booking.",
    "كيف أطلب خدمة؟": "How do I request a service?",
    "اختر التصنيف واكتب تفاصيل الخدمة وميزانيتك.": "Pick a category and describe the service you need.",
    "أرسل طلبك": "Send your request",
    "المبلغ يُحتجز حتى التسليم": "The amount is held until delivery",
    "لا يوجد مقدّمو خدمة في محافظتك بعد": "No providers in your governorate yet",
    "باب التسجيل مفتوح لمقدّمي الخدمة. يتم التحقق من هوية كل مقدّم ومستنداته قبل ظهوره على المنصة — وفور اعتماد مقدّمين في محافظتك سيظهرون هنا.":
      "Registration is open for service providers. Every provider is verified for identity and documents before appearing on the platform — and once providers in your governorate are approved they will appear here.",
    "أنت تتصفح كزائر": "You are browsing as a guest",
    "أنت تتصفح كزائر — يمكنك الدخول في أي وقت": "You are browsing as a guest — you can sign in at any time",

    /* ===== الخدمات / الأقسام ===== */
    "هذا التصنيف غير موجود": "This category doesn't exist",
    "قد يكون الرابط قديمًا أو تغيّر القسم. تصفّح كل التصنيفات واختر ما يناسبك.":
      "The link may be old or the category changed. Browse all categories and pick what suits you.",
    "مقدّم الخدمة هذا غير متاح": "This provider isn't available",
    "قد يكون الرابط قديمًا أو الحساب غير منشور حاليًا. تصفّح مقدّمي خدمة بعد التحقق من بياناتهم واختر من بينهم.":
      "The link may be old or the account isn't listed right now. Browse verified providers and pick one.",
    "اطلب الخدمة": "Request the service",
    "3 خدمة": "3 services",

    /* ===== صفحة الطلب ===== */
    "صِف ما تحتاجه بالتفصيل وحدّد الموعد المناسب. عند إرسال الطلب يصل إلى مقدّمي الخدمة الذين تم التحقق من بياناتهم في التصنيف نفسه.":
      "Describe what you need in detail and pick a suitable date. When you send it, the request reaches verified providers in the same category.",
    "اسم صاحب الطلب": "Requester name",
    "رقم التواصل": "Contact number",
    "هاتف التواصل": "Contact phone",
    "اختر المحافظة": "Choose the governorate",
    "يمكنك تتابع حالة الطلب والعروض من صفحة «تتبع طلبك» بعد الإرسال.":
      "You can follow the request status and offers from the Track your request page after sending.",

    /* ===== لوحة مقدم الخدمة ===== */
    "هذه اللوحة مخصّصة لحساب الشركة أو مقدّم الخدمة.": "This panel is for a company or service-provider account.",
    "جارٍ تحميل بيانات ملفك…": "Loading your file…",
    "حالة الطلب الآن:": "Request status now:",
    "ملف الجهة": "Entity profile",
    "قيد المراجعة": "Under review",
    "بانتظار موافقة الإدارة": "Awaiting admin approval",
    "طلب يخضع للمراجعة": "Request under review",

    /* ===== تسجيل الشركة ===== */
    "(مطلوب)": "(required)",
    "(اختياري)": "(optional)",
    "(١٠ أرقام)": "(10 digits)",
    "(اختر واحدًا على الأقل)": "(choose at least one)",
    "(PDF أو صورة، حتى ٥ ميجا)": "(PDF or image, up to 5 MB)",
    ". نراجع السجل التجاري والرقم الضريبي، وسنبلغك على بريدك فور التحقق. بعد ذلك يمكنك الاطلاع على الطلبات المفتوحة في محافظتك وتقديم عروضك.":
      ". We review the commercial register and tax number and notify you by email once verified. After that you can see open requests in your governorate and submit your offers.",
    "تستغرق المراجعة عادة يوم عمل واحد، وسنبلغك على بريدك فور الانتهاء.":
      "Review usually takes one business day. We will notify you by email once it is done.",
    "الصفحة التي تبحث عنها غير موجودة": "The page you are looking for doesn't exist",
    "قد يكون الرابط قد تغيّر أو أُزيلت الخدمة. ابحث عمّا تحتاجه، أو اختر تصنيفًا من التصنيفات أدناه.":
      "The link may have changed or the service was removed. Search for what you need, or pick a category below.",
    "العودة إلى الرئيسية": "Back to home",
    "، وعلى مشاركة تفاصيل الطلب مع مقدمي الخدمة المتحقق من بياناتهم في تصنيفه، وأقرّ بعمولة المنصة":
      ", and to sharing the request details with verified providers in its category, and I acknowledge the platform commission of"
  };


  /* خصائص العناصر: placeholder / aria-label / title / alt */
  var ATTRS = {
    "أعمال إضافية…": "Extra work…",
    "ابحث": "Search",
    "ابحث عن خدمة": "Search for a service",
    "ابحث عن خدمة أو مقدم خدمة…": "Search for a service or a provider…",
    "ابحث عن خدمة… مثل: صيانة تكييف": "Search for a service… e.g. AC maintenance",
    "ابحث عن خدمة… مثل: صيانة تكييف، سباكة، تنظيف شقة": "Search for a service… e.g. AC maintenance, plumbing, apartment cleaning",
    "اسم الشارع ورقم العقار والعلامة المميزة": "Street name, building number and a landmark",
    "اسمك": "Your name",
    "اكتب المشكلة أو الخدمة المطلوبة بالتفصيل، وأي معلومات تساعد مقدّم الخدمة.":
      "Describe the problem or the service you need in detail, and anything that helps the provider.",
    "الاسم الذي يتواصل بيه مقدم الخدمة": "The name the provider will use to contact you",
    "القائمة": "Menu",
    "الولاية، الشارع، رقم المبنى": "Wilayat, street, building number",
    "ما يشملها عرضك وما يتم في الزيارة": "What your offer includes and what happens on the visit",
    "فلترة مقدمي الخدمة بالتصنيف": "Filter providers by category",
    "فلترة مقدمي الخدمة بالمحافظة": "Filter providers by governorate",
    "قطع الغيار، الضمان…": "Spare parts, warranty…",
    "كما هو في السجل التجاري": "As shown in the commercial register",
    "مثال: الدقي": "e.g. Al Khuwair",
    "مثال: ساعتين": "e.g. two hours",
    "مثال: شركة النور للصيانة": "e.g. Al Noor Maintenance Co.",
    "مثال: صيانة تكييف سبليت في غرفة النوم": "e.g. Split AC maintenance in the bedroom",
    "مثال: صيانة وتكييف": "e.g. Maintenance and AC",
    "٦ حروف أو أرقام على الأقل": "At least 6 characters or digits",
    "سحب المستحقات": "Withdraw earnings",
    "المستحقات المتاحة": "Available earnings",
    "متاح:": "Available:",
    "محتجز:": "Held:",
    "طلب سحب جديد": "New withdrawal request",
    "المبلغ": "Amount",
    "اسحب كل الرصيد": "Withdraw the full balance",
    "بيانات الاستلام": "Payout details",
    "إرسال طلب السحب": "Send the withdrawal request",
    "يُراجع الطلب من فريق خدماتي، ويُحوَّل المبلغ بعد الاعتماد.":
      "The request is reviewed by the Khadamati team and the amount is transferred after approval.",
    "الحالة:": "Status:",
    "قيد المراجعة": "Pending review",
    "قيد التنفيذ": "In progress",
    "تم التحويل": "Transferred",
    "مرفوض": "Rejected",
    "التبديل إلى العربية": "Switch to Arabic",
    "اختر عملة العرض": "Choose the display currency",
    "العربية": "Arabic",
    "عملة العرض": "Display currency"
  };
  Object.keys(ATTRS).forEach(function (k) { I.DICT[k] = ATTRS[k]; });
  Object.keys(UI).forEach(function (k) { I.DICT[k] = UI[k]; });
  if (I.lang && I.lang() === "en" && I.apply) I.apply(document);
})();
