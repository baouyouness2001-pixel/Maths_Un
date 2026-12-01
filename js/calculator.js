/* ==========================================================================
   calculator.js — Page « Calculatrice » : quatre modes utilisant la bibliothèque locale MathKit
   (vendor/mathkit/mathkit.js — بدون CDN، تعمل offline)
     1) علمية   : ^ ! الجذور المثلثية log/ln القوسان + دقة كسرية عند الإمكان + deg/rad
     2) عقدية   : i أو j، الصورة الجبرية والأُسية، النموذج، الأرج، المرافق، الجذور n-ية
     3) متعددات حدود : تقييم، جمع/طرح/ضرب، قسمة إقليدية بالخطوات، PGCD بالخطوات،
                  الجذور مع التعّدد (دقيقة عند الإمكان + تقريبية مُعلنة)
     4) كسور    : كسور دقيقة (BigInt) — 0.1+0.2 = 3/10
   Les erreurs sont affichées en français à partir de MathKit.ERR.
   ========================================================================== */

"use strict";

(function(){

  document.addEventListener("DOMContentLoaded", () => {

    if (typeof MathKit === "undefined"){
      const el = $("#calc-error");
      if (el){ el.textContent = "Impossible de charger la bibliothèque de calcul locale (vendor/mathkit/mathkit.js)"; el.hidden = false; }
      return;
    }
    const MK = window.MathKit;

    const ybTitle = $("#t-title");
    if (ybTitle) ybTitle.textContent = "Calculatrice";
    ybSetHeaderTitle("Outils — Calculatrice", "Calculatrice : scientifique · complexe · polynômes · fractions");
    document.title = "Calculatrice — " + CONFIG.siteName;

    /* ---------- عناصر مشتركة ---------- */
    const errBox  = $("#calc-error");
    const histBox = $("#calc-history");
    const histLst = $("#calc-history-list");
    const HIST_KEY = "yb-calc-history";
    let curMode = "sci";
    const angle = { sci: "rad", cx: "rad" };

    function showErr(msg){
      const errorTranslations = {
        "التعبير فارغ — اكتب عملياً أولاً":"L’expression est vide — saisissez un calcul.",
        "رمز غير معروف في التعبير":"Symbole inconnu dans l’expression.",
        "أغلق القوس":"Parenthèse fermante manquante.",
        "التعبير غير مكتمل":"L’expression est incomplète.",
        "تعبير غير صحيح — تحقق من الأرقام والعمليات":"Expression invalide — vérifiez les nombres et les opérations.",
        "القسمة على صفر غير معرّفة":"La division par zéro n’est pas définie.",
        "العاملي معرّف للأعداد الصحيحة غير السالبة فقط":"La factorielle est définie uniquement pour les entiers positifs ou nuls.",
        "العاملي كبير جداً (الحد 170)":"Factorielle trop grande (limite : 170).",
        "في الوضع الدقيق يجب أن يكون الأس عدداً صحيحاً":"En mode exact, l’exposant doit être un entier.",
        "أس كثيرة الحدود يجب أن يكون عدداً صحيحاً غير سالب":"L’exposant du polynôme doit être un entier positif ou nul.",
        "لا يمكن القسمة على كثيرة الحدود المعدومة":"Division par le polynôme nul impossible.",
        "ناتج القسمة ليس كثيرة حدود — القسمة غير تامة":"Le quotient n’est pas un polynôme — la division n’est pas exacte.",
        "الأُس العقدي مدعوم للأعداد الصحيحة فقط":"L’exposant complexe doit être un entier.",
        "عدد غير صحيح":"Nombre invalide.",
        "دالة غير معروفة":"Fonction inconnue.",
        "استعمل الحرف x فقط كمتغير":"Utilisez uniquement x comme variable.",
        "لا يمكن حساب النتيجة بهذه المدخلات":"Impossible de calculer le résultat avec ces données."
      };
      errBox.textContent = errorTranslations[msg] || msg || "Erreur inattendue";
      errBox.hidden = false;
    }
    function clearErr(){ errBox.hidden = true; }

    /* KaTeX آمن */
    function tex(el, html){
      el.innerHTML = html;
      ybRenderMath(el);
    }

    /* ---------- السجل ---------- */
    function loadHist(){ return lsGet(HIST_KEY, []); }
    function pushHist(mode, expr, resLatex, plain){
      const h = loadHist();
      h.unshift({ m: mode, e: expr, r: resLatex, p: plain || "", t: Date.now() });
      while (h.length > 6) h.pop();
      lsSet(HIST_KEY, h);
      paintHist();
    }
    function paintHist(){
      const h = loadHist();
      if (!h.length){ histBox.hidden = true; return; }
      histBox.hidden = false;
      histLst.innerHTML = h.map((it, i) => `
        <li>
          <span class="h-expr">${escapeHTML(it.e)}</span>
          <span class="h-res">${escapeHTML(it.r)}</span>
          <button class="h-reuse" data-h="${i}" title="Réutiliser">Utiliser</button>
        </li>`).join("");
      $all("#calc-history-list .h-reuse").forEach(btn => {
        btn.addEventListener("click", () => {
          const it = loadHist()[parseInt(btn.dataset.h, 10)];
          if (!it) return;
          const map = { sci: "#sci-input", cx: "#cx-input", poly: "#poly-a", frac: "#frac-input" };
          const inp = $(map[it.m] || "#sci-input");
          if (inp){ inp.value = it.e; inp.focus(); }
        });
      });
      /* History is escaped plain text: localStorage is user-editable and must not inject HTML. */
    }
    function escapeHTML(s){
      return String(s).replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
    }

    /* ---------- تبديل الأنماط ---------- */
    $all(".calc-mode").forEach(btn => {
      btn.addEventListener("click", () => {
        curMode = btn.dataset.mode;
        $all(".calc-mode").forEach(b => {
          b.classList.toggle("active", b === btn);
          b.setAttribute("aria-selected", b === btn ? "true" : "false");
        });
        $all(".calc-panel").forEach(p => { p.hidden = (p.id !== "panel-" + curMode); });
        clearErr();
      });
    });

    /* ---------- مفاتيح الزاوية ---------- */
    function wireAngle(containerId, mode, labelId){
      const box = $(containerId);
      if (!box) return;
      $all(".calc-toggle-btn", box).forEach(b => {
        b.addEventListener("click", () => {
          angle[mode] = b.dataset.angle;
          $all(".calc-toggle-btn", box).forEach(x => x.classList.toggle("active", x === b));
          const lab = $(labelId);
          if (lab) lab.textContent = angle[mode];
        });
      });
      const first = box.querySelector(`[data-angle="${angle[mode]}"]`);
      if (first) first.classList.add("active");
    }
    wireAngle("#sci-angle", "sci", "#calc-angle-label");
    wireAngle("#cx-angle", "cx", "#calc-angle-label");

    /* ---------- لوحات المفاتيح ---------- */
    const SCI_KEYS = [
      ["7",""],["8",""],["9",""],["(", ""],["","op:÷"],
      ["4",""],["5",""],["6",""],["","op:π"],["","op:×"],
      ["1",""],["2",""],["3",""],["","op:^"],["","op:+"],
      ["0",""],[".",""],["","fn:sin("],["","fn:cos("],["","op:−"],
      ["","fn:tan("],["","fn:sqrt("],["","fn:ln("],["","fn:log("],["","op:!"],
      ["","fn:cbrt("],["","fn:asin("],["","fn:acos("],["","fn:atan("],["","op:)"],
      ["Ans","ans:Ans"],["C","clear:C"],["=","eq:="],
    ];
    const FRAC_KEYS = [
      ["7",""],["8",""],["9",""],["","op:÷"],["C","clear:C"],
      ["4",""],["5",""],["6",""],["","op:×"],["","op:("],
      ["1",""],["2",""],["3",""],["","op:−"],["","op:)"],
      ["0",""],[".",""],["","op:^"],["","op:+"],["=","eq:="],
    ];
    const CX_KEYS = [
      ["7",""],["8",""],["9",""],["","op:i"],["","op:("],
      ["4",""],["5",""],["6",""],["","op:π"],["","op:)"],
      ["1",""],["2",""],["3",""],["","op:^"],["","op:×"],
      ["0",""],[".",""],["","op:j"],["","op:−"],["","op:+"],
      ["C","clear:C"],["=","eq:="],
    ];

    function buildPad(containerId, keys, inputId, mode){
      const pad = $(containerId);
      if (!pad) return;
      pad.innerHTML = keys.map(k => {
        const [txt, meta] = k;
        const [kind, val] = meta ? meta.split(":") : ["", ""];
        const cls = "calc-key" + (kind === "op" ? " op" : kind === "fn" ? " fn" : kind === "ans" ? " ans" : kind === "clear" ? " clear" : kind === "eq" ? " eq" : "");
        const label = kind === "op" || kind === "fn" ? val.replace("(", "") : txt;
        return `<button type="button" class="${cls}" data-k="${kind}" data-v="${val}">${label}</button>`;
      }).join("");

      const input = $(inputId);
      $all("button.calc-key", pad).forEach(btn => {
        btn.addEventListener("click", () => {
          const kind = btn.dataset.k, v = btn.dataset.v;
          if (!input) return;
          if (kind === "clear"){ input.value = ""; clearErr(); input.focus(); return; }
          if (kind === "eq"){ run(mode); return; }
          if (kind === "ans"){
            const last = loadHist().find(it => it.m === mode && it.p);
            if (last){ input.value += last.p; input.focus(); }
            else showToast("Aucun résultat précédent");
            return;
          }
          const ins = kind === "fn" ? v : v;
          const s = input.selectionStart ?? input.value.length;
          const e = input.selectionEnd ?? input.value.length;
          input.value = input.value.slice(0, s) + ins + input.value.slice(e);
          const np = s + ins.length;
          input.setSelectionRange(np, np);
          input.focus();
          clearErr();
        });
      });
    }
    buildPad("#sci-pad", SCI_KEYS, "#sci-input", "sci");
    buildPad("#frac-pad", FRAC_KEYS, "#frac-input", "frac");
    buildPad("#cx-pad", CX_KEYS, "#cx-input", "cx");

    /* Enter يشغّل الحساب */
    [["#sci-input","sci"],["#cx-input","cx"],["#frac-input","frac"]].forEach(([id, mode]) => {
      const inp = $(id);
      if (inp) inp.addEventListener("keydown", e => { if (e.key === "Enter"){ e.preventDefault(); run(mode); } });
    });
    $("#sci-eq").addEventListener("click", () => run("sci"));
    $("#cx-eq").addEventListener("click", () => run("cx"));
    $("#frac-eq").addEventListener("click", () => run("frac"));

    /* ---------- 1) الوضع العلمي ---------- */
    function runSci(){
      const src = $("#sci-input").value;
      const r = MK.Sci.eval(src, { angle: angle.sci });
      let html = "";
      if (r.exact && !MK.Frac.isInt(r.exact)){
        html += `<span class="calc-r-line"><span class="lbl">Exact</span>\\(${r.latexExact}\\)</span>`;
      }
      html += `<span class="calc-r-line"><span class="lbl">Valeur</span>\\(${MK.fmt(r.value, 10)}\\)</span>`;
      if (r.exact && MK.Frac.isInt(r.exact)){
        html = `<span class="calc-r-line"><span class="lbl">Résultat</span>\\(${r.latexExact}\\)</span>`;
      }
      const box = $("#sci-result");
      box.hidden = false;
      tex(box, html);
      pushHist("sci", src, `\\(${MK.fmt(r.value, 8)}\\)`, String(r.value));
    }

    /* ---------- 2) الوضع العقدي ---------- */
    function runCx(){
      const src = $("#cx-input").value;
      const z = MK.Cx.eval(src);
      const alg = MK.Cx.toLatex(z, 6);
      const exp = MK.Cx.toExpLatex(z, angle.cx, 6);
      const mod = MK.fmt(MK.Cx.abs(z), 8);
      const argV = MK.Cx.arg(z);
      const argS = (angle.cx === "deg") ? MK.fmt(argV * 180 / Math.PI, 6) + "^\\circ" : MK.fmt(argV, 8);
      const con = MK.Cx.toLatex(MK.Cx.conj(z), 6);
      const html = `
        <span class="calc-r-line"><span class="lbl">Forme algébrique</span>\\(z = ${alg}\\)</span>
        <span class="calc-r-line"><span class="lbl">Forme exponentielle</span>\\(z = ${exp}\\)</span>
        <span class="calc-r-line"><span class="lbl">Module</span>\\(|z| = ${mod}\\)</span>
        <span class="calc-r-line"><span class="lbl">Argument</span>\\(\\arg(z) = ${argS}\\)</span>
        <span class="calc-r-line"><span class="lbl">Conjugué</span>\\(\\bar{z} = ${con}\\)</span>`;
      const box = $("#cx-result");
      box.hidden = false;
      tex(box, html);
      box.dataset.plain = alg;
      pushHist("cx", src, `\\(${alg}\\)`, alg);
    }

    /* الجذور n-ية */
    $("#cx-roots-btn").addEventListener("click", () => {
      try{
        clearErr();
        const src = $("#cx-input").value;
        if (!src.trim()){ showErr(MK.ERR.EMPTY); return; }
        const n = parseInt($("#cx-n").value, 10);
        const z = MK.Cx.eval(src);
        const rs = MK.Cx.nthRoots(z, n);
        const r = MK.Cx.abs(z), th = MK.Cx.arg(z);
        const items = rs.map((zz, k) => {
          const alg = MK.Cx.toLatex(zz, 6);
          return `\\(\\zeta_{${k + 1}} = ${alg}\\)`;
        }).join(",&nbsp; ");
        const note = (r > 0)
          ? `<span class="calc-note">Formule : \\(\\zeta_k = \\sqrt[${n}]{${MK.fmt(r, 8)}}\\,e^{i\\left(${MK.fmt(th, 6)}/ ${n} + 2k\\pi/${n}\\right)}\\) — Annexe §4.1</span>`
          : `<span class="calc-note">Zéro possède une seule racine : lui-même.</span>`;
        const box = $("#cx-roots-result");
        box.hidden = false;
        tex(box, `<span class="calc-r-line">${items}</span>` + note);
      }catch(e){ showErr(e.message); }
    });

    /* ---------- 3) متعددات الحدود ---------- */
    function polyLatex(P){ return MK.Poly.toLatex(P); }

    $all("[data-poly-op]").forEach(btn => {
      btn.addEventListener("click", () => {
        try{
          clearErr();
          const op = btn.dataset.polyOp;
          const resBox = $("#poly-result");
          const stepsBox = $("#poly-steps");

          if (op === "eval"){
            $("#poly-eval-row").hidden = false;
            $("#poly-eval-x").focus();
            resBox.hidden = true; stepsBox.hidden = true;
            return;
          }

          const A = MK.Poly.parse($("#poly-a").value);
          let html = "";

          if (op === "add" || op === "sub" || op === "mul"){
            const B = MK.Poly.parse($("#poly-b").value);
            const R = (op === "add") ? MK.Poly.add(A, B) : (op === "sub") ? MK.Poly.sub(A, B) : MK.Poly.mul(A, B);
            const sym = op === "add" ? "+" : op === "sub" ? "-" : "\\times";
            html = `<span class="calc-r-line"><span class="lbl">Résultat</span>\\(${polyLatex(A)} ${sym} \\left(${polyLatex(B)}\\right) = ${polyLatex(R)}\\)</span>`;
            stepsBox.hidden = true;
          }
          else if (op === "div"){
            const B = MK.Poly.parse($("#poly-b").value);
            const dm = MK.Poly.divmod(A, B);
            html =
              `<span class="calc-r-line"><span class="lbl">Quotient Q</span>\\(Q = ${polyLatex(dm.q)}\\)</span>` +
              `<span class="calc-r-line"><span class="lbl">Reste R</span>\\(R = ${polyLatex(dm.r)}\\)</span>` +
              `<span class="calc-r-line"><span class="lbl">Vérification</span>\\(A = B \\cdot Q + R\\)</span>`;
            stepsBox.hidden = false;
            stepsBox.innerHTML = `<h4>Étapes de la division euclidienne</h4>` +
              dm.steps.map(s => `<div class="calc-step"><span class="calc-step-head">${s.head}</span>\\(${s.latex}\\)</div>`).join("");
            ybRenderMath(stepsBox);
          }
          else if (op === "gcd"){
            const B = MK.Poly.parse($("#poly-b").value);
            const G = MK.Poly.gcd(A, B);
            html = `<span class="calc-r-line"><span class="lbl">Plus grand commun diviseur</span>\\(A \\wedge B = ${polyLatex(G.g)}\\)</span>` +
                   `<span class="calc-note">Il est unitaire ; ses diviseurs communs divisent également ce PGCD.</span>`;
            stepsBox.hidden = false;
            stepsBox.innerHTML = `<h4>Étapes de l’algorithme d’Euclide</h4>` +
              G.steps.map(s => `<div class="calc-step"><span class="calc-step-head">${s.head}</span>\\(${s.latex}\\)</div>`).join("");
            ybRenderMath(stepsBox);
          }
          else if (op === "roots"){
            const R = MK.Poly.roots(A);
            html = `<span class="calc-r-line"><span class="lbl">Racines exactes</span>${R.exact.length ? R.exact.map(x => `\\(${x.root}\\)` + (x.mult > 1 ? `<span class="lbl">(multiplicité : ${x.mult})</span>` : "")).join("،&nbsp; ") : "—"}</span>`;
            if (R.approx.length){
              html += `<span class="calc-r-line"><span class="lbl">Racines approchées</span>${R.approx.map(x => {
                const zl = MK.Cx.toLatex({ re: x.re, im: x.im }, 6);
                return `\\(${zl}\\)` + (x.mult > 1 ? `<span class="lbl">(multiplicité : ${x.mult})</span>` : "");
              }).join("،&nbsp; ")}</span>`;
            }
            R.notes.forEach(nt => { html += `<span class="calc-note">\\(${nt}\\)</span>`; });
            if (!R.approx.length && !R.notes.length && R.exact.length){
              html += `<span class="calc-note">Toutes les racines sont exactes — vérifiez en reconstituant les facteurs.</span>`;
            }
            stepsBox.hidden = true;
          }
          resBox.hidden = false;
          tex(resBox, html);
          const expr = `${$("#poly-a").value} [${op}] ${$("#poly-b").value}`;
          const plain = resBox.textContent || "Résultat du polynôme";
          pushHist("poly", $("#poly-a").value, plain, plain);
        }catch(e){ showErr(e.message); }
      });
    });

    /* تقييم عند نقطة — يدخل الرقم عادياً أو كسراً مثل 2/3 (التحويل هنا في الواجهة
       لأن MathKit.Frac.from يقبل الأعداد والكسور العشرية فقط) */
    function parsePoint(src){
      const s = String(src || "").trim();
      const fm = /^([+-]?[\d.]+)\s*\/\s*([+-]?[\d.]+)$/.exec(s);
      if (fm) return MK.Frac.div(MK.Frac.from(fm[1]), MK.Frac.from(fm[2]));
      return MK.Frac.from(s);
    }
    $("#poly-eval-btn").addEventListener("click", () => {
      try{
        clearErr();
        const A = MK.Poly.parse($("#poly-a").value);
        const x = parsePoint($("#poly-eval-x").value);
        const v = MK.Poly.eval(A, x);
        const box = $("#poly-result");
        box.hidden = false;
        tex(box, `<span class="calc-r-line"><span class="lbl">Valeur</span>\\(${polyLatex(A)}\\ \\text{عند}\\ x = ${MK.Frac.toLatex(x)} \\Rightarrow ${MK.Frac.toLatex(v)}\\)</span>`);
        const plain = `${polyLatex(A)} pour x=${MK.Frac.toLatex(x)} = ${MK.Frac.toLatex(v)}`;
        pushHist("poly", $("#poly-a").value, plain, plain);
      }catch(e){ showErr(e.message); }
    });

    /* ---------- 4) الكسور ---------- */
    function FracPlain(f){ return (f.d === 1n) ? String(f.n) : (f.n + "/" + f.d); }
    function runFrac(){
      const src = $("#frac-input").value;
      const r = MK.fracEval(src);
      const dec = MK.fmt(r.decimal, 10);
      const box = $("#frac-result");
      box.hidden = false;
      tex(box,
        `<span class="calc-r-line"><span class="lbl">Exact</span>\\(${r.latex}\\)</span>` +
        `<span class="calc-r-line"><span class="lbl">Valeur décimale</span>\\(${dec}\\)</span>`);
      pushHist("frac", src, `\\(${r.latex}\\)`, FracPlain(r.frac));
    }

    /* ---------- المُشغّل العام ---------- */
    function run(mode){
      try{
        clearErr();
        if (mode === "sci") runSci();
        else if (mode === "cx") runCx();
        else if (mode === "frac") runFrac();
      }catch(e){ showErr(e.message); }
    }

    paintHist();
  });

})();
