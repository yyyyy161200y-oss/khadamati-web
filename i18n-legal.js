/* خدماتي — ترجمة نصوص الشروط وسياسة الخصوصية (للاطلاع؛ النص العربي هو المعتمد). */
(function () {
  "use strict";
  var I = window.KH_I18N;
  if (!I || !I.DICT) return;

  var LEGAL = {
    /* ===== عام ===== */
    "هذه ترجمة للاطلاع، والنص العربي هو المعتمد عند أي خلاف.":
      "This is a courtesy translation. The Arabic version prevails in case of any discrepancy.",
    "صفحة الأسئلة الشائعة": "FAQ page",

    /* ===== شروط الاستخدام ===== */
    "١. المنصة": "1. The platform",
    "«خدماتي» منصة تربط العملاء بمقدمي الخدمة والشركات المرخّصة في سلطنة عُمان. المنصة وسيط تقني لتنظيم الطلب والعرض والمواعيد، وليست طرفًا منفّذًا للخدمة نفسها.":
      "Khadamati is a platform that connects customers with service providers and licensed companies in the Sultanate of Oman. The platform is a technical intermediary that organises requests, offers and appointments; it is not a party that performs the service itself.",
    "٢. الحسابات": "2. Accounts",
    "الحساب نوعان: حساب عميل، وحساب شركة أو مقدم خدمة.":
      "There are two account types: a customer account, and a company or service-provider account.",
    "التحقق من البريد الإلكتروني بكود يُرسل إلى بريدك، والرمز صالح لعشر دقائق ويعمل مرة واحدة.":
      "Email is verified with a code sent to your address; the code is valid for ten minutes and works once.",
    "حساب الشركة يحتاج بيانات النشاط والسجل التجاري والرقم الضريبي، ويخضع للمراجعة قبل استلام الطلبات.":
      "A company account requires the activity details, commercial register and tax number, and is reviewed before it can receive requests.",
    "أنت مسؤول عن صحة البيانات التي تكتبها وعن الحفاظ على سرية وسيلة الدخول إلى حسابك.":
      "You are responsible for the accuracy of the details you enter and for keeping your sign-in method confidential.",
    "٣. الطلبات والعروض": "3. Requests and offers",
    "العميل ينشر الطلب بوصف الخدمة والمحافظة والموعد، ويستقبل عروضًا من مقدمي الخدمة.":
      "The customer posts the request with the service description, governorate and date, and receives offers from service providers.",
    "العرض يحدد السعر والمدة، وقبول العميل للعرض يُنشئ حجزًا ملزمًا للطرفين.":
      "An offer states the price and duration, and the customer's acceptance of an offer creates a booking binding on both parties.",
    "تعديل الموعد أو إلغاء الحجز يتم عبر المنصة، ويخضع لسياسة الإلغاء المعلنة مع الحجز.":
      "Changing the appointment or cancelling the booking is done through the platform and is subject to the cancellation policy shown with the booking.",
    "٤. العمولة والأسعار": "4. Commission and pricing",
    "عمولة المنصة ٥٪ على قيمة كل خدمة منفّذة، وتُوزّع بين العميل ومقدم الخدمة حسب سياسة التوزيع المعتمدة.":
      "The platform commission is 5% of the value of each completed service, distributed between the customer and the service provider according to the approved allocation policy.",
    "الأسعار المعروضة بعملة الريال العماني (ر.ع)، وأي تحويل عملة للعرض فقط.":
      "Prices are shown in Omani Rial (OMR); any currency conversion is for display only.",
    "٥. التنفيذ وفضّ النزاعات": "5. Execution and dispute resolution",
    "مقدم الخدمة مسؤول عن تنفيذ الخدمة بالجودة والمدة المتفق عليهما.":
      "The service provider is responsible for performing the service to the agreed quality and duration.",
    "عند وجود خلاف على التنفيذ أو السعر، يُفتح نزاع من صفحة الحجز داخل المنصة خلال ٤٨ ساعة من موعد التنفيذ.":
      "If there is a dispute over execution or price, a dispute is opened from the booking page inside the platform within 48 hours of the execution date.",
    "يراجع فريق خدماتي الطلب والرسائل والمستندات المتعلقة بالحجز ويصدر قرارًا ملزمًا للطرفين، ويُحوّل المبلغ المحتجز حسب القرار.":
      "The Khadamati team reviews the request, messages and documents related to the booking, issues a decision binding on both parties, and releases the held amount accordingly.",
    "٦. الاستخدام الممنوع": "6. Prohibited use",
    "تقديم بيانات غير صحيحة أو مستندات مزوّرة.": "Submitting inaccurate details or forged documents.",
    "التعامل خارج المنصة للتهرّب من العمولة أو ضمانات الحجز.":
      "Dealing outside the platform to avoid the commission or the booking protections.",
    "إساءة استخدام المحادثات أو نشر محتوى مخالف للأنظمة في سلطنة عُمان.":
      "Misusing conversations or posting content that violates the regulations in force in the Sultanate of Oman.",
    "٧. تعديل الشروط": "7. Changes to the terms",
    "قد نحدّث هذه الشروط، ويُبلّغك التغيير الجوهري على بريدك قبل تطبيقه. استمرارك في استخدام المنصة بعد التحديث يعني موافقتك عليه.":
      "We may update these terms, and any material change is notified to your email before it takes effect. Your continued use of the platform after the update means you accept it.",
    "للتواصل والاستفسار عن هذه الشروط:": "To contact us about these terms:",

    /* ===== سياسة الخصوصية ===== */
    "بيانات الحساب:": "Account details:",
    "الاسم، البريد الإلكتروني، رقم الهاتف، ونوع الحساب.":
      "Name, email address, phone number and account type.",
    "بيانات الطلبات:": "Request details:",
    "وصف الخدمة، المحافظة والمنطقة، الموعد، الصور التي ترفعها، والعروض والمحادثات المرتبطة بالطلب.":
      "Service description, governorate and area, appointment, images you upload, and the offers and conversations linked to the request.",
    "بيانات الشركات:": "Company details:",
    "الاسم القانوني، النشاط، السجل التجاري، الرقم الضريبي، العنوان، وبيانات التواصل.":
      "Legal name, activity, commercial register, tax number, address and contact details.",
    "بيانات تقنية:": "Technical data:",
    "سجلات الدخول وعنوان IP لأغراض الأمان ومنع إساءة الاستخدام.":
      "Sign-in logs and IP address for security and abuse prevention.",
    "تشغيل الطلب وربطك بمقدمي الخدمة المناسبين في محافظتك.":
      "Running the request and connecting you with suitable service providers in your governorate.",
    "التحقق من هوية الشركات ومقدمي الخدمة قبل تمكينهم من استلام الطلبات.":
      "Verifying the identity of companies and service providers before enabling them to receive requests.",
    "إرسال كود التحقق وإشعارات حالة الطلب والحجز إلى بريدك.":
      "Sending the verification code and request and booking status notifications to your email.",
    "مراجعة النزاعات وحماية الطرفين من الاحتيال.":
      "Reviewing disputes and protecting both parties from fraud.",
    "لا نبيع بياناتك ولا نشاركها مع جهات إعلانية.":
      "We do not sell your data or share it with advertising parties.",
    "لا نحتفظ ببيانات بطاقتك؛ الدفع يتم عبر مزوّد دفع مرخّص، والمنصة تتلقى نتيجة العملية فقط.":
      "We do not store your card details; payment is handled by a licensed payment provider, and the platform receives only the transaction result.",
    "لا نطلب كلمة مرورك في أي مكالمة أو رسالة.":
      "We never ask for your password in any call or message.",
    "عند إرسال طلب، يظهر لمقدمي الخدمة في محافظتك وصف الخدمة والموعد والمنطقة، ويظهر رقم التواصل بعد قبول العرض فقط. بيانات حسابك الكاملة لا تظهر لهم.":
      "When you submit a request, providers in your governorate see the service description, appointment and area; your contact number appears only after an offer is accepted. Your full account details are not shown to them.",
    "نحتفظ ببيانات الحساب والطلبات والحجوزات للمدة اللازمة لتقديم الخدمة وحفظ الحقوق النظامية، ثم نحذفها أو نجعلها مجهولة الهوية.":
      "We keep account, request and booking data for the period needed to provide the service and preserve legal rights, then delete it or make it anonymous.",
    "الوصول إلى بياناتك وتصحيحها من صفحة حسابك.":
      "Access and correct your data from your account page.",
    "طلب حذف الحساب، مع الاحتفاظ بما تفرضه الأنظمة أو يلزم لحفظ حقوق طرف آخر في نزاع قائم.":
      "Request deletion of the account, while retaining what regulations require or what is needed to preserve another party's rights in an ongoing dispute.",
    "سحب موافقتك على الرسائل التسويقية في أي وقت، دون التأثير على رسائل حالة الطلب.":
      "Withdraw your consent to marketing messages at any time, without affecting request status messages.",
    "الاتصال بالمنصة مشفّر، والدخول يتم بكود لمرة واحدة على بريدك أو بكلمة مرور تحددها أنت. نراقب محاولات الدخول غير المعتادة ونوقفها.":
      "The connection to the platform is encrypted, and sign-in uses a one-time code sent to your email or a password you set. We monitor and block unusual sign-in attempts.",
    "لأي طلب يتعلق ببياناتك:": "For any request about your data:"
  };

  Object.keys(LEGAL).forEach(function (k) { I.DICT[k] = LEGAL[k]; });
  if (I.lang && I.lang() === "en" && I.apply) I.apply(document);
})();
