/* ==========================================================================
   flashcards.js — محرك بطاقات المراجعة (الخطوة 4)
   يقرأ ?chap=chapX ثم يحمّل ملف البطاقات من js/content/chapX-flashcards.js
   ويجعل window.FC_CONTENT متاحاً بهذا الشكل:
     { chap, cards: [ { sec, tag, q (السؤال), a (الإجابة) }, ... ] }
   الميزات:
     - بطاقة تنقلب بالنقر (وجه السؤال / وجه الإجابة)
     - خلط البطاقات، تنقل سابق/تالي، تقدّم بالشريط
     - «Je sais ✓» و «À revoir» يُحفظان في localStorage (yb-fc:chapX)
     - في نهاية المجموعة: ملخص ما عرفته وما يحتاج مراجعة
     - اتجاه كل سطر يُحدَّد تلقائياً (فرنسي LTR / عربي RTL)
   ملاحظة (واجهة فرنسية): كل نصوص الواجهة بالفرنسية حسب الطلب،
   بينما محتوى البطاقات (والأسطر العربية فيها) يبقى كما هو في ملفات المحتوى.
   ========================================================================== */

"use strict";

(function(){

  /* ---------- 1) قراءة الشابتر من الرابط ---------- */
  const params = new URLSearchParams(location.search);
  const chapId = params.get("chap") || "chap1";
  const chapter = getChapter(chapId);

  const ICON_TURN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 2v6h-6"/><path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M3 22v-6h6"/><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/></svg>';

  const scoreKey = "yb-fc:" + chapId;   /* { known:[i], unknown:[i] } حسب ترتيب الملف */

  let cards = [];
  let cur = 0;

  /* ---------- 1-ب) اكتشاف الاتجاه تلقائياً ----------
     ننظر إلى أول حرف له معنى في النص ونحدد الاتجاه، سطراً بسطر في الوجه الخلفي،
     حتى لا تُقلَب الجمل الفرنسية داخل فقرة RTL ولا العكس. */
  function autoDir(s){
    const str = String(s || "");
    for(const ch of str){
      if(/[\u0600-\u06FF]/.test(ch)) return "rtl";
      if(/[a-zA-Z]/.test(ch)) return "ltr";
    }
    return "rtl";
  }

  /* الوجه الخلفي: نعرض كل سطر باتجاهه الصحيح (تعريف فرنسي + شرح عربي...) */
  function backHTML(a){
    return String(a || "").split("\n")
      .filter(line => line.trim() !== "")
      .map(line => `<div class="fc-line" dir="${autoDir(line)}">${line}</div>`)
      .join("");
  }

  /* ---------- 2) بناء بطاقة واحدة (وجهان) ---------- */
  function cardHTML(card, idx){
    return `
      <div class="fc-card" id="fc-card" tabindex="0" role="button" aria-label="Carte ${idx + 1} : cliquez pour la retourner">
        <div class="fc-face fc-front">
          <span class="fc-tag" dir="${autoDir(card.tag)}">${card.tag || ""}</span>
          <div class="fc-q" dir="${autoDir(card.q)}">${card.q}</div>
          <div class="fc-hint">${ICON_TURN} Cliquez sur la carte pour la retourner et voir la réponse</div>
        </div>
        <div class="fc-face fc-back">
          <span class="fc-tag" style="color:var(--ex); background:var(--ex-bg); border-color:color-mix(in srgb, var(--ex) 30%, transparent);">Réponse</span>
          <div class="fc-a">${backHTML(card.a)}</div>
        </div>
        <span class="fc-corner">${idx + 1} / ${cards.length}</span>
      </div>`;
  }

  /* ---------- 3) حالة «Je sais / À revoir» ---------- */
  function loadMarks(){
    return lsGet(scoreKey, { known:[], unknown:[] });
  }
  function saveMarks(m){ lsSet(scoreKey, m); }

  function markIndex(){ return cards[cur]._fileIndex; }

  function applyMark(kind){
    const m = loadMarks();
    const i = markIndex();
    m.known   = (m.known   || []).filter(x => x !== i);
    m.unknown = (m.unknown || []).filter(x => x !== i);
    if(kind === "known")   m.known.push(i);
    if(kind === "unknown") m.unknown.push(i);
    saveMarks(m);
    paintMark();
    paintScore();
    showToast(kind === "known" ? "Bien joué ! Marquée dans « Je sais »" : "Marquée dans « À revoir »");
  }

  function paintMark(){
    const m = loadMarks();
    const i = markIndex();
    const card = $("#fc-card");
    if(!card) return;
    card.classList.remove("known", "unknown");
    if((m.known   || []).includes(i)) card.classList.add("known");
    if((m.unknown || []).includes(i)) card.classList.add("unknown");
  }

  /* ---------- 4) شريط النتائج أسفل البطاقة ---------- */
  function paintScore(){
    const m = loadMarks();
    const knownN   = (m.known   || []).length;
    const unknownN = (m.unknown || []).length;
    $("#fc-score-row").innerHTML = `
      <span class="fc-pill good">Je sais : ${knownN}</span>
      <span class="fc-pill bad">À revoir : ${unknownN}</span>
      <span class="fc-pill">Total : ${cards.length}</span>`;
  }

  /* ---------- 5) عرض البطاقة الحالية ---------- */
  function render(){
    const stage = $("#fc-stage");
    stage.innerHTML = cardHTML(cards[cur], cur);

    /* قلب البطاقة بالنقر أو بلوحة المسافة */
    const card = $("#fc-card");
    card.addEventListener("click", () => card.classList.toggle("flipped"));
    card.addEventListener("keydown", (e) => {
      if(e.key === " " || e.key === "Enter"){ e.preventDefault(); card.classList.toggle("flipped"); }
    });

    /* شريط التقدم والعدادات */
    $("#t-fill").style.width = ((cur + 1) / cards.length * 100) + "%";
    $("#fc-prev").disabled = (cur === 0);
    $("#fc-next").disabled = (cur === cards.length - 1);

    /* أزرار التقييم تظهر فقط بعد قلب البطاقة (نشطة دائماً لكن نُبقيها أسفل) */
    paintMark();
    paintScore();

    /* نهاية المجموعة: ملخص */
    if(cur === cards.length - 1){
      const m = loadMarks();
      const k = (m.known || []).length, u = (m.unknown || []).length;
      showToast(`Série terminée — Je sais : ${k}, À revoir : ${u}. Cliquez sur « Recommencer » pour une nouvelle série`);
    }

    /* تحويل الصيغ الرياضية */
    ybRenderMath(stage);
  }

  function goTo(i){
    cur = Math.max(0, Math.min(cards.length - 1, i));
    render();
  }

  /* ---------- 6) التشغيل ---------- */
  document.addEventListener("DOMContentLoaded", () => {

    if(!chapter){
      $("#fc-stage").innerHTML = `
        <div class="card ph-card">
          <span class="ph-badge">Lien invalide</span>
          <h2 class="hand">Aucun chapitre ne porte ce nom</h2>
          <a class="btn btn-primary" href="index.html">Retour à l'accueil</a>
        </div>`;
      return;
    }

    document.title = "Flashcards — " + chapter.titleFr + " — " + CONFIG.siteName;
    ybSetHeaderTitle("Flashcards — Chapitre " + chapter.num, "");
    $("#t-title").textContent = "Flashcards — Chapitre " + chapter.num;
    $("#t-title-ar").textContent = "Cartes de révision du chapitre " + chapter.num;

    /* الشابتر المقفول: لا بطاقات */
    if((typeof LockSys !== "undefined") && LockSys.isLocked(chapId)){
      $("#fc-stage").innerHTML = `
        <div class="card ph-card">
          <span class="ph-badge">Verrouillé par code</span>
          <h2 class="hand">Le chapitre ${chapter.num} est verrouillé</h2>
          <p>Déverrouillez d'abord le chapitre depuis l'accueil en saisissant le code.</p>
          <a class="btn btn-primary" href="index.html">Retour à l'accueil</a>
        </div>`;
      $("#fc-actions").style.display = "none";
      $("#fc-mark").style.display = "none";
      $("#shuffle-btn").style.display = "none";
      $("#restart-btn").style.display = "none";
      return;
    }

    /* تحميل ملف البطاقات */
    const src = (typeof SECTION_FILES !== "undefined") && SECTION_FILES[chapId + "/flashcards"];
    if(!src){
      $("#fc-stage").innerHTML = `
        <div class="card ph-card">
          <span class="ph-badge">Bientôt</span>
          <h2 class="hand">Les cartes de ce chapitre ne sont pas encore disponibles</h2>
          <p>Les cartes de révision sont ajoutées au fur et à mesure de l'achèvement du contenu de chaque chapitre, dans l'ordre des sections.</p>
          <a class="btn btn-primary" href="index.html">Retour à l'accueil</a>
        </div>`;
      $("#fc-actions").style.display = "none";
      $("#fc-mark").style.display = "none";
      $("#shuffle-btn").style.display = "none";
      $("#restart-btn").style.display = "none";
      return;
    }

    const s = document.createElement("script");
    s.src = src;
    s.onload = () => {
      const data = window.FC_CONTENT;
      if(!data || !data.cards || !data.cards.length){
        $("#fc-stage").innerHTML = `<div class="card ph-card"><span class="ph-badge">Vide</span><h2>Le fichier de cartes est vide</h2></div>`;
        return;
      }
      /* نحفظ الترتيب الأصلي في _fileIndex حتى تعمل الحفظيات بعد الخلط */
      cards = data.cards.map((c, i) => Object.assign({ _fileIndex: i }, c));
      $("#fc-mark").hidden = false;
      render();
    };
    s.onerror = () => {
      $("#fc-stage").innerHTML = `<div class="card ph-card"><span class="ph-badge">Erreur</span><h2>Impossible de charger le fichier de cartes</h2></div>`;
    };
    document.head.appendChild(s);

    /* ---------- الأزرار ---------- */
    $("#fc-prev").addEventListener("click", () => goTo(cur - 1));
    $("#fc-next").addEventListener("click", () => goTo(cur + 1));
    $("#fc-flip").addEventListener("click", () => {
      const card = $("#fc-card");
      if(card) card.classList.toggle("flipped");
    });
    $("#fc-known").addEventListener("click", () => applyMark("known"));
    $("#fc-unknown").addEventListener("click", () => applyMark("unknown"));

    $("#shuffle-btn").addEventListener("click", () => {
      for(let i = cards.length - 1; i > 0; i--){
        const j = Math.floor(Math.random() * (i + 1));
        [cards[i], cards[j]] = [cards[j], cards[i]];
      }
      cur = 0;
      render();
      showToast("Cartes mélangées — bonne chance !");
    });

    $("#restart-btn").addEventListener("click", () => {
      /* إعادة من الأول مع مسح العلامات? نحافظ على العلامات ونبدأ الجولة من الأول */
      cur = 0;
      render();
      showToast("Nouvelle série à partir de la première carte");
    });

    /* أسهم الحاسوب */
    document.addEventListener("keydown", (e) => {
      const tag = (e.target.tagName || "").toLowerCase();
      if(tag === "input" || tag === "textarea") return;
      if(e.key === "ArrowLeft") goTo(cur + 1);
      else if(e.key === "ArrowRight") goTo(cur - 1);
    });
  });

})();
