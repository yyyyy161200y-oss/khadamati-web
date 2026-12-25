/* خدماتي — أسماء التصنيفات والمحافظات بالإنجليزي (قاموس ثابت، يُستخدم في وضع en فقط). */
(function () {
  "use strict";
  var I = window.KH_I18N;
  if (!I || !I.DICT) return;

  var DATA = {
    /* ===== المحافظات (11) ===== */
    "مسقط": "Muscat",
    "ظفار": "Dhofar",
    "مسندم": "Musandam",
    "البريمي": "Al Buraimi",
    "الداخلية": "Ad Dakhiliyah",
    "شمال الباطنة": "North Al Batinah",
    "جنوب الباطنة": "South Al Batinah",
    "شمال الشرقية": "North Ash Sharqiyah",
    "جنوب الشرقية": "South Ash Sharqiyah",
    "الظاهرة": "Ad Dhahirah",
    "الوسطى": "Al Wusta",

    /* ===== التصنيفات (27) ===== */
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
    "الأرضيات والترميم": "Flooring & renovation",
    "الإنترنت والأمان والمنزل الذكي": "Internet, security & smart home",
    "الحدائق والنخيل": "Gardens & palm trees",
    "تجهيزات السلامة وكبار السن": "Safety & elderly-care fittings",
    "الخدمات الطبية المنزلية": "Home medical services",
    "نقل الأثاث": "Furniture moving",
    "المشاوير المنزلية": "Household errands",
    "توصيل المشتريات": "Shopping delivery",
    "المناسبات والضيافة": "Events & hospitality",
    "الهدايا والورد": "Gifts & flowers",
    "التصوير والمونتاج": "Photography & video editing",
    "غسيل وتلميع السيارات": "Car wash & detailing",
    "صيانة السيارات": "Car repair",
    "سحب ومساعدة مركبات": "Towing & roadside assistance",
    "تأجير المعدات": "Equipment rental",
    "خدمة أخرى": "Other service",

    /* ===== مجموعات التصنيفات ===== */
    "البيت والسكن": "Home & housing",
    "الصيانة والإصلاح": "Maintenance & repair",
    "التنظيف والضيافة": "Cleaning & hospitality",
    "السيارات والنقل": "Cars & transport",
    "الصحة والعناية": "Health & care",
    "المناسبات والهدايا": "Events & gifts"
  };

  Object.keys(DATA).forEach(function (k) { I.DICT[k] = DATA[k]; });
  if (I.lang && I.lang() === "en" && I.apply) I.apply(document);
})();
