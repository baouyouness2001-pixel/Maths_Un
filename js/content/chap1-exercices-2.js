/* chap1-exercices-2.js — تتمة شرائح التمارين (تُحمَّل بعد الملف 1)
   تُضاف الشرائح إلى window.SECTION_CONTENT المعرف في الملف الأول. */
"use strict";
(function(){
  const S = window.SECTION_CONTENT;
  S.slides.push(
    /* ---------- الشريحة 13 : فاصل الجزء 2 ---------- */
    {
      title: "Partie 2 : Opérations sur les Ensembles",
      titleAr: "الجزء الثاني: العمليات على المجموعات",
      blocks: [
        {
          type: "methode",
          fr: "Exercices 11 à 20 — corrigés pas à pas (Français / الدارجة المغربية). Ils correspondent à la section du cours « Opérations sur les ensembles ».",
          ar: "التمارين 11 إلى 20 حول العمليات على المجموعات: التقاطع، الاتحاد، التوزيع، المكمل، الفرق التماثلي، ومجموعة الأجزاء. حاول كل تمرين قبل قراءة التصحيح.",
        },
      ],
    },

    /* ---------- الشريحة 14 : Exercice 11 ---------- */
    {
      title: "Exercice 11 — Distributivité de l'intersection sur la réunion",
      titleAr: "التمرين 11: توزيع التقاطع على الاتحاد",
      blocks: [
        {
          type: "exercice",
          fr: "Énoncé : Soient \\(A, B, C \\in \\mathcal{P}(E)\\). Montrer que : \\(A \\cap (B \\cup C) = (A \\cap B) \\cup (A \\cap C)\\).",
        },
        {
          type: "solution",
          items: [
            { fr: "\\(x \\in A \\cap (B \\cup C) \\iff x \\in A\\ \\text{et}\\ x \\in (B \\cup C)\\).",
              ar: "العنصر ينتمي للتقاطع يعني ينتمي للمجموعة الأولى و ينتمي للمجموعة الثانية." },
            { fr: "\\(\\iff x \\in A\\ \\text{et}\\ (x \\in B\\ \\text{ou}\\ x \\in C) \\iff (x \\in A\\ \\text{et}\\ x \\in B)\\ \\text{ou}\\ (x \\in A\\ \\text{et}\\ x \\in C)\\).",
              ar: "الانتماء للاتحاد يعني ينتمي لـ \\(B\\) أو ينتمي لـ \\(C\\)، ونوزع العطف على الفصل." },
            { fr: "\\(\\iff x \\in (A \\cap B)\\ \\text{ou}\\ x \\in (A \\cap C) \\iff x \\in (A \\cap B) \\cup (A \\cap C)\\).",
              ar: "نترجم العبارات بتقاطع المجموعتين ثم باتحادهما." },
            { fr: "Conclusion : \\(A \\cap (B \\cup C) = (A \\cap B) \\cup (A \\cap C)\\).",
              ar: "خلاصة: المجموعتان متساويتان تماماً." },
          ],
        },
      ],
    },

    /* ---------- الشريحة 15 : Exercice 12 ---------- */
    {
      title: "Exercice 12 — Équivalence Inclusion et Réunion",
      titleAr: "التمرين 12: تكافؤ التضمين والاتحاد",
      blocks: [
        {
          type: "exercice",
          fr: "Énoncé : Soient \\(A, B \\subset E\\). Montrer que : \\(A \\subset B \\iff A \\cup B = B\\).",
        },
        {
          type: "solution",
          items: [
            { fr: "Sens direct (\\(\\implies\\)) : Supposons \\(A \\subset B\\). On a \\(B \\subset A \\cup B\\). Soit \\(x \\in A \\cup B\\), alors \\(x \\in B\\) car \\(A \\subset B\\). D'où \\(A \\cup B = B\\).",
              ar: "الملاحظ المباشر: نفترض \\(A \\subset B\\) ونبين التضمين المزدوج ونستنتج \\(A \\cup B = B\\)." },
            { fr: "Sens réciproque (\\(\\impliedby\\)) : Supposons \\(A \\cup B = B\\). Soit \\(x \\in A \\implies x \\in A \\cup B = B \\implies x \\in B\\). D'où \\(A \\subset B\\).",
              ar: "الملاحظ العكسي: إذا كان \\(A \\cup B = B\\) فإن كل عنصر من \\(A\\) ينتمي للاتحاد المساوي لـ \\(B\\) إذن \\(A \\subset B\\)." },
            { fr: "Conclusion : \\(A \\subset B \\iff A \\cup B = B\\).",
              ar: "خلاصة: التكافؤ محقق في كلا الاتجاهين." },
          ],
        },
      ],
    },

    /* ---------- الشريحة 16 : Exercice 13 ---------- */
    {
      title: "Exercice 13 — Caractérisation de l'égalité d'ensembles",
      titleAr: "التمرين 13: توصيف مساواة المجموعات",
      blocks: [
        {
          type: "exercice",
          fr: "Énoncé : Soient \\(A, B \\subset E\\). Montrer que : \\(A = B \\iff A \\cap B = A \\cup B\\).",
        },
        {
          type: "solution",
          items: [
            { fr: "Sens direct (\\(\\implies\\)) : Si \\(A = B\\), alors \\(A \\cap B = A\\) et \\(A \\cup B = A \\implies A \\cap B = A \\cup B\\).",
              ar: "الملاحظ المباشر: إذا كانت المجموعتان متساويتين فإن التقاطع والاتحاد يساويان نفس المجموعة \\(A\\)." },
            { fr: "Sens réciproque (\\(\\impliedby\\)) : Comme \\(A \\cap B \\subset A \\subset A \\cup B\\) et \\(A \\cap B = A \\cup B\\), on a \\(A = A \\cap B\\). De même \\(B = A \\cap B \\implies A = B\\).",
              ar: "الملاحظ العكسي: التضمين المباشر المحصور ينقل التساوي لـ \\(A = A \\cap B\\) و \\(B = A \\cap B\\) وبالتالي \\(A = B\\)." },
            { fr: "Conclusion : \\(A = B \\iff A \\cap B = A \\cup B\\).",
              ar: "خلاصة: التكافؤ مثبت بالكامل." },
          ],
        },
      ],
    },

    /* ---------- الشريحة 17 : Exercice 14 ---------- */
    {
      title: "Exercice 14 — Loi de De Morgan pour le complémentaire",
      titleAr: "التمرين 14: قانون دي مورغان للمكمل",
      blocks: [
        {
          type: "exercice",
          fr: "Énoncé : Soient \\(A, B \\subset E\\). Montrer que : \\(C_E(A \\cup B) = C_E A \\cap C_E B\\).",
        },
        {
          type: "solution",
          items: [
            { fr: "\\(x \\in C_E(A \\cup B) \\iff x \\notin (A \\cup B) \\iff \\text{NON}\\ (x \\in A\\ \\text{ou}\\ x \\in B)\\).",
              ar: "الانتماء للمكمل يعني عدم الانتماء لاتحادهما ونفي العبارة المنطقية." },
            { fr: "\\(\\iff x \\notin A\\ \\text{et}\\ x \\notin B \\iff x \\in C_E A\\ \\text{et}\\ x \\in C_E B \\iff x \\in C_E A \\cap C_E B\\).",
              ar: "نطبق قاعدة نفي «أو» لتصبح «و»، ونترجم ذلك بتقاطع المكمّلين." },
            { fr: "Conclusion : \\(C_E(A \\cup B) = C_E A \\cap C_E B\\).",
              ar: "خلاصة: قانون دي مورغان محقق تماماً." },
          ],
        },
      ],
    },

    /* ---------- الشريحة 18 : Exercice 15 ---------- */
    {
      title: "Exercice 15 — Propriété de la différence symétrique",
      titleAr: "التمرين 15: خاصية الفرق التماثلي",
      blocks: [
        {
          type: "exercice",
          fr: "Énoncé : On pose \\(A \\Delta B = (A \\setminus B) \\cup (B \\setminus A)\\). Montrer que \\(A \\Delta B = (A \\cup B) \\setminus (A \\cap B)\\).",
        },
        {
          type: "solution",
          items: [
            { fr: "\\(x \\in A \\Delta B \\iff (x \\in A\\ \\text{et}\\ x \\notin B)\\ \\text{ou}\\ (x \\in B\\ \\text{et}\\ x \\notin A)\\).",
              ar: "ننطلق من تعريف الفرق التماثلي بين مجموعتين." },
            { fr: "\\(\\iff (x \\in A\\ \\text{ou}\\ x \\in B)\\ \\text{et}\\ \\text{NON}\\ (x \\in A\\ \\text{et}\\ x \\in B) \\iff x \\in (A \\cup B)\\ \\text{et}\\ x \\notin (A \\cap B)\\).",
              ar: "نبسط العبارة المنطقية: العنصر ينتمي لاتحادهما ولا ينتمي لتقاطعهما." },
            { fr: "Conclusion : \\(A \\Delta B = (A \\cup B) \\setminus (A \\cap B)\\).",
              ar: "خلاصة: الصيغتان للفرق التماثلي متساويتان." },
          ],
        },
      ],
    },

    /* ---------- الشريحة 19 : Exercice 16 ---------- */
    {
      title: "Exercice 16 — Ensemble des parties d'un ensemble fini",
      titleAr: "التمرين 16: مجموعة أجزاء مجموعة منتهية",
      blocks: [
        {
          type: "exercice",
          fr: "Énoncé : Soit \\(E = \\{a, b, c\\}\\). Donner l'ensemble \\(\\mathcal{P}(E)\\) et calculer son cardinal.",
        },
        {
          type: "solution",
          items: [
            { fr: "Sous-ensembles : \\(\\varnothing\\) (0 élém.), \\(\\{a\\}, \\{b\\}, \\{c\\}\\) (1 élém.), \\(\\{a,b\\}, \\{a,c\\}, \\{b,c\\}\\) (2 élém.), \\(E\\) (3 élém.).",
              ar: "نصنف الأجزاء حسب عدد العناصر من 0 إلى 3." },
            { fr: "\\(\\mathcal{P}(E) = \\{\\ \\varnothing, \\{a\\}, \\{b\\}, \\{c\\}, \\{a,b\\}, \\{a,c\\}, \\{b,c\\}, \\{a,b,c\\}\\ \\}\\).",
              ar: "تجميع كافة الأجزاء داخل مجموعة الأجزاء." },
            { fr: "Conclusion : \\(|E| = 3\\), donc \\(|\\mathcal{P}(E)| = 2^3 = 8\\).",
              ar: "خلاصة: رئيسي مجموعة الأجزاء نحسبه بالقانون \\(2^n = 2^3 = 8\\)." },
          ],
        },
      ],
    },

    /* ---------- الشريحة 20 : Exercice 17 ---------- */
    {
      title: "Exercice 17 — Inclusion et ensemble des parties",
      titleAr: "التمرين 17: التضمين ومجموعة الأجزاء",
      blocks: [
        {
          type: "exercice",
          fr: "Énoncé : Soient \\(A, B \\subset E\\). Montrer que : \\(A \\subset B \\implies \\mathcal{P}(A) \\subset \\mathcal{P}(B)\\).",
        },
        {
          type: "solution",
          items: [
            { fr: "Soit \\(X \\in \\mathcal{P}(A) \\implies X \\subset A\\).",
              ar: "ليكن \\(X\\) عنصراً من مجموعة أجزاء \\(A\\) أي أن \\(X\\) جزء من \\(A\\)." },
            { fr: "Comme \\(X \\subset A\\) et \\(A \\subset B\\), par transitivité : \\(X \\subset B \\implies X \\in \\mathcal{P}(B)\\).",
              ar: "بالتعدي نجد أن \\(X\\) جزء من \\(B\\) وبالتالي ينتمي لمجموعة أجزاء \\(B\\)." },
            { fr: "Conclusion : \\(\\mathcal{P}(A) \\subset \\mathcal{P}(B)\\).",
              ar: "خلاصة: التضمين بين مجموعتي الأجزاء محقق." },
          ],
        },
      ],
    },

    /* ---------- الشريحة 21 : Exercice 18 ---------- */
    {
      title: "Exercice 18 — Système d'inclusions ensemblistes",
      titleAr: "التمرين 18: نظام التضمينات",
      blocks: [
        {
          type: "exercice",
          fr: "Énoncé : Soient \\(A, B, C \\subset E\\). Montrer que : \\(A \\cup B = A \\cap C \\iff B \\subset A \\subset C\\).",
        },
        {
          type: "solution",
          items: [
            { fr: "Sens direct (\\(\\implies\\)) : \\(B \\subset A \\cup B = A \\cap C \\subset A \\implies B \\subset A\\). Et \\(A \\subset A \\cup B = A \\cap C \\subset C \\implies A \\subset C\\).",
              ar: "الملاحظ المباشر: الاستعمال بالتضمين المتسلسل يثبت أن \\(B \\subset A\\) وأن \\(A \\subset C\\)." },
            { fr: "Sens réciproque (\\(\\impliedby\\)) : \\(B \\subset A \\implies A \\cup B = A\\). Et \\(A \\subset C \\implies A \\cap C = A\\). D'où \\(A \\cup B = A \\cap C = A\\).",
              ar: "الملاحظ العكسي: إذا كانت \\(B \\subset A\\) و \\(A \\subset C\\) فإن الاتحاد والتقاطع كلاهما يساوي \\(A\\)." },
            { fr: "Conclusion : \\(A \\cup B = A \\cap C \\iff B \\subset A \\subset C\\).",
              ar: "خلاصة: التكافؤ مثبت بالكامل." },
          ],
        },
      ],
    },

    /* ---------- الشريحة 22 : Exercice 19 ---------- */
    {
      title: "Exercice 19 — Involutivité du complémentaire",
      titleAr: "التمرين 19: تنبال المكمل",
      blocks: [
        {
          type: "exercice",
          fr: "Énoncé : Soit \\(A \\subset E\\). Montrer que : \\(C_E(C_E A) = A\\).",
        },
        {
          type: "solution",
          items: [
            { fr: "\\(x \\in C_E(C_E A) \\iff x \\notin C_E A \\iff \\text{NON}\\ (\\text{NON}\\ (x \\in A)) \\iff x \\in A\\).",
              ar: "نستعمل قاعدة النفي المزدوج في المنطق (نفي النفي إثبات)." },
            { fr: "Conclusion : \\(C_E(C_E A) = A\\).",
              ar: "خلاصة: مكمل المكمل يرجعنا للمجموعة الأصلية." },
          ],
        },
      ],
    },

    /* ---------- الشريحة 23 : Exercice 20 ---------- */
    {
      title: "Exercice 20 — Résolution d'une équation ensembliste",
      titleAr: "التمرين 20: حل معادلة بالمجموعات",
      blocks: [
        {
          type: "exercice",
          fr: "Énoncé : Soient \\(A \\subset B \\subset E\\). Résoudre dans \\(\\mathcal{P}(E)\\) : \\(A \\cup X = B\\) et \\(A \\cap X = \\varnothing\\).",
        },
        {
          type: "solution",
          items: [
            { fr: "Analyse : De \\(A \\cup X = B\\) et \\(A \\cap X = \\varnothing\\), on déduit \\(X = (A \\cup X) \\setminus A = B \\setminus A\\).",
              ar: "مرحلة التحليل: إزالة \\(A\\) من الاتحاد يترك بالضبط المجموعة \\(X = B \\setminus A\\)." },
            { fr: "Synthèse : Posons \\(X = B \\setminus A\\). \\(A \\cup (B \\setminus A) = A \\cup B = B\\) (car \\(A \\subset B\\)) et \\(A \\cap (B \\setminus A) = \\varnothing\\).",
              ar: "مرحلة التركيب، نتحقق بوضع \\(X = B \\setminus A\\) فنجد المعادلتين محققتين بالكامل." },
            { fr: "Conclusion : L'unique solution dans \\(\\mathcal{P}(E)\\) est \\(X = B \\setminus A\\).",
              ar: "خلاصة: النظام يقبل حلاً وحيداً هو \\(X = B \\setminus A\\)." },
          ],
        },
      ],
    }
  );
})();
