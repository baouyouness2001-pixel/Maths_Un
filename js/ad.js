/* ==========================================================================
   ad.js — إعلان خدمة «حوّل ملفك إلى ملخص» (تصميم فقط)
   --------------------------------------------------------------------------
   • بدون نموذج وبدون خادم: الزر الوحيد للطلب هو واتساب برسالة مكتوبة مسبقاً.
   • كل النصوص والإعدادات تُقرأ من CONFIG في js/config.js:
       AD_ENABLED, AD_WHATSAPP, AD_TITLE, AD_SUBTITLE, AD_PACKAGES,
       AD_NEW_BADGE, AD_DISCOUNT_TEXT, AD_SPOTS_TOTAL, AD_SPOTS_LEFT,
       AD_SOLDOUT_TEXT, AD_BTN_TEXT, AD_SECOND_BTN_TEXT/HREF,
       AD_VIDEO_URL/HINT/FALLBACK, AD_NOTE_RIGHTS,
       AD_MSG_INTRO, AD_MSG_FIELDS, AD_MSG_DISCOUNT, AD_MINI_TEXT.
   • ثلاث باقات بدون أثمنة ولا مدة (AD_PACKAGES).
   • AD_SPOTS_LEFT = 0  →  تختفي الشارة والعدّاد ويظهر «اكتمل العرض...»
     وتُحذف جملة الخصم من رسالة واتساب تلقائياً.
   • AD_ENABLED = false  →  لا شيء يُعرض إطلاقاً (بطاقة ولا شرائط).
   • فيديو Instagram: البطاقة مرسومة محلياً (SVG) ولا يُحمَّل أي مورد
     خارجي — لا وسم iframe ولا صورة — إلا بعد نقر الزائر الصريح،
     ومعه رابط دائم «شاهد على Instagram» كحل بديل (noopener).
   • أيقونة SVG مخصّصة (ورقة PDF ← شاشة موقع) تُستعمل في البطاقة
     والشريطين المصغّرين — مرسومة هنا بألوان الموقع.
   • أماكن الظهور:
       1) بطاقة كاملة في الرئيسية: بعد بطاقة «قريباً» وقبل الفوتر.
       2) بطاقة كاملة في صفحة «تواصل» قبل ملاحظة الأسفل.
       3) شريط مصغر أسفل القائمة الجانبية في كل الصفحات.
     الشريط المصغر له زر «×» للإخفاء — والإخفاء محفوظ في localStorage.
   • اسم الزائر يُقرأ من localStorage (نفس دخول الموقع) ويوضع في بداية
     رسالة واتساب وداخل معاينة SVG.
   ========================================================================== */

"use strict";

