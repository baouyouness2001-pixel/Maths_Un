/* ==========================================================================
   data.js — بيانات الشوابتر والفقرات والأدوات (القلب المعلوماتي للموقع)
   العناوين مقروءة من ملفات PDF نفسها (Plan في أول صفحة من كل شابتر).
   عندما نضيف محتوى فقرة جديدة في الخطوات القادمة، لا نغيّر هذا الملف إلا
   نادراً — إضافة المحتوى تتم في مجلد js/content فقط.

   -----------------------------------------------------------------------
   حقول كل شابتر:
     id, num, titleFr, titleAr : كما كانت.
     teacher : أسماء المدرّسين كما وردت في ملفات هذا الشابتر تحديداً —
               تظهر كسطر صغير في بطاقة الشابتر فقط ولا تُحشر في أي نص مشترك.
               اتركها "" إن لم تكن معروفة.
     sections : فقرات الدرس (تظهر في القائمة والبطاقات).
     tools    : الأدوات المتوفرة فعلاً لهذا الشابتر:
                  td         → سلسلة تمارين مصححة (قسم exercices في contents.js)
                  flashcards → بطاقات مراجعة (ملف في js/content + صفحة flashcards.html)
                  qcm        → اختبار QCM        (ملف في js/content + صفحة qcm.html)
                  fiche      → فشيت مراجعة/ملخص (ملف في js/content + صفحة fiche.html)
                true    → يظهر زر الأداة ويعمل
                false   → يظهر «قريباً» بدون رابط
                "hidden" → الزر لا يظهر إطلاقاً (لا نشط ولا «قريباً»)
     ---------------------------------------------------------------------
     ملخص الشابتر (زر «الملخص» في البطاقة) — أول واحد صحيح يفوز:
       pdf    → تحميل ملف PDF مباشر (مثل الشابتر 2) عندما pdfReady: true
       resume → فتح صفحة ملخص داخل الموقع (مثل الشابتر 1: fiche.html)
       لا شيء → يظهر «ملخص — قريباً»

     كيف تضيف ملف PDF حقيقي لشابتر (مثل الشابتر 2)?
       1) ارفع الملف إلى مجلد assets/pdf بالاسم الصحيح
          (مثال: Resume_Chap1_Youness_Baou.pdf — انظر assets/pdf/README.txt)
       2) غيّر pdfReady إلى true في هذا الملف.
       3) انتهى — الزر يتحول تلقائياً إلى «تحميل ملخص الشابتر PDF».
   ========================================================================== */

