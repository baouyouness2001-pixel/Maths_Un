/* ==========================================================================
   ad.js — صورة إعلان Unesstudy الثابتة + فيديو Instagram
   - الصورة ثابتة كما هي من assets/uness-services-banner.png.
   - منطقتا تواصل شفافيتان فوق الرقم والبريد فقط.
   - فيديو Instagram يبقى مستقلاً وبنفس الرابط وطريقة الفتح المباشر.
   ========================================================================== */
"use strict";
(function(){
  if (typeof CONFIG === "undefined" || !CONFIG.AD_ENABLED) return;

  function bannerHTML(){
    var phone = String(CONFIG.phoneIntl || "").replace(/[^+\\d]/g, "");
    var email = String(CONFIG.email || "");
    var whatsapp = String(CONFIG.whatsappNumber || "").replace(/\\D/g, "");
    return `
      <section class="ad-banner" aria-label="إعلان خدمات Unesstudy">
        <div class="ad-banner-frame">
          <img class="ad-banner-image"
               src="assets/uness-services-banner.png"
               alt="Unesstudy — خدمات دراسية: ملخصات PDF، اختبارات QCM، مواقع دراسية خاصة، وعروض تقديمية أكاديمية"
               width="2048" height="1152" loading="lazy" decoding="async">
          <a class="ad-banner-hotspot ad-banner-whatsapp"
             href="https://wa.me/${whatsapp}" target="_blank" rel="noopener"
             aria-label="تواصل عبر واتساب على الرقم ${phone}"></a>
          <a class="ad-banner-hotspot ad-banner-email"
             href="mailto:${email}" aria-label="إرسال بريد إلكتروني إلى ${email}"></a>
        </div>
      </section>`;
  }

  /* Instagram: نفس الرابط ونفس بطاقة النقرة الواحدة، مستقلة عن الإعلان. */
  function instagramHTML(){
    if (!CONFIG.AD_VIDEO_URL) return "";
    return `
      <section class="ad-video" data-ad-video aria-label="فيديو Unesstudy على Instagram">
        <div class="ad-video-head">
          <span class="ad-video-mark" aria-hidden="true">▶</span>
          <span>${CONFIG.AD_VIDEO_HINT || "شاهد الفيديو التعريفي"}</span>
        </div>
        <a class="ad-video-ph" data-ad-video-link href="${CONFIG.AD_VIDEO_URL}"
           target="_blank" rel="noopener" aria-label="شاهد الفيديو مباشرة على Instagram">
          <span class="ad-video-phone" aria-hidden="true">
            <span class="ad-video-notch"></span>
            <span class="ad-video-screen">
              <span class="ad-video-line w1"></span>
              <span class="ad-video-line w2"></span>
              <span class="ad-video-dot"></span>
            </span>
          </span>
          <span class="ad-video-play" aria-hidden="true">▶</span>
          <span class="ad-video-txt">شاهد الفيديو مباشرة على Instagram — نقرة واحدة</span>
        </a>
      </section>`;
  }

  function adHTML(){ return bannerHTML() + instagramHTML(); }

  function mount(){
    var home=document.getElementById("home");
    var soon=home && home.querySelector(".soon");
    if(home && soon && !home.querySelector(".ad-banner")){
      soon.insertAdjacentHTML("afterend",adHTML());
    }
    var note=document.querySelector("main .contact-note");
    if(note && !document.querySelector("main .ad-banner")){
      note.insertAdjacentHTML("beforebegin",adHTML());
    }
  }

  if(document.readyState==="loading"){
    document.addEventListener("DOMContentLoaded",mount,{once:true});
  }else{
    mount();
  }
})();