(function(){

  /* ---------- 0) الحارس: الإيقاف الكامل بسطر واحد ---------- */
  if (typeof CONFIG === "undefined" || !CONFIG.AD_ENABLED) return;

  var spotsLeft    = Number(CONFIG.AD_SPOTS_LEFT) || 0;
  var offerActive  = spotsLeft > 0;                 /* العرض ساري المفعول؟ */
  var MINI_KEY     = "yb-ad-mini";                  /* مفتاح إخفاء الشريط المصغر */

  /* ---------- 1) رسالة واتساب المكتوبة مسبقاً ---------- */
  function adName(){
    try{ return (typeof getMyName === "function" && getMyName()) || "...."; }
    catch(e){ return "...."; }
  }

  function adMsg(){
    var lines = [
      "مرحباً يونس، أنا " + adName() + "، " + CONFIG.AD_MSG_INTRO,
      CONFIG.AD_MSG_FIELDS
    ];
    if (offerActive) lines.push(CONFIG.AD_MSG_DISCOUNT);
    return lines.join("\n");
  }

  function adLink(){
    return "https://wa.me/" + CONFIG.AD_WHATSAPP + "?text=" + encodeURIComponent(adMsg());
  }

  /* ---------- 2) أيقونات SVG (مرسومة هنا — بدون صور خارجية) ---------- */
  var IC_WA = (typeof ICON_WA !== "undefined") ? ICON_WA :
    '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2zm5.3 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-1.7-.1-.4-.1-1-.3-1.7-.6-2.9-1.3-4.8-4.2-5-4.4-.1-.2-1.2-1.6-1.2-3s.7-2.1 1-2.4c.3-.3.6-.4.8-.4h.6c.2 0 .4 0 .7.5.3.6.9 2.2 1 2.3.1.2.1.3 0 .5-.3.7-.7 1-.5 1.3.7 1.2 1.6 2 2.7 2.6.3.2.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.3 1.1c.3.2.5.3.6.4 0 .2 0 .7-.2 1.4z"/></svg>';

  var IC_X = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>';
  var IC_PLAY = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5z"/></svg>';

  /* الأيقونة المخصّصة للخدمة: ورقة PDF ← سهم ← شاشة موقع (ألوان الموقع) */
  var IC_DOC2SITE = '<svg class="ad-ico" viewBox="0 0 64 44" fill="none" aria-hidden="true">' +
    /* ورقة PDF */
    '<g>' +
      '<path d="M8 4h16l6 6v22a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3z" fill="var(--card)" stroke="var(--red)" stroke-width="2"/>' +
      '<path d="M24 4l6 6h-6z" fill="var(--red)" opacity=".85"/>' +
      '<text x="19" y="22" text-anchor="middle" fill="var(--red)" font-size="8.5" font-weight="800" font-family="Cairo, sans-serif">PDF</text>' +
      '<path d="M11 28h16M11 32h11" stroke="var(--border)" stroke-width="2" stroke-linecap="round"/>' +
    '</g>' +
    /* سهم */
    '<g stroke="var(--gold)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M33 22h9"/>' +
      '<path d="M39 17l5 5-5 5"/>' +
    '</g>' +
    /* شاشة موقع */
    '<g>' +
      '<rect x="46" y="8" width="16" height="26" rx="3" fill="var(--navy)"/>' +
      '<circle cx="49.5" cy="11.5" r="1.2" fill="var(--red)"/>' +
      '<circle cx="52.5" cy="11.5" r="1.2" fill="var(--gold)"/>' +
      '<circle cx="55.5" cy="11.5" r="1.2" fill="var(--ex)"/>' +
      '<rect x="48" y="15" width="12" height="4" rx="1.5" fill="#ffffff" opacity=".85"/>' +
      '<rect x="48" y="21" width="12" height="2.4" rx="1.2" fill="#ffffff" opacity=".45"/>' +
      '<rect x="48" y="25" width="8" height="2.4" rx="1.2" fill="#ffffff" opacity=".45"/>' +
      '<rect x="49" y="29.5" width="10" height="3" rx="1.5" fill="#25d366"/>' +
    '</g>' +
  '</svg>';

  /* ---------- 3) معاينة SVG: ورقة PDF ← ملخص ← موقع باسم الزائر ---------- */
  function previewSVG(){
    return `
    <svg viewBox="0 0 560 300" role="img" aria-label="معاينة: من ملف PDF إلى ملخص ثم نسخة موقع باسمك">
      <g class="ad-f1">
        <rect x="414" y="52" width="104" height="150" rx="10"
              fill="var(--card)" stroke="var(--border)" stroke-width="2"/>
        <path d="M492 52 h16 v16 z" fill="var(--bg)" stroke="var(--border)" stroke-width="1"/>
        <path d="M492 52 l16 16 h-16 z" fill="color-mix(in srgb, var(--text) 10%, var(--card))"/>
        <text x="466" y="96" text-anchor="middle" fill="var(--red)"
              font-size="21" font-weight="800" letter-spacing="2" font-family="Cairo, sans-serif">PDF</text>
        <rect x="430" y="114" width="72" height="6" rx="3" fill="var(--border)"/>
        <rect x="430" y="128" width="72" height="6" rx="3" fill="var(--border)"/>
        <rect x="430" y="142" width="72" height="6" rx="3" fill="var(--border)"/>
        <rect x="430" y="156" width="48" height="6" rx="3" fill="var(--border)"/>
        <text x="466" y="226" text-anchor="middle" fill="var(--muted)"
              font-size="12" font-weight="700" font-family="Cairo, sans-serif">ملفك</text>
      </g>

      <g class="ad-ar1">
        <path d="M406 126 C 384 112, 368 112, 350 122" fill="none"
              stroke="var(--muted)" stroke-width="2.5" stroke-linecap="round"/>
        <polygon points="352,114 344,126 358,128" fill="var(--muted)"/>
      </g>

      <g class="ad-f2">
        <rect x="214" y="42" width="132" height="172" rx="10"
              fill="var(--card)" stroke="var(--border)" stroke-width="2"/>
        <rect x="224" y="58" width="112" height="30" rx="6"
              fill="var(--def-bg)" stroke="var(--def)" stroke-width="1.5"/>
        <text x="280" y="77" text-anchor="middle" fill="var(--def)"
              font-size="11" font-weight="700" font-family="Cairo, sans-serif">Définition</text>
        <rect x="224" y="96" width="112" height="30" rx="6"
              fill="var(--ex-bg)" stroke="var(--ex)" stroke-width="1.5"/>
        <text x="280" y="115" text-anchor="middle" fill="var(--ex)"
              font-size="11" font-weight="700" font-family="Cairo, sans-serif">Exemple</text>
        <rect x="224" y="138" width="112" height="6" rx="3" fill="var(--border)"/>
        <rect x="224" y="152" width="112" height="6" rx="3" fill="var(--border)"/>
        <rect x="224" y="166" width="82" height="6" rx="3" fill="var(--border)"/>
        <text x="280" y="236" text-anchor="middle" fill="var(--muted)"
              font-size="12" font-weight="700" font-family="Cairo, sans-serif">ملخص مرتب</text>
      </g>

      <g class="ad-ar2">
        <path d="M206 126 C 184 112, 168 112, 152 120" fill="none"
              stroke="var(--muted)" stroke-width="2.5" stroke-linecap="round"/>
        <polygon points="154,112 146,124 160,126" fill="var(--muted)"/>
      </g>

      <g class="ad-f3">
        <rect x="40" y="46" width="158" height="168" rx="12"
              fill="var(--card)" stroke="var(--border)" stroke-width="2"/>
        <circle cx="56"  cy="59" r="3.5" fill="var(--red)"/>
        <circle cx="68"  cy="59" r="3.5" fill="var(--gold)"/>
        <circle cx="80"  cy="59" r="3.5" fill="var(--ex)"/>
        <line x1="40" y1="70" x2="198" y2="70" stroke="var(--border)" stroke-width="1.5"/>
        <rect x="52" y="80" width="134" height="34" rx="6" fill="var(--navy)"/>
        <rect x="62" y="92" width="72" height="5" rx="2.5" fill="#ffffff" opacity=".85"/>
        <rect x="62" y="101" width="48" height="5" rx="2.5" fill="#ffffff" opacity=".55"/>
        <rect x="52" y="122" width="134" height="22" rx="11"
              fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1"/>
        <text id="ad-svg-name" x="119" y="137" text-anchor="middle" fill="var(--accent)"
              font-size="11" font-weight="700" font-family="Cairo, sans-serif">زائر</text>
        <rect x="52" y="152" width="134" height="5" rx="2.5" fill="var(--border)"/>
        <rect x="52" y="163" width="100" height="5" rx="2.5" fill="var(--border)"/>
        <rect x="52" y="178" width="62" height="16" rx="8" fill="#25d366"/>
        <text x="83" y="190" text-anchor="middle" fill="#06301b"
              font-size="9" font-weight="700" font-family="Cairo, sans-serif">واتساب</text>
        <text x="119" y="236" text-anchor="middle" fill="var(--muted)"
              font-size="12" font-weight="700" font-family="Cairo, sans-serif">نسخة موقع باسمك</text>
      </g>
    </svg>`;
  }

  /* ---------- 4) قوالب HTML ---------- */
  /* ثلاث باقات بدون أثمنة — من CONFIG.AD_PACKAGES */
  function packagesHTML(){
    var ICONS = [
      /* PDF فقط: ورقة */
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/></svg>',
      /* PDF + QCM: صح دائري */
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="m8.5 12 2.5 2.5 4.5-5"/></svg>',
      /* PDF + موقع: شاشة */
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="2" y="4" width="20" height="14" rx="2"/><path d="M8 21h8M12 18v3"/></svg>',
    ];
    return CONFIG.AD_PACKAGES.map(function(p, i){
      return `<li>${ICONS[i % ICONS.length]}<div><b>${p.t}</b><span>${p.d}</span></div></li>`;
    }).join("");
  }

  function offerHTML(){
    if (offerActive){
      return `
        <span class="ad-stamp">${CONFIG.AD_DISCOUNT_TEXT}</span>
        <span class="ad-counter">المقاعد المتبقية: ${spotsLeft} / ${CONFIG.AD_SPOTS_TOTAL}</span>`;
    }
    return `<span class="ad-soldout">${CONFIG.AD_SOLDOUT_TEXT}</span>`;
  }

  /* بطاقة فيديو Instagram: مرسومة محلياً، ولا شيء خارجي قبل النقر */
  function videoHTML(){
    if (!CONFIG.AD_VIDEO_URL) return "";
    return `
    <div class="ad-video" data-ad-video>
      <div class="ad-video-head">${IC_DOC2SITE}<span>${CONFIG.AD_VIDEO_HINT}</span></div>
      <button type="button" class="ad-video-ph" data-ad-video-ph
              aria-label="تشغيل الفيديو من Instagram">
        <span class="ad-video-phone" aria-hidden="true">
          <span class="ad-video-notch"></span>
          <span class="ad-video-screen">
            <span class="ad-video-line w1"></span>
            <span class="ad-video-line w2"></span>
            <span class="ad-video-dot"></span>
          </span>
        </span>
        <span class="ad-video-play">${IC_PLAY}</span>
        <span class="ad-video-txt">اضغط لمشاهدة الفيديو — Instagram</span>
      </button>
      <a class="ad-video-fallback" href="${CONFIG.AD_VIDEO_URL}" target="_blank" rel="noopener">
        ${CONFIG.AD_VIDEO_FALLBACK}
      </a>
    </div>`;
  }

  function bindVideo(root){
    var ph = root.querySelector("[data-ad-video-ph]");
    if(!ph) return;
    ph.addEventListener("click", function(){
      var box = root;
      var url = CONFIG.AD_VIDEO_URL.replace(/\/+$/, "") + "/embed";
      var ifr = document.createElement("iframe");
      ifr.setAttribute("src", url);
      ifr.setAttribute("title", CONFIG.AD_VIDEO_HINT || "فيديو تعريفي");
      ifr.setAttribute("allowfullscreen", "");
      ifr.setAttribute("frameborder", "0");
      ifr.setAttribute("scrolling", "no");
      box.classList.add("loaded");
      ph.replaceWith(ifr);
    });
  }

  function bigCardHTML(){
    return `
    <section class="ad-card" id="ad-card" aria-label="خدمة تحويل الملفات إلى ملخصات">
      <div class="ad-sheet">
        <span class="ad-fold" aria-hidden="true"></span>
        <span class="ad-fold-flap" aria-hidden="true"></span>
        <span class="ad-tape" aria-hidden="true"></span>
        <span class="ad-sticky hand" aria-hidden="true">${CONFIG.AD_NEW_BADGE}</span>

        <div class="ad-body">
          <div class="ad-text">
            <h3 class="ad-title ad-anim"><span class="ad-title-ico">${IC_DOC2SITE}</span>${CONFIG.AD_TITLE}</h3>
            <p class="ad-sub ad-anim">${CONFIG.AD_SUBTITLE}</p>
            <ul class="ad-points ad-anim">${packagesHTML()}</ul>
            <div class="ad-offer ad-anim">${offerHTML()}</div>
            <div class="ad-cta ad-anim">
              <div class="ad-cta-row">
                <a class="btn btn-wa btn-big" data-ad-wa href="${adLink()}" target="_blank" rel="noopener">
                  ${IC_WA}<span>${CONFIG.AD_BTN_TEXT}</span>
                </a>
                <a class="btn btn-ghost btn-big" href="${CONFIG.AD_SECOND_BTN_HREF}" target="_blank" rel="noopener">
                  ${CONFIG.AD_SECOND_BTN_TEXT}
                </a>
              </div>
              <p class="ad-note">${CONFIG.AD_NOTE_RIGHTS}</p>
            </div>
          </div>
          <div class="ad-preview ad-anim">${previewSVG()}</div>
        </div>

        ${videoHTML()}
      </div>
    </section>`;
  }

  function miniBarHTML(){
    return `
    <div class="ad-mini" data-ad-mini>
      <span class="ad-mini-ico">${IC_DOC2SITE}</span>
      <span class="ad-mini-t">${CONFIG.AD_MINI_TEXT}</span>
      <a class="btn btn-wa" data-ad-wa href="${adLink()}" target="_blank" rel="noopener">
        ${IC_WA}<span>${CONFIG.AD_BTN_TEXT}</span>
      </a>
      <button class="ad-mini-x" type="button" aria-label="إخفاء هذا الشريط">${IC_X}</button>
    </div>`;
  }

  /* ---------- 4-ب) تحديث اسم الزائر بعد شاشة الدخول ----------
     في أول زيارة يكتب الزائر اسمه بعد بناء الإعلان، لذا نعيد بناء
     روابط واتساب ونصّ المعاينة عند ظهور الصفحة الرئيسية وعند كل نقرة. */
  function refreshAdName(){
    var n = (typeof getMyName === "function" && getMyName()) || "زائر";
    var svg = document.getElementById("ad-svg-name");
    if (svg) svg.textContent = n;
    $all("[data-ad-wa]").forEach(function(a){ a.setAttribute("href", adLink()); });
  }

  function watchNameRefresh(){
    var home = document.getElementById("home");
    if (!home || typeof MutationObserver === "undefined") return;
    var mo = new MutationObserver(function(){
      if (!home.hidden) refreshAdName();
    });
    mo.observe(home, { attributes:true, attributeFilter:["hidden"] });
  }

  /* ---------- 5) إخفاء الشريط المصغر (محفوظ في localStorage) ---------- */
  function miniHidden(){
    try{ return localStorage.getItem(MINI_KEY) === "1"; }
    catch(e){ return false; }
  }

  function bindMini(bar){
    var x = bar.querySelector(".ad-mini-x");
    if(!x) return;
    x.addEventListener("click", function(){
      try{ localStorage.setItem(MINI_KEY, "1"); }catch(e){}
      $all("[data-ad-mini]").forEach(function(b){ b.remove(); });
      showToast("لن يظهر هذا الشريط مجدداً — يمكن إرجاعه بمسح بيانات الموقع");
    });
  }

  /* ---------- 6) ظهور البطاقة عند التمرير ---------- */
  function initReveal(card){
    if(!card) return;
    if(!("IntersectionObserver" in window)){
      card.classList.add("ad-in");
      return;
    }
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if(en.isIntersecting){
          card.classList.add("ad-in");
          io.disconnect();
        }
      });
    }, { threshold: .15 });
    io.observe(card);
  }

  /* ---------- 7) التركيب في الأماكن الثلاثة ----------
     مهم: ننتظر DOMContentLoaded حتى تكون القائمة الجانبية قد بُنيت
     بواسطة main.js (سكربتات defer تُنفَّذ قبل إطلاق الحدث). */
  function mount(){
    /* 1) بطاقة كاملة في الرئيسية: بعد بطاقة «قريباً» وقبل الفوتر */
    var home = document.getElementById("home");
    var soon = home && home.querySelector(".soon");
    if (home && soon && !document.getElementById("ad-card")){
      soon.insertAdjacentHTML("afterend", bigCardHTML());
      initReveal(document.getElementById("ad-card"));
      var v = document.querySelector("[data-ad-video]");
      if (v) bindVideo(v);
    }

    /* 2) بطاقة كاملة في صفحة «تواصل» قبل الملاحظة السفلية */
    var note = document.querySelector("main .contact-note");
    if (note && !document.getElementById("ad-card-contact")){
      note.insertAdjacentHTML("beforebegin", bigCardHTML().replace('id="ad-card"', 'id="ad-card-contact"'));
      initReveal(document.getElementById("ad-card-contact"));
      var vc = document.querySelector("[data-ad-video]");
      if (vc) bindVideo(vc);
    }

    /* 3) شريط مصغر أسفل القائمة الجانبية (كل الصفحات) */
    var mbody = document.querySelector("#menu-panel .menu-body");
    if (mbody && !miniHidden() && !mbody.querySelector("[data-ad-mini]")){
      mbody.insertAdjacentHTML("beforeend", miniBarHTML());
      bindMini(mbody.querySelector("[data-ad-mini]"));
    }

    /* 4) اسم الزائر: في أول زيارة يُكتب الاسم بعد بناء الإعلان،
       لذا نحدّث روابط واتساب ونصّ المعاينة عند ظهور الرئيسية */
    refreshAdName();
    watchNameRefresh();
  }

  if (document.readyState === "complete"){
    mount();
  }else{
    document.addEventListener("DOMContentLoaded", mount);
  }

})();
