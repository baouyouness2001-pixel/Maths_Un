/* ==========================================================================
   data.js — بيانات الشوابتر والفقرات (القائمة الرئيسية للموقع)
   العناوين مقروءة من ملفات PDF نفسها (Plan في أول صفحة من كل شابتر).
   عندما نضيف محتوى فقرة جديدة في الخطوات القادمة، لا نغيّر هذا الملف إلا
   نادراً — إضافة المحتوى تتم في مجلد js/content فقط.

   pdfReady : هل ملف ملخص الشابتر PDF موجود فعلاً في assets/pdf؟
              true  → يظهر زر «تحميل ملخص الشابتر PDF»
              false → يظهر «ملخص PDF — قريباً» بدل الزر
              عندما تضع ملف PDF جديد: ضعه باسمه الصحيح ثم غيّر false إلى true هنا.
   ========================================================================== */

const CHAPTERS = [

  {
    id: "chap1",
    num: 1,
    titleFr: "Logique — Ensembles — Applications",
    titleAr: "المنطق، المجموعات والتطبيقات",
    pdf: "assets/pdf/Resume_Chap1_Youness_Baou.pdf",
    pdfReady: false,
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
    pdf: "assets/pdf/Resume_Chap2_Youness_Baou.pdf",
    pdfReady: true,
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
    pdf: "assets/pdf/Resume_Chap3_Youness_Baou.pdf",
    pdfReady: false,
    sections: [
      { id: "structure",     fr: "Structure d'espace vectoriel",      ar: "بنية الفضاء الاتجاهي" },
      { id: "sous-espaces",  fr: "Sous-espaces vectoriels",           ar: "الفضاءات الاتجاهية الجزئية" },
      { id: "familles",      fr: "Familles libres et génératrices",   ar: "العائلات الحرة والمولِّدة" },
      { id: "bases",         fr: "Bases et dimension",                ar: "الأسس والبعد" },
      { id: "sommes",        fr: "Sommes directes et supplémentaires",ar: "المجاميع المباشرة والمتكاملة" },
    ],
  },

  {
    id: "chap4",
    num: 4,
    titleFr: "Matrices et systèmes linéaires",
    titleAr: "المصفوفات والأنظمة الخطية",
    pdf: "assets/pdf/Resume_Chap4_Youness_Baou.pdf",
    pdfReady: false,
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
