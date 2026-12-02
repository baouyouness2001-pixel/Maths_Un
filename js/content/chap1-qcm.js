/* ==========================================================================
   content/chap1-qcm.js — أسئلة اختبار QCM للشابتر 1 (الخطوة 4)
   Chapitre 1 — Logique — Ensembles — Applications — Relations
   --------------------------------------------------------------------------
   كل سؤال مبني من محتوى الدرس الموجود في الموقع نفسه.
   الشكل: { sec, q, choices: [...], correct: فهرس الجواب الصحيح, why: الشرح }
   ========================================================================== */

window.QCM_CONTENT = {
  chap: "chap1",

  questions: [

    /* ---------- Logique ---------- */
    {
      sec: "raisonnement",
      q: "Si \\(P\\) est fausse, la proposition \\(P \\Rightarrow Q\\) est :",
      choices: [
        "fausse toujours",
        "vraie automatiquement",
        "vraie seulement si \\(Q\\) est faux",
      ],
      correct: 1,
      why: "الاستلزام \\(P \\Rightarrow Q\\) هو \\((\\text{NON } P)\\ \\text{OU}\\ Q\\). إذا كانت \\(P\\) خاطئة فإن \\((\\text{NON } P)\\) صحيحة، فيكون الاتحاد صحيحاً تلقائياً — هذا خطأ شائع في أسئلة جدول الصواب. (الفقرة: Raisonnement)"
    },
    {
      sec: "raisonnement",
      q: "La négation de l'implication \\(P \\Rightarrow Q\\) est :",
      choices: [
        "\\((\\text{NON } P)\\ \\text{ET}\\ (\\text{NON } Q)\\)",
        "\\(P\\ \\text{ET}\\ (\\text{NON } Q)\\)",
        "\\((\\text{NON } P)\\ \\text{OU}\\ Q\\)",
      ],
      correct: 1,
      why: "نفي «استلزام» هو: \\(P\\) صحيحة و \\(Q\\) خاطئة في نفس الوقت — يكفي مثال واحد بهذه الحالة لهدم الاستلزام. (الفقرة: Raisonnement)"
    },
    {
      sec: "raisonnement",
      q: "La contraposée de \\(P \\Rightarrow Q\\) est \\((\\text{NON } Q) \\Rightarrow (\\text{NON } P)\\). Cette contraposée :",
      choices: [
        "équivaut toujours à l'implication originale",
        "n'a aucun lien avec l'originale",
        "équivaut à la réciproque \\(Q \\Rightarrow P\\)",
      ],
      correct: 0,
      why: "الخاصية المركزية: \\(P \\Rightarrow Q\\) صحيحة إذا وفقط إذا كانت متضادتها صحيحة — وهذا هو المبرر القانوني لطريقة الإثبات بالتضاد. أما العكس فلا يكافئ الأصل. (الفقرة: Raisonnement + Grands types)"
    },
    {
      sec: "raisonnement",
      q: "Pour démontrer \\(P \\Leftrightarrow Q\\) sur une copie d'examen, ce qui est correct :",
      choices: [
        "démontrer uniquement \\(P \\Rightarrow Q\\) avec un exemple illustratif",
        "démontrer les deux sens \\(\\Rightarrow\\) puis \\(\\Leftarrow\\) comme deux étapes séparées",
        "démontrer uniquement la réciproque \\(Q \\Rightarrow P\\)",
      ],
      correct: 1,
      why: "\\(P \\Leftrightarrow Q\\) هي اختصار \\((P \\Rightarrow Q)\\ \\text{ET}\\ (Q \\Rightarrow P)\\)، فيجب إثبات الاتجاهين معاً — اتجاه واحد لا يكفي أبداً. (الفقرة: Raisonnement)"
    },

    /* ---------- Ensembles ---------- */
    {
      sec: "ensembles",
      q: "Si \\(E = \\{1, 2\\}\\), le nombre d'éléments de \\(\\mathcal{P}(E)\\) est :",
      choices: ["2", "3", "4"],
      correct: 2,
      why: "\\(\\mathcal{P}(E) = \\{\\varnothing, \\{1\\}, \\{2\\}, \\{1,2\\}\\}\\): فارغة + أحاديتان (singletons) + المجموعة نفسها = 4 أجزاء. نتصرف بالتصنيف حسب عدد العناصر حتى لا ننسى أياً منها. (الفقرة: Opérations sur les ensembles)"
    },
    {
      sec: "ensembles",
      q: "La proposition \\(A \\subset B\\) équivaut à :",
      choices: [
        "\\(A \\cup B = A\\)",
        "\\(A \\cup B = B\\)",
        "\\(A \\cap B = B\\)",
      ],
      correct: 1,
      why: "من التكافؤات المعروفة: \\(A \\subset B \\Leftrightarrow A \\cup B = B\\) — إضافة مجموعة داخل أخرى لا تغيّر شيئاً. تُثبت بالتضمين المزدوج. (الفقرة: Opérations sur les ensembles)"
    },
    {
      sec: "ensembles",
      q: "La propriété de distributivité correcte est :",
      choices: [
        "\\(A \\cap (B \\cup C) = (A \\cap B) \\cup (A \\cap C)\\)",
        "\\(A \\cap (B \\cup C) = A \\cup (B \\cap C)\\)",
        "\\(A \\cap (B \\cup C) = (A \\cap B) \\cap (A \\cap C)\\)",
      ],
      correct: 0,
      why: "التقاطع يتوزع على الاتحاد: \\(A \\cap (B \\cup C) = (A \\cap B) \\cup (A \\cap C)\\)، وكذلك الاتحاد يتوزع على التقاطع. تُثبت بترجمة العضوية: \\(\\cap\\) = «و» و \\(\\cup\\) = «أو». (الفقرة: Opérations sur les ensembles)"
    },
    {
      sec: "ensembles",
      q: "Le complémentaire du complémentaire : \\(\\complement_E(\\complement_E F)\\) vaut :",
      choices: ["\\(\\varnothing\\)", "\\(F\\)", "\\(E\\)"],
      correct: 1,
      why: "\\(\\complement_E(\\complement_E F) = F\\) — نتيجة مباشرة لقاعدة «نفي النفي يعيد الأصل» \\((\\text{non}((\\text{non } P)) \\Leftrightarrow P\\). (الفقرة: Opérations sur les ensembles)"
    },

    /* ---------- Démonstrations ---------- */
    {
      sec: "demonstrations",
      q: "Dans une démonstration par récurrence, oublier l'initialisation rend la démonstration :",
      choices: [
        "correcte si le premier cas est évident",
        "incorrecte — l'initialisation est une étape obligatoire",
        "correcte car l'hérédité seule suffit",
      ],
      correct: 1,
      why: "لا بداية بلا درجة انطلاق: التمهيد يثبت \\(P(n_0)\\) والتوارث ينقل الصحة درجة درجة. تراجع بلا initialisation ليس برهاناً — والمُصحِّح يخصّص له نقطة مستقلة. (الفقرة: Grands types de démonstrations)"
    },
    {
      sec: "demonstrations",
      q: "Pour démontrer une « non-existence » ou une « impossibilité » (comme \\(\\sqrt{3} \\notin \\mathbb{Q}\\)), la méthode la plus adaptée en général est :",
      choices: [
        "la récurrence",
        "l'analyse-synthèse",
        "le raisonnement par l'absurde",
      ],
      correct: 2,
      why: "قاعدة الاختيار: إثبات استحالة ← خلف. نفترض العكس ثم نخرج بتناقض من الشكل \\(Q\\ \\text{ET}\\ (\\text{NON } Q)\\). (الفقرة: Grands types de démonstrations)"
    },

    /* ---------- Applications ---------- */
    {
      sec: "applications",
      q: "L'application \\(u : E \\to F\\) est injective signifie :",
      choices: [
        "chaque élément de \\(F\\) a au moins un antécédent",
        "chaque élément de \\(F\\) a au plus un antécédent : \\(u(x_1) = u(x_2) \\Rightarrow x_1 = x_2\\)",
        "chaque élément de \\(F\\) a exactement un antécédent",
      ],
      correct: 1,
      why: "الحقن = au plus un antécédent (على الأكثر أصل واحد). السرجية = au moins (على الأقل). والتقابل = بالضبط واحد. الثلاثية تحفظ بهذا الترتيب. (الفقرة: Applications)"
    },
    {
      sec: "applications",
      q: "Si \\(u\\) et \\(v\\) sont bijectives, l'inverse de la composée est :",
      choices: [
        "\\((v \\circ u)^{-1} = v^{-1} \\circ u^{-1}\\)",
        "\\((v \\circ u)^{-1} = u^{-1} \\circ v^{-1}\\)",
        "\\((v \\circ u)^{-1} = v \\circ u\\)",
      ],
      correct: 1,
      why: "قاعدة المشدّين (chaussettes-chaussures): لفك التركيب نفك بالترتيب المعاكس: \\((v \\circ u)^{-1} = u^{-1} \\circ v^{-1}\\). كتابته بنفس الترتيب خطأ شهير يُصحّح بالتحقق: \\((v \\circ u) \\circ (u^{-1} \\circ v^{-1}) = \\mathrm{Id}\\). (الفقرة: Applications)"
    },
    {
      sec: "applications",
      q: "Le symbole \\(u^{-1}(B)\\) lorsque \\(B \\subset F\\) (l'image réciproque de l'ensemble B) :",
      choices: [
        "n'est défini que lorsque u est bijective",
        "est défini pour toute application u, même non bijective",
        "vaut toujours \\(\\varnothing\\)",
      ],
      correct: 1,
      why: "\\(u^{-1}(B) = \\{x \\in E \\mid u(x) \\in B\\}\\) مجموعة أصول، معرَّفة لكل تطبيق — لا تخلط بينها وبين التطبيق المعاكس \\(u^{-1}\\) الذي يستوجب التقابل. أخطر لبس في فقرة التطبيقات. (الفقرة: Applications)"
    },

    /* ---------- Relations ---------- */
    {
      sec: "relations",
      q: "Une relation d'équivalence exige les propriétés :",
      choices: [
        "réflexive + antisymétrique + transitive",
        "réflexive + symétrique + transitive",
        "symétrique + transitive seulement",
      ],
      correct: 1,
      why: "التكافؤ: réflexive + symétrique + transitive. أما الترتيب فالفارق كلمة واحدة: symétrique ← antisymétrique. (الفقرة: Relations binaires)"
    },
    {
      sec: "relations",
      q: "La relation d'inclusion \\(\\subset\\) sur \\(\\mathcal{P}(E)\\) est une relation d'ordre :",
      choices: [
        "total",
        "partiel — par exemple \\(\\{1\\)\\} et \\(\\{2\\}\\) ne sont pas comparables",
        "n'est pas une relation d'ordre du tout",
      ],
      correct: 1,
      why: "الاحتواء ترتيب جزئي: يوجد زوجان غير قابلين للمقارنة مثل \\(\\{1\\}\\) و \\(\\{2\\}\\) — لا يحتوي أي منهما الآخر. بينما \\(\\le\\) على \\(\\mathbb{R}\\) ترتيب كلي. (الفقرة: Relations binaires)"
    },
    {
      sec: "relations",
      q: "Les classes d'équivalence d'une relation d'équivalence sur E forment toujours :",
      choices: [
        "une famille de parties qui se chevauchent et recouvrent E",
        "une partition : non vides, deux à deux disjointes, et d'union E",
        "tout l'ensemble \\(\\mathcal{P}(E)\\)",
      ],
      correct: 1,
      why: "النظرية المركزية: أصناف التكافؤ تشكل تقسيماً — كل عنصر في صنف واحد بالضبط (بفضل المتابكية)، وصنفان إما يتساويان أو يتباعدان. (الفقرة: Relations binaires)"
    },

  ],
};
