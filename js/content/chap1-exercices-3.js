/* chap1-exercices-3.js — تتمة شرائح التمارين (تُحمَّل بعد الملف 2)
   تُضاف الشرائح إلى window.SECTION_CONTENT المعرف في الملف الأول. */
"use strict";
(function(){
  const S = window.SECTION_CONTENT;
  S.slides.push(
    /* ---------- الشريحة 24 : فاصل الجزء 3 ---------- */
    {
      title: "Partie 3 : Applications, Fonctions et Réciproques",
      titleAr: "الجزء الثالث: التطبيقات والدوال والتطبيقات العكسية",
      blocks: [
        {
          type: "methode",
          fr: "Exercices 21 à 30 — corrigés pas à pas (Français / الدارجة المغربية). Ils correspondent à la section du cours « Applications ».",
          ar: "التمارين 21 إلى 30 حول التطبيقات: الأحادية، الشمولية، التقابل، التركيب، التطبيق العكسي، والصور المباشرة والعكسية. حاول كل تمرين قبل قراءة التصحيح.",
        },
      ],
    },

    /* ---------- الشريحة 25 : Exercice 21 ---------- */
    {
      title: "Exercice 21 — Injectivité d'une application",
      titleAr: "التمرين 21: أحادية تطبيق",
      blocks: [
        {
          type: "exercice",
          fr: "Énoncé : Soit \\(f : \\mathbb{R} \\setminus \\{1\\} \\to \\mathbb{R} \\setminus \\{2\\}\\), \\(f(x) = (2x+1)/(x-1)\\). Montrer que \\(f\\) est injective.",
        },
        {
          type: "solution",
          items: [
            { fr: "Soient \\(x_1, x_2 \\neq 1\\). Supposons \\(f(x_1) = f(x_2) \\implies (2x_1+1)/(x_1-1) = (2x_2+1)/(x_2-1)\\).",
              ar: "نفترض مساواة الصورتين لعنصرين من مجموعة الانطلاق." },
            { fr: "Produit en croix : \\((2x_1+1)(x_2-1) = (2x_2+1)(x_1-1) \\implies 2x_1x_2 - 2x_1 + x_2 - 1 = 2x_1x_2 - 2x_2 + x_1 - 1\\).",
              ar: "نضرب طرفين في وسطين وننشر الطرفين بالكامل." },
            { fr: "En simplifiant : \\(-2x_1 + x_2 = -2x_2 + x_1 \\implies 3x_2 = 3x_1 \\implies x_1 = x_2\\).",
              ar: "نختزل بالحدود المشتركة فنجد \\(x_1 = x_2\\)." },
            { fr: "Conclusion : L'application \\(f\\) est injective.",
              ar: "خلاصة: التطبيق \\(f\\) أحادي (Injective)." },
          ],
        },
      ],
    },

    /* ---------- الشريحة 26 : Exercice 22 ---------- */
    {
      title: "Exercice 22 — Surjectivité d'une application",
      titleAr: "التمرين 22: شمولية تطبيق",
      blocks: [
        {
          type: "exercice",
          fr: "Énoncé : Montrer que l'application \\(f\\) de l'exercice 21 est surjective.",
        },
        {
          type: "solution",
          items: [
            { fr: "Soit \\(y \\neq 2\\). Résolvons \\(y = f(x)\\) : \\(y = (2x+1)/(x-1) \\implies y(x-1) = 2x+1 \\implies yx - 2x = y + 1\\).",
              ar: "نبحث عن وجود سابق \\(x\\) ينتمي لمجموعة الانطلاق بحيث \\(f(x) = y\\)." },
            { fr: "\\(x(y-2) = y+1 \\implies x = (y+1)/(y-2)\\). Comme \\(y \\neq 2\\), \\(x\\) est bien défini et \\(x \\neq 1\\).",
              ar: "نستخرج قيمة \\(x\\) بدلالة \\(y\\) ونتحقق أن \\(x\\) ينتمي لمجموعة الانطلاق." },
            { fr: "Conclusion : Tout \\(y \\neq 2\\) possède un antécédent \\(x\\), donc \\(f\\) est surjective.",
              ar: "خلاصة: التطبيق \\(f\\) شمولي (Surjective)." },
          ],
        },
      ],
    },

    /* ---------- الشريحة 27 : Exercice 23 ---------- */
    {
      title: "Exercice 23 — Bijectivité et Application réciproque",
      titleAr: "التمرين 23: التقابل والتطبيق العكسي",
      blocks: [
        {
          type: "exercice",
          fr: "Énoncé : Déduire des exercices 21 et 22 que \\(f\\) est bijective et expliciter \\(f^{-1}\\).",
        },
        {
          type: "solution",
          items: [
            { fr: "Comme \\(f\\) est injective et surjective, \\(f\\) est bijective.",
              ar: "بما أن الدالة أحادية وشمولية في نفس الوقت، فهي تقابلية." },
            { fr: "Par le calcul de l'exercice 22, \\(f^{-1}(y) = (y+1)/(y-2)\\).",
              ar: "التطبيق العكسي يربط كل عنصر \\(y\\) بسابقه الوحيد \\(x\\)." },
            { fr: "Conclusion : \\(f^{-1}(x) = (x+1)/(x-2)\\) pour tout \\(x \\in \\mathbb{R} \\setminus \\{2\\}\\).",
              ar: "خلاصة: صيغة التطبيق العكسي تكتب بدلالة المتغير \\(x\\)." },
          ],
        },
      ],
    },

    /* ---------- الشريحة 28 : Exercice 24 ---------- */
    {
      title: "Exercice 24 — Non-injectivité d'une application de parties",
      titleAr: "التمرين 24: عدم أحادية تطبيق المجموعات",
      blocks: [
        {
          type: "exercice",
          fr: "Énoncé : Soit \\(A \\subset E\\) avec \\(A \\neq E\\). Montrer que \\(u_A : \\mathcal{P}(E) \\to \\mathcal{P}(E)\\), \\(X \\mapsto X \\cap A\\) n'est pas injective.",
        },
        {
          type: "solution",
          items: [
            { fr: "Considérons \\(X_1 = \\varnothing\\) et \\(X_2 = E \\setminus A\\). Comme \\(A \\neq E\\), \\(X_1 \\neq X_2\\).",
              ar: "نأخذ الجزأين \\(X_1 = \\varnothing\\) و \\(X_2 = E \\setminus A\\) وهما جزآن مختلفان." },
            { fr: "\\(u_A(X_1) = \\varnothing \\cap A = \\varnothing\\) et \\(u_A(X_2) = (E \\setminus A) \\cap A = \\varnothing\\).",
              ar: "نحسب صورتيهما فنجد أن صورتيهما متساويتان: \\(u_A(X_1) = u_A(X_2) = \\varnothing\\)." },
            { fr: "Conclusion : L'application \\(u_A\\) n'est pas injective.",
              ar: "خلاصة: التطبيق \\(u_A\\) ليس أحادياً." },
          ],
        },
      ],
    },

    /* ---------- الشريحة 29 : Exercice 25 ---------- */
    {
      title: "Exercice 25 — Surjectivité d'une application de parties",
      titleAr: "التمرين 25: شمولية تطبيق المجموعات",
      blocks: [
        {
          type: "exercice",
          fr: "Énoncé : Soit \\(A \\subset E\\). Montrer que \\(u_A : X \\mapsto X \\cap A\\) est surjective \\(\\iff A = E\\).",
        },
        {
          type: "solution",
          items: [
            { fr: "Sens direct (\\(\\implies\\)) : Si \\(u_A\\) est surjective, \\(\\exists X,\\ X \\cap A = E \\implies E \\subset A \\implies A = E\\).",
              ar: "الملاحظ المباشر: العنصر \\(E\\) له سابق وبالتالي التقاطع يساوي \\(E\\) مما يقتضي \\(A = E\\)." },
            { fr: "Sens réciproque (\\(\\impliedby\\)) : Si \\(A = E\\), \\(u_E(X) = X \\cap E = X = \\mathrm{Id}_{\\mathcal{P}(E)}\\), qui est bijective donc surjective.",
              ar: "الملاحظ العكسي: إذا كان \\(A = E\\) فإن التطبيق يصبح هو التطبيق المطابق وهو شمولي." },
            { fr: "Conclusion : \\(u_A\\) est surjective \\(\\iff A = E\\).",
              ar: "خلاصة: الشرط اللازم والكافي لشمولية \\(u_A\\) هو \\(A = E\\)." },
          ],
        },
      ],
    },

    /* ---------- الشريحة 30 : Exercice 26 ---------- */
    {
      title: "Exercice 26 — Composition d'applications injectives",
      titleAr: "التمرين 26: تركيب تطبيقات أحادية",
      blocks: [
        {
          type: "exercice",
          fr: "Énoncé : Soient \\(u : E \\to F\\) et \\(v : F \\to G\\) injectives. Montrer que \\(v \\circ u\\) est injective.",
        },
        {
          type: "solution",
          items: [
            { fr: "Soient \\(x_1, x_2 \\in E\\). Supposons \\((v \\circ u)(x_1) = (v \\circ u)(x_2) \\implies v(u(x_1)) = v(u(x_2))\\).",
              ar: "نفترض أن صورتيهما بالتطبيق المركب متساويتان." },
            { fr: "Comme \\(v\\) est injective \\(\\implies u(x_1) = u(x_2)\\). Comme \\(u\\) est injective \\(\\implies x_1 = x_2\\).",
              ar: "بأحادية \\(v\\) نستنتج \\(u(x_1) = u(x_2)\\) ثم بأحادية \\(u\\) نستنتج \\(x_1 = x_2\\)." },
            { fr: "Conclusion : L'application composée \\(v \\circ u\\) est injective.",
              ar: "خلاصة: التطبيق المركب \\(v \\circ u\\) أحادي." },
          ],
        },
      ],
    },

    /* ---------- الشريحة 31 : Exercice 27 ---------- */
    {
      title: "Exercice 27 — Application involutive et Bijectivité",
      titleAr: "التمرين 27: التطبيق التنبالوي والتقابل",
      blocks: [
        {
          type: "exercice",
          fr: "Énoncé : Soit \\(f : E \\to E\\) telle que \\(f \\circ f = \\mathrm{Id}_E\\). Montrer que \\(f\\) est bijective et \\(f^{-1} = f\\).",
        },
        {
          type: "solution",
          items: [
            { fr: "Injectivité : \\(f(x_1) = f(x_2) \\implies f(f(x_1)) = f(f(x_2)) \\implies x_1 = x_2\\).",
              ar: "بتطبيق \\(f\\) على الطرفين واستعمال \\(f \\circ f = \\mathrm{Id}_E\\) نجد \\(x_1 = x_2\\)." },
            { fr: "Surjectivité : Pour tout \\(y \\in E\\), \\(f(f(y)) = y\\), donc \\(x = f(y)\\) est un antécédent de \\(y\\).",
              ar: "كل عنصر \\(y\\) له سابق دائماً وهو \\(f(y)\\)، إذن \\(f\\) شمولي." },
            { fr: "Conclusion : \\(f\\) est bijective et \\(f^{-1} = f\\).",
              ar: "خلاصة: التطبيق \\(f\\) تقابلي وتطبيقه العكسي هو \\(f\\) نفسه." },
          ],
        },
      ],
    },

    /* ---------- الشريحة 32 : Exercice 28 ---------- */
    {
      title: "Exercice 28 — Image réciproque d'une intersection",
      titleAr: "التمرين 28: الصورة العكسية لتقاطع",
      blocks: [
        {
          type: "exercice",
          fr: "Énoncé : Soit \\(u : E \\to F\\) et \\(B, B' \\subset F\\). Montrer que \\(u^{-1}(B \\cap B') = u^{-1}(B) \\cap u^{-1}(B')\\).",
        },
        {
          type: "solution",
          items: [
            { fr: "\\(x \\in u^{-1}(B \\cap B') \\iff u(x) \\in B \\cap B' \\iff u(x) \\in B\\ \\text{et}\\ u(x) \\in B'\\).",
              ar: "الانتماء للصورة العكسية يعني أن الصورة ينتمي للتقاطع." },
            { fr: "\\(\\iff x \\in u^{-1}(B)\\ \\text{et}\\ x \\in u^{-1}(B') \\iff x \\in u^{-1}(B) \\cap u^{-1}(B')\\).",
              ar: "نترجم الانتماء للصورة العكسية لكل مجموعة ثم لتقاطعهما." },
            { fr: "Conclusion : \\(u^{-1}(B \\cap B') = u^{-1}(B) \\cap u^{-1}(B')\\).",
              ar: "خلاصة: المتساوية محققة بالكامل." },
          ],
        },
      ],
    },

    /* ---------- الشريحة 33 : Exercice 29 ---------- */
    {
      title: "Exercice 29 — Contre-exemple pour l'image directe d'une intersection",
      titleAr: "التمرين 29: مثال مضاد للصورة المباشرة",
      blocks: [
        {
          type: "exercice",
          fr: "Énoncé : Soit \\(u : \\mathbb{R} \\to \\mathbb{R}\\), \\(x \\mapsto x^2\\). Trouver \\(A, A'\\) tels que \\(u(A \\cap A') \\neq u(A) \\cap u(A')\\).",
        },
        {
          type: "solution",
          items: [
            { fr: "Posons \\(A = \\{-1\\}\\) et \\(A' = \\{1\\}\\). \\(A \\cap A' = \\varnothing \\implies u(A \\cap A') = u(\\varnothing) = \\varnothing\\).",
              ar: "نضع المجموعتين الأحاديتين، تقاطعهما فارغ وصورته فارغة." },
            { fr: "\\(u(A) = \\{1\\}\\) et \\(u(A') = \\{1\\} \\implies u(A) \\cap u(A') = \\{1\\}\\). Comme \\(\\varnothing \\neq \\{1\\}\\), \\(u(A \\cap A') \\neq u(A) \\cap u(A')\\).",
              ar: "تقاطع الصورتين المباشرتين يساوي \\(\\{1\\}\\) وهو يختلف عن المجموعة الفارغة." },
            { fr: "Conclusion : L'égalité n'est pas toujours vraie pour l'image directe.",
              ar: "خلاصة: متساوية الصور المباشرة للتقاطع غير محققة عموماً." },
          ],
        },
      ],
    },

    /* ---------- الشريحة 34 : Exercice 30 ---------- */
    {
      title: "Exercice 30 — Application réciproque d'une composition",
      titleAr: "التمرين 30: التطبيق العكسي لتركيب",
      blocks: [
        {
          type: "exercice",
          fr: "Énoncé : Soient \\(u : E \\to F\\) et \\(v : F \\to G\\) bijectives. Montrer que \\((v \\circ u)^{-1} = u^{-1} \\circ v^{-1}\\).",
        },
        {
          type: "solution",
          items: [
            { fr: "\\((u^{-1} \\circ v^{-1}) \\circ (v \\circ u) = u^{-1} \\circ (v^{-1} \\circ v) \\circ u = u^{-1} \\circ \\mathrm{Id}_F \\circ u = u^{-1} \\circ u = \\mathrm{Id}_E\\).",
              ar: "نبين أن التركيب من اليسار يعطي التطبيق المطابق على \\(E\\) باستعمال التجميعية." },
            { fr: "De même \\((v \\circ u) \\circ (u^{-1} \\circ v^{-1}) = \\mathrm{Id}_G\\).",
              ar: "وبنفس الطريقة التركيب من اليمين يعطي التطبيق المطابق على \\(G\\)." },
            { fr: "Conclusion : Par unicité de la réciproque, \\((v \\circ u)^{-1} = u^{-1} \\circ v^{-1}\\).",
              ar: "خلاصة: التطبيق العكسي للمركب هو \\(u^{-1} \\circ v^{-1}\\)." },
          ],
        },
      ],
    }
  );
})();
