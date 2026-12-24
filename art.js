/* خدماتي — رسومات الأقسام: مجموعة موحّدة بأسلوب line/flat بهوية الموقع.
   كل رسم SVG مدمج بلون واحد (currentColor) وخلفية فاتحة، بدون صور أو أشخاص. */
(function () {
  "use strict";
  var V = '<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">';
  var F = 'fill="currentColor" fill-opacity=".12" stroke="none"';
  var E = "</svg>";

  var ART = {
    /* تكييف */
    ac: V +
      '<rect x="8" y="18" width="48" height="20" rx="5"/>' +
      '<path d="M14 26h36M14 32h30" opacity=".55"/>' +
      '<path d="M18 44c0 4 3 6 3 9M32 44c0 5-3 7-3 10M46 44c0 4 3 6 3 9"/>' + E,
    /* سباكة */
    plumbing: V +
      '<path d="M10 40h12v-8a6 6 0 0 1 6-6h10"/>' +
      '<rect x="34" y="20" width="10" height="12" rx="2"/>' +
      '<path d="M39 14v6M39 32v6"/>' +
      '<path d="M48 30c3 4 5 6 5 9a5 5 0 0 1-10 0c0-3 2-5 5-9Z" ' + F + '/>' +
      '<path d="M48 30c3 4 5 6 5 9a5 5 0 0 1-10 0c0-3 2-5 5-9Z"/>' + E,
    /* كهرباء */
    electric: V +
      '<path d="M26 10 14 34h11l-3 20 18-26H29l3-18Z" ' + F + '/>' +
      '<path d="M26 10 14 34h11l-3 20 18-26H29l3-18Z"/>' + E,
    /* دهانات */
    paint: V +
      '<rect x="12" y="14" width="26" height="12" rx="3"/>' +
      '<path d="M38 20h8a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3h-9"/>' +
      '<rect x="24" y="26" width="6" height="18" rx="2"/>' +
      '<path d="M18 44h18v8H18z" ' + F + '/><path d="M18 44h18v8H18z"/>' + E,
    /* نجارة */
    carpentry: V +
      '<path d="M8 42h26l6-8H14l-6 8Z" ' + F + '/><path d="M8 42h26l6-8H14l-6 8Z"/>' +
      '<path d="M40 34h6a8 8 0 0 0 8-8V18"/>' +
      '<path d="M50 22h8M54 18v8"/>' +
      '<path d="M10 48h30"/>' + E,
    /* مفروشات */
    furniture: V +
      '<path d="M12 40v-8a5 5 0 0 1 5-5h30a5 5 0 0 1 5 5v8"/>' +
      '<path d="M10 40h44v8a2 2 0 0 1-2 2H12a2 2 0 0 1-2-2v-8Z" ' + F + '/>' +
      '<path d="M10 40h44v8a2 2 0 0 1-2 2H12a2 2 0 0 1-2-2v-8Z"/>' +
      '<path d="M22 27v13M42 27v13M14 50v4M50 50v4"/>' + E,
    /* تنظيف */
    cleaning: V +
      '<path d="M24 26h12v6H24z"/>' +
      '<path d="M26 26v-6h8v6"/>' +
      '<path d="M22 32h16l-2 22a3 3 0 0 1-3 3h-6a3 3 0 0 1-3-3l-2-22Z" ' + F + '/>' +
      '<path d="M22 32h16l-2 22a3 3 0 0 1-3 3h-6a3 3 0 0 1-3-3l-2-22Z"/>' +
      '<path d="M30 42v8"/>' +
      '<path d="M46 14l1.6 4.4L52 20l-4.4 1.6L46 26l-1.6-4.4L40 20l4.4-1.6L46 14Z"/>' + E,
    /* نقل أثاث */
    moving: V +
      '<path d="M14 26h22v24H14z" ' + F + '/><path d="M14 26h22v24H14z"/>' +
      '<path d="M14 34h22M25 26v24"/>' +
      '<path d="M42 34h6l4 6v10h-10z"/>' +
      '<circle cx="21" cy="52" r="3"/><circle cx="45" cy="52" r="3"/>' + E,
    /* أجهزة */
    appliances: V +
      '<rect x="14" y="10" width="30" height="44" rx="5"/>' +
      '<path d="M14 22h30"/>' +
      '<circle cx="29" cy="38" r="9" ' + F + '/><circle cx="29" cy="38" r="9"/>' +
      '<path d="M20 16h6"/>' +
      '<path d="M48 18h4v10h-4z"/>' + E,
    /* حدادة */
    metal: V +
      '<path d="M10 20h44M10 32h44M10 44h44"/>' +
      '<path d="M18 12v40M32 12v40M46 12v40"/>' +
      '<circle cx="18" cy="26" r="2" ' + F + '/><circle cx="32" cy="38" r="2" ' + F + '/><circle cx="46" cy="26" r="2" ' + F + '/>' + E,
    /* زجاج */
    glass: V +
      '<rect x="12" y="12" width="40" height="40" rx="4"/>' +
      '<path d="M32 12v40M12 32h40" opacity=".5"/>' +
      '<path d="M18 20l6-6M24 50l10-10" opacity=".7"/>' + E,
    /* مكافحة حشرات */
    pest: V +
      '<ellipse cx="32" cy="36" rx="9" ry="12" ' + F + '/>' +
      '<ellipse cx="32" cy="36" rx="9" ry="12"/>' +
      '<path d="M32 24v24M23 32h18M23 40h18"/>' +
      '<path d="M23 26l-6-6M41 26l6-6M23 46l-6 6M41 46l6 6"/>' + E,
    /* منزل ذكي */
    smart: V +
      '<path d="M12 30 32 14l20 16"/>' +
      '<path d="M18 30v22h28V30" opacity=".55"/>' +
      '<circle cx="32" cy="40" r="6"/>' +
      '<path d="M22 36a12 12 0 0 1 20 0M26 40a7 7 0 0 1 12 0" opacity=".7"/>' + E,
    /* حدائق */
    garden: V +
      '<path d="M32 52V26"/>' +
      '<path d="M32 34c-8 0-14-5-14-12 8 0 14 4 14 12Z" ' + F + '/>' +
      '<path d="M32 34c-8 0-14-5-14-12 8 0 14 4 14 12Z"/>' +
      '<path d="M32 42c8 0 14-5 14-12-8 0-14 4-14 12Z" ' + F + '/>' +
      '<path d="M32 42c8 0 14-5 14-12-8 0-14 4-14 12Z"/>' +
      '<path d="M20 52h24"/>' + E,
    /* طبي */
    medical: V +
      '<rect x="10" y="20" width="44" height="30" rx="5"/>' +
      '<path d="M24 20v-6a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v6"/>' +
      '<path d="M32 28v14M25 35h14"/>' + E,
    /* سيارات */
    car: V +
      '<path d="M12 40v-8l6-12h28l6 12v8"/>' +
      '<path d="M10 40h44v6a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-2H18v2a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-6Z" ' + F + '/>' +
      '<path d="M10 40h44v6a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-2H18v2a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-6Z"/>' +
      '<path d="M18 32h28M22 20l-3 12M42 20l3 12"/>' + E,
    /* غسيل سيارات */
    carwash: V +
      '<path d="M12 42v-8l5-10h30l5 10v8"/>' +
      '<path d="M10 42h44v5H10z" ' + F + '/><path d="M10 42h44v5H10z"/>' +
      '<circle cx="22" cy="18" r="4"/><circle cx="34" cy="12" r="3"/><circle cx="45" cy="18" r="4"/>' + E,
    /* مناسبات */
    events: V +
      '<path d="M32 10c5 0 9 5 9 11s-4 11-9 11-9-5-9-11 4-11 9-11Z" ' + F + '/>' +
      '<path d="M32 10c5 0 9 5 9 11s-4 11-9 11-9-5-9-11 4-11 9-11Z"/>' +
      '<path d="M32 32v4M32 44c0 4 3 5 3 8a3 3 0 0 1-6 0c0-3 3-4 3-8Z"/>' +
      '<path d="M16 46c4 0 6 3 6 6M48 46c-4 0-6 3-6 6" opacity=".5"/>' + E,
    /* هدايا */
    gifts: V +
      '<rect x="10" y="26" width="44" height="28" rx="4"/>' +
      '<path d="M10 36h44M32 26v28"/>' +
      '<path d="M32 26c-4-8-14-9-14-3 0 4 7 3 14 3Zm0 0c4-8 14-9 14-3 0 4-7 3-14 3Z"/>' + E,
    /* تصوير */
    photo: V +
      '<rect x="8" y="18" width="48" height="32" rx="5"/>' +
      '<path d="M24 18l3-5h10l3 5"/>' +
      '<circle cx="32" cy="34" r="9" ' + F + '/><circle cx="32" cy="34" r="9"/>' +
      '<path d="M46 26h3"/>' + E,
    /* توصيل */
    delivery: V +
      '<path d="M10 22h24v20H10z" ' + F + '/><path d="M10 22h24v20H10z"/>' +
      '<path d="M34 28h8l8 8v6H34z"/>' +
      '<circle cx="20" cy="48" r="3"/><circle cx="44" cy="48" r="3"/>' +
      '<path d="M16 30h12M16 36h8"/>' + E,
    /* سحب مركبات */
    towing: V +
      '<path d="M8 40V26h22l8 8v6"/>' +
      '<path d="M8 40h6M30 40h8M44 40h12" opacity=".6"/>' +
      '<path d="M40 24l10-8 6 2-2 8"/>' +
      '<circle cx="16" cy="44" r="4"/><circle cx="48" cy="44" r="4"/>' + E,
    /* سلامة */
    safety: V +
      '<path d="M32 10 52 17v14c0 11-8 19-20 23-12-4-20-12-20-23V17l20-7Z" ' + F + '/>' +
      '<path d="M32 10 52 17v14c0 11-8 19-20 23-12-4-20-12-20-23V17l20-7Z"/>' +
      '<path d="m24 32 6 6 12-12"/>' + E,
    /* ترميم */
    renovation: V +
      '<path d="M12 20h18v18H12z" ' + F + '/><path d="M12 20h18v18H12z"/>' +
      '<path d="M34 20h18v18H34z"/><path d="M12 42h18v10H12z"/><path d="M34 42h18v10H34z" opacity=".5"/>' + E,
    /* عام */
    other: V +
      '<circle cx="20" cy="20" r="7"/><rect x="37" y="13" width="14" height="14" rx="3"/>' +
      '<path d="M20 37 27 50H13l7-13Z"/><circle cx="44" cy="44" r="7"/>' + E
  };

  var BY_CATEGORY = {
    ac: "ac", plumbing: "plumbing", electric: "electric", paint: "paint", carpentry: "carpentry",
    furniture: "furniture", metal: "metal", glass: "glass", appliances: "appliances", cleaning: "cleaning",
    pest: "pest", renovation: "renovation", smart: "smart", garden: "garden", safety: "safety",
    medical: "medical", moving: "moving", errands: "delivery", delivery: "delivery", events: "events",
    gifts: "gifts", photo: "photo", carwash: "carwash", carrepair: "car", towing: "towing",
    rental: "other", other: "other"
  };

  function art(key) {
    return ART[BY_CATEGORY[key] || key] || ART.other;
  }
  window.KH_ART = { art: art, map: ART, byCategory: BY_CATEGORY };
})();
