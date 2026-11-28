/* ==========================================================================
   slides.js — محرك السلايدات داخل صفحة الفقرة (section.html)
   يقرأ ?chap=chapX&sec=secY من الرابط، يحمّل ملف المحتوى، ثم يعرض الشرائح
   واحدة واحدة مع: أزرار السابق/التالي، السحب بالهاتف، أسهم الحاسوب،
   شريط التقدم، عداد الشرائح، وزر «مكتمل ✓».
   ========================================================================== */

"use strict";

(function(){

  /* ---------- 1) قراءة المعاملات من الرابط ---------- */
  const params = new URLSearchParams(location.search);
  const chapId = params.get("chap") || "chap1";
  const secId  = params.get("sec")  || "raisonnement";

  const chapter  = getChapter(chapId);
  const section  = getSection(chapId, secId);

  /* ---------- 2) أنواع الصناديق: اسم فرنسي + تسمية عربية + لون ثابت ---------- */
  const BLOCK_TYPES = {
    definition : { fr: "Définition",          ar: "تعريف" },
    theoreme   : { fr: "Théorème",            ar: "نظرية" },
    proposition: { fr: "Proposition",         ar: "خاصية" },
    methode    : { fr: "Méthode",             ar: "طريقة" },
    exemple    : { fr: "Exemple",             ar: "مثال" },
    remarque   : { fr: "Remarque",            ar: "ملاحظة" },
    preuve     : { fr: "Démonstration",       ar: "برهان" },
    attention  : { fr: "Attention",           ar: "انتباه" },
    erreur     : { fr: "Erreurs fréquentes",  ar: "أخطاء شائعة" },
    astuce     : { fr: "Astuces",             ar: "نصائح وحيل" },
  };

  /* ---------- 3) حالة المحرك ---------- */
  const posKey  = "yb-pos:" + chapId + "/" + secId;   /* آخر شريحة تمت قراءتها */
  const doneMap = lsGet("yb-done", {});               /* الفقرات المكتملة */
  const doneKey = chapId + "/" + secId;
  let slides = [];
  let cur = 0;

  /* ---------- 4) بناء HTML لصندوق واحد ---------- */
  function pairHTML(fr, ar, arClass){
    let s = "";
    if(fr) s += `<div class="fr" dir="ltr">${fr}</div>`;
    if(ar) s += `<div class="${arClass || "ar"}" dir="rtl">${ar}</div>`;
    return s;
  }

  function blockHTML(b){
    if(!b || !b.type) return "";
    const meta = BLOCK_TYPES[b.type];
    if(!meta) return "";

    let inner = "";
    if(Array.isArray(b.items)){
      inner = `<ul class="box-list">` + b.items.map(it => {
        return `<li>${pairHTML(it.fr, it.ar, "ar")}</li>`;
      }).join("") + `</ul>`;
    }else{
      inner = pairHTML(b.fr, b.ar);
    }

    return `
      <div class="box box-${b.type}">
        <div class="box-head">
          <span class="box-name hand">${meta.fr}</span>
          <span class="box-name-ar">${meta.ar}</span>
        </div>
        <div class="box-body">${inner}</div>
      </div>`;
  }

  /* ---------- 5) عرض الشريحة الحالية ---------- */
  function render(){
    const s = slides[cur];
    const c = $("#slide-container");

    c.innerHTML = `
      <article class="slide">
        <div class="slide-top">
          <span class="slide-num">${cur + 1} / ${slides.length}</span>
          <h2 class="slide-title hand">${s.title || ""}</h2>
          ${s.titleAr ? `<span class="slide-title-ar">${s.titleAr}</span>` : ""}
        </div>
        <div class="slide-blocks">${(s.blocks || []).map(blockHTML).join("")}</div>
      </article>`;

    /* شريط التقدم */
    const pct = ((cur + 1) / slides.length) * 100;
    $("#progress-bar").style.width = pct + "%";

    /* العداد والأزرار */
    $("#slide-counter").textContent = (cur + 1) + " / " + slides.length;
    $("#prev-btn").disabled = (cur === 0);
    $("#next-btn").disabled = (cur === slides.length - 1);

    /* حالة زر مكتمل */
    updateDoneBtn();

    /* حفظ موضع القراءة */
    lsSet(posKey, cur);
    lsSet("yb-last", "section.html?chap=" + chapId + "&sec=" + secId);

    /* تحويل الصيغ الرياضية */
    ybRenderMath(c);

    /* عند الوصول لآخر شريحة */
    if(cur === slides.length - 1 && !doneMap[doneKey]){
      showToast("أحسنت! وصلت لآخر شريحة — لا تنسَ ضغط «مكتمل ✓» بالأسفل");
    }

    /* تمرير لأعلى الشريحة عند التنقل */
    const track = document.querySelector(".progress-track");
    window.scrollTo({ top: (track ? track.offsetTop : 0), behavior: "smooth" });
  }

  function goTo(i){
    const n = Math.max(0, Math.min(slides.length - 1, i));
    if(n === cur) { render(); return; }
    cur = n;
    render();
  }
  function next(){ goTo(cur + 1); }
  function prev(){ goTo(cur - 1); }

  /* ---------- 6) زر «مكتمل ✓» ---------- */
  function updateDoneBtn(){
    const b = $("#done-btn");
    if(!b) return;
    const done = !!doneMap[doneKey];
    b.classList.toggle("active", done);
    b.textContent = done ? "مكتمل ✓ — تم الحفظ" : "مكتمل ✓";
  }

  function toggleDone(){
    doneMap[doneKey] = !doneMap[doneKey];
    if(!doneMap[doneKey]) delete doneMap[doneKey];
    lsSet("yb-done", doneMap);
    updateDoneBtn();
    showToast(doneMap[doneKey] ? "أحسنت يا " + (getMyName() || "صديقي") + "! تم تسجيل إنجاز الفقرة" : "تم إلغاء الإنجاز");
  }

  /* ---------- 7) أزرار أسفل الفقرة (ملخص / Exercices / QCM) ---------- */
  function wireActions(){
    $("#done-btn").addEventListener("click", toggleDone);
    $("#sum-btn").addEventListener("click", () =>
      showToast("صفحة الملخص (Fiche) تأتي مع اكتمال محتوى هذا الشابتر في الخطوات القادمة"));
    $("#ex-btn").addEventListener("click", () =>
      showToast("تمارين الفقرات تُضاف في خطوة التمارين — بعد المصادقة على نصوصها"));
    $("#qcm-btn").addEventListener("click", () =>
      showToast("QCM هذه الفقرة يُضاف في خطوة QCM"));
  }

  /* ---------- 8) التنقل: أزرار + أسهم + سحب ---------- */
  function wireNav(){
    $("#next-btn").addEventListener("click", next);
    $("#prev-btn").addEventListener("click", prev);

    /* أسهم الحاسوب — في RTL: السهم الأيسر = التالي */
    document.addEventListener("keydown", (e) => {
      const tag = (e.target.tagName || "").toLowerCase();
      if(tag === "input" || tag === "textarea" || e.target.isContentEditable) return;
      if(e.key === "ArrowLeft"){ e.preventDefault(); next(); }
      else if(e.key === "ArrowRight"){ e.preventDefault(); prev(); }
    });

    /* السحب على الهاتف */
    const c = $("#slide-container");
    let startX = 0, startY = 0, moved = false;
    c.addEventListener("touchstart", (e) => {
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
      moved = false;
    }, { passive: true });
    c.addEventListener("touchmove", () => { moved = true; }, { passive: true });
    c.addEventListener("touchend", (e) => {
      if(moved) return;
      const dx = e.changedTouches[0].clientX - startX;
      const dy = e.changedTouches[0].clientY - startY;
      if(Math.abs(dx) < 55 || Math.abs(dy) > Math.abs(dx)) return;
      /* RTL: سحب لليمين يكشف ما بعدها؟ لا — في القراءة العربية
         المحتوى ينساب من اليمين لليسار، فالسحب لليسار = التالي */
      if(dx < 0) next(); else prev();
    }, { passive: true });
  }

  /* ---------- 9) فقرة بدون محتوى بعد ---------- */
  function placeholder(msg){
    $("#slide-container").innerHTML = `
      <div class="card ph-card">
        <span class="ph-badge">قريبًا</span>
        <h2 class="hand">${section ? section.fr : ""}</h2>
        ${section ? `<p class="slide-title-ar">${section.ar}</p>` : ""}
        <p>${msg || "محتوى هذه الفقرة يُضاف بالترتيب: الشابتر 1 ثم 2 ثم 3 ثم 4، فقرة بفقرة، حسب الخطوات المتفق عليها."}</p>
        <a class="btn btn-primary" href="index.html">العودة للرئيسية</a>
      </div>`;
    $("#progress-bar").style.width = "0%";
    $("#nav-row").style.display = "none";
    $("#section-actions").style.display = "none";
    $("#slide-counter").textContent = "— / —";
  }

  /* ---------- 10) تحميل ملف المحتوى ---------- */
  function loadContentFile(src, onOk, onErr){
    const s = document.createElement("script");
    s.src = src;
    s.onload = onOk;
    s.onerror = onErr;
    document.head.appendChild(s);
  }

  /* ---------- 11) الإقلاع ---------- */
  document.addEventListener("DOMContentLoaded", () => {

    if(!chapter || !section){
      placeholder("الرابط غير صحيح: تأكد من معاملي chap و sec في العنوان.");
      return;
    }

    document.title = "Chapitre " + chapter.num + " — " + section.fr + " — " + CONFIG.ownerFr;
    ybSetHeaderTitle(section.fr, section.ar);

    const file = (typeof SECTION_FILES !== "undefined") ? SECTION_FILES[chapId + "/" + secId] : null;
    if(!file){
      placeholder();
      return;
    }

    loadContentFile(file,
      /* نجاح التحميل */
      () => {
        const C = window.SECTION_CONTENT;
        if(!C || !C.slides || !C.slides.length){
          placeholder("ملف المحتوى موجود لكنه فارغ أو غير مكتمل.");
          return;
        }
        slides = C.slides;
        cur = Math.min(Math.max(0, lsGet(posKey, 0)), slides.length - 1);
        wireNav();
        wireActions();
        render();
      },
      /* فشل التحميل */
      () => placeholder("تعذر تحميل ملف المحتوى: " + file)
    );
  });

})();