const CHAPTERS = [

  {
    id: "chap1",
    num: 1,
    titleFr: "Logique — Ensembles — Applications",
    titleAr: "المنطق، المجموعات والتطبيقات",
    teacher: "",   /* أسماء المدرّسين: تُعتمد لاحقاً فقط إن أردتها في بطاقة الشابتر */
    pdf: "assets/pdf/Resume_Chap1_Youness_Baou.pdf",
    pdfReady: false,               /* ⚠️ الملف Resume_Chap1_Youness_Baou.pdf غير مرفوع بعد في assets/pdf
                                      حتى يُرفع الملف: يظهر «الملخص» كصفحة داخلية (فشيت) بدل زر 404.
                                      لتفعيل زر «تحميل ملخص الشابتر PDF»: ارفع الملف ثم غيّر false → true */
    resume: "fiche.html?chap=chap1", /* ملخص داخل الموقع (فشيت مراجعة قابلة للطباعة PDF) */
    tools: { td: true, flashcards: true, qcm: true, fiche: true },
    sections: [
      { id: "raisonnement",  fr: "Raisonnement",                      ar: "الاستدلال المنطقي" },
      { id: "ensembles",     fr: "Opérations sur les ensembles",      ar: "العمليات على المجموعات" },
      { id: "demonstrations",fr: "Grands types de démonstrations",    ar: "الأنواع الكبرى للبراهين" },
      { id: "applications",  fr: "Applications",                      ar: "التطبيقات" },
      { id: "relations",     fr: "Relations binaires",                ar: "العلاقات الثنائية" },
      { id: "exercices",     fr: "Exercices corrigés (40)",           ar: "تمارين مصححة" },
    ],
  },

  {
    id: "chap2",
    num: 2,
    titleFr: "Polynômes et fractions rationnelles",
    titleAr: "المتعددات الحدودية والكسور النسبية",
    teacher: "",   /* أسماء المدرّسين: تُعتمد لاحقاً فقط إن أردتها في بطاقة الشابتر */
    pdf: "assets/pdf/Resume_Chap2_Youness_Baou.pdf",
    pdfReady: true,
    resume: "",
    /* الشابتر 2: لا تمارين TD ولا فشيت — تُخفى الأداتان كلياً */
    tools: { td: "hidden", flashcards: true, qcm: true, fiche: "hidden" },
    sections: [
      { id: "polynomes",    fr: "Polynômes à une indéterminée",       ar: "المتعددات الحدودية" },
      { id: "factorisation",fr: "Factorisation irréductible sur R/C", ar: "التحليل إلى عوامل لا تقبل التحليل" },
      { id: "fractions",    fr: "Fractions rationnelles",             ar: "الكسور النسبية" },
      { id: "annexe",       fr: "Annexe — Racines n-ièmes",           ar: "ملحق: الجذور ن-ية والعدد j" },
    ],
  },

  {
    id: "chap3",
    num: 3,
    titleFr: "Espaces vectoriels",
    titleAr: "الفضاءات الاتجاهية",
    teacher: "",
    pdf: "assets/pdf/Resume_Chap3_Youness_Baou.pdf",
    pdfReady: false,
    resume: "",
    tools: { td: false, flashcards: false, qcm: false, fiche: false },
    sections: [
      { id: "structure",     fr: "Structure d'espace vectoriel",      ar: "بنية الفضاء الاتجاهي" },
      { id: "sous-espaces",  fr: "Sous-espaces vectoriels",           ar: "الفضاءات الاتجاهية الجزئية" },
      { id: "familles",      fr: "Familles libres et génératrices",   ar: "العائلات الحرة والمولّدة" },
      { id: "bases",         fr: "Bases et dimension",                ar: "الأسس والبعد" },
      { id: "sommes",        fr: "Sommes directes et supplémentaires",ar: "المجاميع المباشرة والمتكاملة" },
    ],
  },

  {
    id: "chap4",
    num: 4,
    titleFr: "Matrices et systèmes linéaires",
    titleAr: "المصفوفات والأنظمة الخطية",
    teacher: "",
    pdf: "assets/pdf/Resume_Chap4_Youness_Baou.pdf",
    pdfReady: false,
    resume: "",
    tools: { td: false, flashcards: false, qcm: false, fiche: false },
    sections: [
      { id: "systemes", fr: "Systèmes linéaires",                    ar: "الأنظمة الخطية" },
      { id: "matrices", fr: "Matrices",                              ar: "المصفوفات" },
    ],
  },
];

/* أدوات مساعدة سريعة للوصول إلى بيانات الشوابتر */
function getChapter(chapId){
  return CHAPTERS.find(c => c.id === chapId) || null;
}
function getSection(chapId, secId){
  const c = getChapter(chapId);
  if(!c) return null;
  return c.sections.find(s => s.id === secId) || null;
}
/* هل أداة معينة متوفرة لشابتر معين؟ (تُستعمل في home.js و slides.js) */
function toolAvailable(chapId, tool){
  const c = getChapter(chapId);
  return !!(c && c.tools && c.tools[tool]);
}
/* رابط ملخص شابتر (PDF أو صفحة) — نص فارغ إن لم يوجد شيء بعد */
function resumeLink(c){
  if(c.pdfReady) return c.pdf;
  return c.resume || "";
}
