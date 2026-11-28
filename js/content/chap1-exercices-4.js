/* chap1-exercices-4.js — تتمة شرائح التمارين (تُحمَّل بعد الملف 3)
   تُضاف الشرائح إلى window.SECTION_CONTENT المعرف في الملف الأول. */
"use strict";
(function(){
  const S = window.SECTION_CONTENT;
  S.slides.push(
    /* ---------- الشريحة 35 : فاصل الجزء 4 ---------- */
    {
      title: "Partie 4 : Relations Binaires — Équivalence et Ordre",
      titleAr: "الجزء الرابع: العلاقات الثنائية — التكافؤ والترتيب",
      blocks: [
        {
          type: "methode",
          fr: "Exercices 31 à 40 — corrigés pas à pas (Français / الدارجة المغربية). Ils correspondent à la section du cours « Relations binaires ».",
          ar: "التمارين 31 إلى 40 حول العلاقات الثنائية: علاقات التكافؤ، أصناف التكافؤ، التوافق، علاقات الترتيب الجزئي والكلي. حاول كل تمرين قبل قراءة التصحيح.",
        },
      ],
    },

    /* ---------- الشريحة 36 : Exercice 31 ---------- */
    {
      title: "Exercice 31 — Relation d'équivalence classique",
      titleAr: "التمرين 31: علاقة تكافؤ كلاسيكية",
      blocks: [
        {
          type: "exercice",
          fr: "Énoncé : On définit sur \\(\\mathbb{R}\\) : \\(x \\,\\mathcal{R}\\, y \\iff x^2 - y^2 = x - y\\). Montrer que \\(\\mathcal{R}\\) est une relation d'équivalence.",
        },
        {
          type: "solution",
          items: [
            { fr: "Réflexivité : \\(x^2 - x^2 = 0 = x - x \\implies x \\,\\mathcal{R}\\, x\\).",
              ar: "الانعكاسية: لكل عدد حقيقي \\(x\\) الفرق \\(x^2 - x^2 = x - x = 0\\) إذن العلاقة انعكاسية." },
            { fr: "Symétrie : \\(x^2 - y^2 = x - y \\implies y^2 - x^2 = y - x \\implies y \\,\\mathcal{R}\\, x\\).",
              ar: "التماثل: بضرب الطرفين في \\(-1\\) نجد \\(y^2 - x^2 = y - x\\) إذن العلاقة تماثلية." },
            { fr: "Transitivité : \\((x^2 - y^2) + (y^2 - z^2) = (x - y) + (y - z) \\implies x^2 - z^2 = x - z \\implies x \\,\\mathcal{R}\\, z\\).",
              ar: "التعدي: بجمع المعادلتين نختزل \\(y^2\\) و \\(y\\) فنصل إلى \\(x^2 - z^2 = x - z\\)." },
            { fr: "Conclusion : \\(\\mathcal{R}\\) est une relation d'équivalence sur \\(\\mathbb{R}\\).",
              ar: "خلاصة: العلاقة \\(\\mathcal{R}\\) هي علاقة تكافؤ على \\(\\mathbb{R}\\)." },
          ],
        },
      ],
    },

    /* ---------- الشريحة 37 : Exercice 32 ---------- */
    {
      title: "Exercice 32 — Classe d'équivalence",
      titleAr: "التمرين 32: صنف التكافؤ",
      blocks: [
        {
          type: "exercice",
          fr: "Énoncé : Pour la relation de l'exercice 31, déterminer \\(\\mathrm{cl}(x)\\) pour tout \\(x \\in \\mathbb{R}\\).",
        },
        {
          type: "solution",
          items: [
            { fr: "\\(y \\in \\mathrm{cl}(x) \\iff y^2 - x^2 = y - x \\iff (y - x)(y + x - 1) = 0\\).",
              ar: "نعوض بالتعريف ونعمل بـ \\((y - x)\\)." },
            { fr: "\\(\\iff y = x\\ \\text{ou}\\ y = 1 - x\\).",
              ar: "الجداء يساوي الصفر يعني أن العامل الأول يساوي الصفر أو العامل الثاني يساوي الصفر." },
            { fr: "Conclusion : Pour tout \\(x \\in \\mathbb{R}\\), \\(\\mathrm{cl}(x) = \\{x,\\ 1 - x\\}\\).",
              ar: "خلاصة: صنف تكافؤ العنصر \\(x\\) يتكون من عنصرين فقط وهما \\(\\{x, 1 - x\\}\\)." },
          ],
        },
      ],
    },

    /* ---------- الشريحة 38 : Exercice 33 ---------- */
    {
      title: "Exercice 33 — Congruence modulo n sur ℤ",
      titleAr: "التمرين 33: التوافق حسابياً على ℤ",
      blocks: [
        {
          type: "exercice",
          fr: "Énoncé : Soit \\(n \\in \\mathbb{N}^*\\). On définit \\(x \\,\\mathcal{R}\\, y \\iff x \\equiv y\\ [n] \\iff n \\mid (x - y)\\). Montrer que \\(\\mathcal{R}\\) est une relation d'équivalence.",
        },
        {
          type: "solution",
          items: [
            { fr: "Réflexivité : \\(x - x = 0 = 0 \\times n \\implies n \\mid (x - x) \\implies x \\,\\mathcal{R}\\, x\\).",
              ar: "الانعكاسية: لكل عدد صحيح \\(x\\) الفرق \\(x - x = 0\\) مضاعف لـ \\(n\\)." },
            { fr: "Symétrie : \\(x - y = kn \\implies y - x = (-k)n \\implies n \\mid (y - x) \\implies y \\,\\mathcal{R}\\, x\\).",
              ar: "التماثل: \\(n\\) يقسم الفرق المعكوس \\((-k)n\\) وبالتالي العلاقة تماثلية." },
            { fr: "Transitivité : \\(x - y = kn\\) et \\(y - z = k'n \\implies x - z = (k+k')n \\implies n \\mid (x - z) \\implies x \\,\\mathcal{R}\\, z\\).",
              ar: "التعدي: بجمع المعادلتين نجد \\(x - z = (k + k')n\\) إذن \\(n\\) يقسم الفرق." },
            { fr: "Conclusion : La congruence modulo \\(n\\) est une relation d'équivalence sur \\(\\mathbb{Z}\\).",
              ar: "خلاصة: موافقة الترديد \\(n\\) هي علاقة تكافؤ على \\(\\mathbb{Z}\\)." },
          ],
        },
      ],
    },

    /* ---------- الشريحة 39 : Exercice 34 ---------- */
    {
      title: "Exercice 34 — Classes de congruence modulo 2",
      titleAr: "التمرين 34: أصناف التوافق حسابياً 2",
      blocks: [
        {
          type: "exercice",
          fr: "Énoncé : Déterminer les classes d'équivalence de la congruence modulo 2 sur \\(\\mathbb{Z}\\).",
        },
        {
          type: "solution",
          items: [
            { fr: "Tout entier \\(x\\) s'écrit \\(x = 2q\\) (pair) ou \\(x = 2q+1\\) (impair).",
              ar: "حسب القسمة الإقليدية على 2، كل عدد صحيح يكتب إما زوجياً أو فردياً." },
            { fr: "\\(\\mathrm{cl}(0) = 2\\mathbb{Z}\\) (ensemble des pairs) et \\(\\mathrm{cl}(1) = 2\\mathbb{Z} + 1\\) (ensemble des impairs).",
              ar: "صنف \\(0\\) يحوي الأعداد الزوجية وصنف \\(1\\) يحوي الأعداد الفردية." },
            { fr: "Conclusion : L'ensemble quotient est \\(\\mathbb{Z} / 2\\mathbb{Z} = \\{\\mathrm{cl}(0),\\ \\mathrm{cl}(1)\\}\\).",
              ar: "خلاصة: مجموعة الأصناف هي \\(\\mathbb{Z}/2\\mathbb{Z}\\) وتتكون من صنفين فقط." },
          ],
        },
      ],
    },

    /* ---------- الشريحة 40 : Exercice 35 ---------- */
    {
      title: "Exercice 35 — Relation noyau d'une application",
      titleAr: "التمرين 35: علاقة نواة تطبيق",
      blocks: [
        {
          type: "exercice",
          fr: "Énoncé : Soit \\(u : E \\to F\\). On pose \\(x \\,\\mathcal{R}\\, y \\iff u(x) = u(y)\\). Montrer que \\(\\mathcal{R}\\) est une relation d'équivalence et \\(\\mathrm{cl}(x) = u^{-1}(\\{u(x)\\})\\).",
        },
        {
          type: "solution",
          items: [
            { fr: "Réflexivité \\((u(x)=u(x))\\), Symétrie \\((u(x)=u(y) \\implies u(y)=u(x))\\), Transitivité \\((u(x)=u(y)=u(z) \\implies u(x)=u(z))\\).",
              ar: "الخصائص الثلاث انعكاسية، تماثلية، ومتعدية محققة مباشرة بالمتساوية." },
            { fr: "\\(\\mathrm{cl}(x) = \\{y \\in E \\mid u(y) = u(x)\\} = u^{-1}(\\{u(x)\\})\\).",
              ar: "صنف \\(x\\) هو مجموعة العناصر التي لها نفس صورة \\(x\\)، أي الصورة العكسية لـ \\(\\{u(x)\\}\\)." },
            { fr: "Conclusion : \\(\\mathcal{R}\\) est une relation d'équivalence et \\(\\mathrm{cl}(x) = u^{-1}(\\{u(x)\\})\\).",
              ar: "خلاصة: \\(\\mathcal{R}\\) علاقة تكافؤ وصنف كل عنصر هو الصورة العكسية لصورته." },
          ],
        },
      ],
    },

    /* ---------- الشريحة 41 : Exercice 36 ---------- */
    {
      title: "Exercice 36 — Relation d'ordre d'inclusion",
      titleAr: "التمرين 36: علاقة ترتيب التضمين",
      blocks: [
        {
          type: "exercice",
          fr: "Énoncé : Montrer que l'inclusion \\(\\subset\\) sur \\(\\mathcal{P}(E)\\) est une relation d'ordre. Est-il total ou partiel ?",
        },
        {
          type: "solution",
          items: [
            { fr: "Réflexivité \\((A \\subset A)\\), Antisymétrie \\((A \\subset B\\ \\text{et}\\ B \\subset A \\implies A = B)\\), Transitivité \\((A \\subset B \\subset C \\implies A \\subset C)\\).",
              ar: "التضمين تحقق الخصائص الثلاث للترتيب: الانعكاسية، مضادة التماثل، والتعدي." },
            { fr: "Si \\(|E| \\geq 2\\), \\(\\{a\\}\\) et \\(\\{b\\}\\) ne sont pas comparables, donc l'ordre est partiel.",
              ar: "إذا كانت \\(E\\) تحتوي على عنصرين مختلفين، فالمجموعتان الأحاديتان غير قابلتين للمقارنة." },
            { fr: "Conclusion : L'inclusion est un ordre partiel sur \\(\\mathcal{P}(E)\\) (si \\(|E| \\geq 2\\)).",
              ar: "خلاصة: التضمين هو علاقة ترتيب جزئي على مجموعة الأجزاء." },
          ],
        },
      ],
    },

    /* ---------- الشريحة 42 : Exercice 37 ---------- */
    {
      title: "Exercice 37 — Ordre de divisibilité sur ℕ",
      titleAr: "التمرين 37: ترتيب القسمة على ℕ",
      blocks: [
        {
          type: "exercice",
          fr: "Énoncé : Dans \\(\\mathbb{N}\\), on pose \\(x \\mid y \\iff \\exists k \\in \\mathbb{N},\\ y = kx\\). Montrer que la divisibilité est un ordre partiel.",
        },
        {
          type: "solution",
          items: [
            { fr: "Réflexivité \\((x = 1 \\times x \\implies x \\mid x)\\), Antisymétrie \\((x \\mid y\\ \\text{et}\\ y \\mid x\\ \\text{dans}\\ \\mathbb{N} \\implies x = y)\\), Transitivité \\((x \\mid y\\ \\text{et}\\ y \\mid z \\implies x \\mid z)\\).",
              ar: "الخصائص الثلاث محققة في \\(\\mathbb{N}\\)، والقاسمية ترتيب." },
            { fr: "2 et 3 ne sont pas comparables car \\(2 \\nmid 3\\) et \\(3 \\nmid 2\\), donc l'ordre est partiel.",
              ar: "العددان \\(2\\) و \\(3\\) غير قابلين للمقارنة لأن أحدهما لا يقسم الآخر." },
            { fr: "Conclusion : La divisibilité est un ordre partiel sur \\(\\mathbb{N}\\).",
              ar: "خلاصة: القاسمية هي علاقة ترتيب جزئي على \\(\\mathbb{N}\\)." },
          ],
        },
      ],
    },

    /* ---------- الشريحة 43 : Exercice 38 ---------- */
    {
      title: "Exercice 38 — Ordre produit sur ℝ²",
      titleAr: "التمرين 38: ترتيب الجداء على ℝ²",
      blocks: [
        {
          type: "exercice",
          fr: "Énoncé : Sur \\(\\mathbb{R}^2\\), \\((x, y) \\leq (x', y') \\iff (x \\leq x'\\ \\text{et}\\ y \\leq y')\\). Montrer qu'il s'agit d'un ordre partiel.",
        },
        {
          type: "solution",
          items: [
            { fr: "La réflexivité, l'antisymétrie et la transitivité se déduisent composante par composante de l'ordre sur \\(\\mathbb{R}\\).",
              ar: "الخصائص الثلاث للترتيب تنقل مكونة بمكونة من الترتيب العادي على \\(\\mathbb{R}\\)." },
            { fr: "\\((0, 1)\\) et \\((1, 0)\\) ne sont pas comparables, donc l'ordre est partiel.",
              ar: "الزوجان \\((0, 1)\\) و \\((1, 0)\\) غير قابلين للمقارنة إذن الترتيب جزئي." },
            { fr: "Conclusion : La relation est un ordre partiel sur \\(\\mathbb{R}^2\\).",
              ar: "خلاصة: ترتيب المنتج هو ترتيب جزئي على \\(\\mathbb{R}^2\\)." },
          ],
        },
      ],
    },

    /* ---------- الشريحة 44 : Exercice 39 ---------- */
    {
      title: "Exercice 39 — Ordre lexicographique sur ℝ²",
      titleAr: "التمرين 39: الترتيب المعجمي على ℝ²",
      blocks: [
        {
          type: "exercice",
          fr: "Énoncé : Sur \\(\\mathbb{R}^2\\), \\((x, y) \\leq_{\\text{lex}} (x', y') \\iff (x < x')\\ \\text{ou}\\ (x = x'\\ \\text{et}\\ y \\leq y')\\). Montrer qu'il s'agit d'un ordre total.",
        },
        {
          type: "solution",
          items: [
            { fr: "Réflexivité \\((x=x\\ \\text{et}\\ y \\leq y)\\), Antisymétrie \\((x=x'\\ \\text{et}\\ y=y')\\), Transitivité (par disjonction des cas).",
              ar: "الخصائص الثلاث محققة بفصل الحالتين على الأفاضيل والأراتيب." },
            { fr: "Pour tous \\((x,y)\\) et \\((x',y')\\), soit \\(x < x'\\), soit \\(x' < x\\), soit \\(x=x'\\) avec \\(y \\leq y'\\) ou \\(y' \\leq y\\).",
              ar: "أي زوجين في المستوي يمكن مقارنتهما دائماً (مثل الكلمات في المعجم)." },
            { fr: "Conclusion : L'ordre lexicographique est un ordre total sur \\(\\mathbb{R}^2\\).",
              ar: "خلاصة: الترتيب المعجمي هو ترتيب كلي على \\(\\mathbb{R}^2\\)." },
          ],
        },
      ],
    },

    /* ---------- الشريحة 45 : Exercice 40 ---------- */
    {
      title: "Exercice 40 — Partition et Équivalence",
      titleAr: "التمرين 40: التقسيم والتكافؤ",
      blocks: [
        {
          type: "exercice",
          fr: "Énoncé : Soit \\(\\mathcal{R}\\) une relation d'équivalence sur \\(E\\). Montrer que \\(\\mathrm{cl}(x) = \\mathrm{cl}(y) \\iff x \\,\\mathcal{R}\\, y\\).",
        },
        {
          type: "solution",
          items: [
            { fr: "Sens direct (\\(\\implies\\)) : \\(\\mathrm{cl}(x) = \\mathrm{cl}(y) \\implies y \\in \\mathrm{cl}(y) = \\mathrm{cl}(x) \\implies x \\,\\mathcal{R}\\, y\\).",
              ar: "الملاحظ المباشر: \\(y\\) ينتمي لصنفه إذن ينتمي لصنف \\(x\\) ومنه \\(x \\,\\mathcal{R}\\, y\\)." },
            { fr: "Sens réciproque (\\(\\impliedby\\)) : Si \\(x \\,\\mathcal{R}\\, y\\), \\(z \\in \\mathrm{cl}(y) \\implies y \\,\\mathcal{R}\\, z \\implies x \\,\\mathcal{R}\\, z \\implies z \\in \\mathrm{cl}(x) \\implies \\mathrm{cl}(y) \\subset \\mathrm{cl}(x)\\). Par symétrie \\(\\mathrm{cl}(x) = \\mathrm{cl}(y)\\).",
              ar: "الملاحظ العكسي: التعدي والتماثل يثبتان التضمين المزدوج بين الصنفين." },
            { fr: "Conclusion : \\(\\mathrm{cl}(x) = \\mathrm{cl}(y) \\iff x \\,\\mathcal{R}\\, y\\).",
              ar: "خلاصة: تساوى صنفين يكافئ تكافؤ عنصريهما." },
          ],
        },
      ],
    }
  );
})();
