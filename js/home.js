/* ==========================================================================
   home.js — منطق الصفحة الرئيسية: شاشة الاسم + الترحيب + بطاقات الشوابتر
   ========================================================================== */

"use strict";

(function(){

  function fillStatic(){
    $("#gate-year").textContent = CONFIG.academicYear;
    $("#hero-year").textContent = CONFIG.academicYear;
    $("#hero-prof").textContent = "درس الأستاذ " + CONFIG.courseProf;
  }

  /* ---------- شاشة الدخول بالاسم ---------- */
  function showGate(){
    $("#gate").hidden = false;
    $("#home").hidden = true;
    const input = $("#name-input");
    input.focus();
  }

  function submitName(){
    const input = $("#name-input");
    const name = input.value.trim();
    if(!name){
      input.focus();
      showToast("اكتب اسمك أولاً للبدء");
      return;
    }
    saveMyName(name);
    showToast("أهلاً بك يا " + name);
    showHome();
  }

  /* ---------- الرئيسية ---------- */
  function chapterCardHTML(c){
    const chips = c.sections.map(s => {
      const hasContent = (typeof SECTION_FILES !== "undefined") && !!SECTION_FILES[c.id + "/" + s.id];
      return hasContent
        ? `<a class="chip" href="section.html?chap=${c.id}&sec=${s.id}">
             <span>${s.fr}</span><span class="chip-ar">${s.ar}</span>
           </a>`
        : `<span class="chip chip-soon" title="يُضاف في الخطوات القادمة">
             <span>${s.fr}</span><span class="chip-ar">${s.ar}</span>
           </span>`;
    }).join("");

    return `
      <div class="chap-card">
        <div class="chap-head">
          <span class="chap-num">${c.num}</span>
          <div class="chap-titles">
            <div class="fr">${c.titleFr}</div>
            <div class="ar">${c.titleAr}</div>
          </div>
        </div>
        <div class="chip-list">${chips}</div>
        <div class="chap-foot">
          <a class="btn btn-soft" href="${c.pdf}" download>تحميل ملخص الشابتر PDF</a>
        </div>
      </div>`;
  }

  function showHome(){
    const name = getMyName();
    $("#gate").hidden = true;
    $("#home").hidden = false;

    $("#greeting").textContent = name ? ("أهلاً بك يا " + name) : "أهلاً بك";
    $("#chapters-grid").innerHTML = CHAPTERS.map(chapterCardHTML).join("");

    /* زر «ابدأ الدراسة»: يكمل من آخر فقرة تمت زيارتها */
    const last = lsGet("yb-last", "");
    const btn = $("#continue-btn");
    btn.textContent = last ? "تابع من حيث توقفت" : "ابدأ الدراسة";
    btn.onclick = () => {
      if(last){ location.href = last; }
      else{
        const c = CHAPTERS[0], s = c.sections[0];
        location.href = "section.html?chap=" + c.id + "&sec=" + s.id;
      }
    };
  }

  /* ---------- الإقلاع ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    fillStatic();
    $("#start-btn").addEventListener("click", submitName);
    $("#name-input").addEventListener("keydown", (e) => {
      if(e.key === "Enter") submitName();
    });
    (getMyName() ? showHome : showGate)();
  });

})();
