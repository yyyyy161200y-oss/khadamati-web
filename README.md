# خدماتي — كود الموقع (الواجهة الأمامية)

موقع **خدماتي**: منصة خدمات منزلية في سلطنة عُمان تربط العميل بمقدمي خدمة وشركات بعد التحقق من بياناتهم.
المشروع ده هو **واجهة الويب** فقط (اللي بيشوفها العميل ومقدم الخدمة). التطبيق (أندرويد)، لوحة الإدارة، وكود السيرفر مش موجودين في الحزمة دي.

---

## المحتويات

| المسار | الوصف |
|---|---|
| `index.html` | الصفحة الرئيسية (الأقسام، خطوات الطلب، الأسئلة الشائعة) |
| `services.html` | كل الأقسام + البحث + مقدمو الخدمة |
| `service.html` | صفحة قسم واحد (`service.html?id=ac`) |
| `provider.html` | ملف مقدم خدمة (`provider.html?id=…`) |
| `request.html` | نموذج طلب خدمة جديدة |
| `track.html` | تتبع الطلب، العروض، اختيار العرض، الدفع، تأكيد الإتمام |
| `login.html` | الدخول/التسجيل بكود OTP على البريد |
| `account.html` | حساب العميل: الطلبات، الحجوزات، «قيد العمل» |
| `panel.html` | لوحة العميل (نظرة عامة، طلبات، رسائل، محفظة، بياناتي) |
| `company.html` | تسجيل شركة/مقدم خدمة (بيانات + سجل تجاري + رقم ضريبي) |
| `company-panel.html` | لوحة مقدم الخدمة: الطلبات المفتوحة، تقديم عرض، عروضي، **السحب** |
| `terms.html` / `privacy.html` | الشروط وسياسة الخصوصية (عربي + إنجليزي) |
| `404.html` | صفحة غير موجود |
| `assets/app.js` | الطبقة المشتركة: الاتصال بالـAPI، الهوية، العملة، الأيقونات، التنقل |
| `assets/panel.js` | لوحة العميل |
| `assets/art.js` | رسومات الأقسام (SVG مدمج بلون واحد) |
| `assets/style.css`, `assets/panel.css` | التنسيقات |
| `assets/i18n.js` | طبقة اللغة (عربي/إنجليزي + قلب الاتجاه + حفظ الاختيار) |
| `assets/i18n-more.js` | ترجمة صفحات الحساب/التتبع/الشركة/اللوحة |
| `assets/i18n-ui.js` | ترجمة بقية نصوص الواجهة وخصائص العناصر |
| `assets/i18n-legal.js` | ترجمة الشروط وسياسة الخصوصية |
| `assets/i18n-data.js` | أسماء التصنيفات (27) والمحافظات (11) وأنواع الخدمات (77) بالإنجليزي |
| `assets/fonts/` | خطوط عربية محلية (Almarai + IBM Plex Sans Arabic) |
| `assets/icon-*.png`, `favicon.ico`, `og-1200x630.jpg` | الأيقونات وصورة المشاركة |
| `site.webmanifest`, `robots.txt`, `sitemap.xml`, `CNAME` | إعدادات الموقع |

---

## التشغيل محليًا

الموقع صفحات ثابتة (بدون build أو npm). أي سيرفر ملفات يكفي:

```bash
# من داخل مجلد المشروع
python3 -m http.server 8080
# ثم افتح
# http://localhost:8080/index.html
```

> لا تفتح الملفات بـ `file://` — الـAPI والخطوط والـmanifest محتاجة سيرفر.

### تغيير عنوان الـAPI

العنوان الافتراضي مكتوب في `assets/app.js`:

```js
var API = window.KH_API_BASE || "https://api-production-e8afb08e.up.railway.app/api/v1";
```

لو عايز تشغّل الموقع على سيرفر تاني، عرّف المتغير **قبل** تحميل `app.js`:

```html
<script>window.KH_API_BASE = "https://your-api.example.com/api/v1";</script>
<script src="assets/app.js"></script>
```

---

## الـAPI المستخدم

القاعدة: `https://api-production-e8afb08e.up.railway.app/api/v1`

| المسار | الاستخدام |
|---|---|
| `GET /config` | التصنيفات، المحافظات، العملات، العمولة، إعدادات التسجيل |
| `POST /auth/otp/request` | إرسال كود تحقق (`{channel:"email", email, accountType, purpose}`) |
| `POST /auth/otp/verify` | تأكيد الكود (`{challengeId, code, termsAccepted}`) |
| `GET /auth/me` | بيانات الحساب الحالي |
| `POST /auth/password/set` | تعيين كلمة مرور (اختياري) |
| `GET /requests` | طلبات المستخدم (أو الطلبات المفتوحة للمزوّد المعتمد) |
| `POST /requests` | إنشاء طلب |
| `GET /requests/:id` | تفاصيل الطلب + العروض + الحجز |
| `POST /requests/:id/offers` | تقديم عرض (مقدم خدمة معتمد) |
| `GET /offers/mine` | عروض مقدم الخدمة |
| `POST /offers/:id/select` | اختيار عرض (العميل) |
| `GET /bookings` | حجوزات المستخدم |
| `POST /bookings/:id/mock-pay` | الدفع (وضع الدفع mock) |
| `POST /bookings/:id/action` | تأكيد إتمام الخدمة `{action:"complete"}` |
| `GET /wallet` | محفظة العميل والحركات |
| `GET/POST /providers/me` | ملف مقدم الخدمة |
| `GET /providers/me/balance` | رصيد المزوّد المتاح للسحب |
| `POST /providers/me/documents` | رفع المستندات (PDF/JPG/PNG حتى 5MB) |
| `POST /provider/withdrawals` | طلب سحب مستحقات المزوّد |

المبالغ كلها **بالوحدة الصغرى** (minor units): الريال العماني 3 خانات، فـ`12500` = 12.500 ر.ع.

---

## ملاحظات مهمة

- **السوق: عُمان فقط.** العملة الأساسية الريال العماني (ر.ع)، المحافظات الـ11 من `config.locations`، ولا يوجد أي ذكر لمصر في الموقع.
- **اللغة:** العربية افتراضيًا واتجاه RTL. زر «ع/E» في الهيدر يبدّل للإنجليزية ويقلب الاتجاه ويحفظ الاختيار في `localStorage` (`khadamati_lang`).
- **الحسابات:** ثلاثة أنواع من الـAPI — `customer` / `company` / `worker`. صفحات العميل محمية بحيث ترفض حسابات الشركات والعكس.
- **العمولة:** تُقرأ من `config.commissionBps` (حاليًا 500 = 5%) ولا تُكتب ثابتة في الكود.
- **الدفع:** وضع `mock` على السيرفر — لا توجد بوابة دفع حقيقية متصلة.

---

## النشر

- **GitHub Pages:** الريبو `yyyyy161200y-oss/khadamati-web` (فرع `main`) → الدومين `getkhadamati.com` عبر `CNAME`.
  نسخة GitHub Pages تحتاج ملفات مسطّحة (الأصول في الجذر بدل `assets/`) — التسطيح بيتم وقت النشر.
- **Surge:** `khadamati-web.surge.sh` (نفس الملفات كما هي).

---

## الترخيص

كود خاص بمشروع خدماتي. غير مخصص للنشر أو إعادة الاستخدام بدون إذن.
