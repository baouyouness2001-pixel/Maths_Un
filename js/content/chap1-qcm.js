/* ==========================================================================
   content/chap1-qcm.js — أسئلة اختبار QCM للشابتر 1 (الخطوة 4)
   Chapitre 1 — Logique — Ensembles — Applications — Relations
   --------------------------------------------------------------------------
   كل سؤال مبني من محتوى الدرس الموجود في الموقع نفسه.
   الشكل: { sec, q, choices:[...], correct: فهرس الجواب الصحيح, why: الشرح }
   ========================================================================== */

window.QCM_CONTENT = {
  chap: "chap1",

  questions: [

    /* ---------- Logique ---------- */
    {
      sec: "raisonnement",
      q: "إذا كانت \\(P\\) خاطئة، فعبارة \\(P \\Rightarrow Q\\) تكون:",
      choices: [
        "خاطئة دائماً",
        "صحيحة تلقائياً",
        "صحيحة فقط إذا كان \\(Q\\) خاطئاً",
      ],
      correct: 1,
      why: "الاستلزام \\(P \\Rightarrow Q\\) هو \\((\\text{NON } P)\\ \\text{OU}\\ Q\\). إذا كانت \\(P\\) خاطئة فإن \\((\\text{NON } P)\\) صحيحة، فيكون الاتحاد صحيحاً تلقائياً — هذا خطأ شائع في أسئلة جدول الصواب. (الفقرة: Raisonnement)"
    },
    {
      sec: "raisonnement",
      q: "نفي الاستلزام \\(P \\Rightarrow Q\\) هو:",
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
      q: "المتضادة (contraposée) لـ \\(P \\Rightarrow Q\\) هي \\((\\text{NON } Q) \\Rightarrow (\\text{NON } P)\\). هذه المتضادة:",
      choices: [
        "تكافئ الاستلزام الأصلي دائماً",
        "لا علاقة لها بالأصل",
        "تكافئ العكس \\(Q \\Rightarrow P\\)",
      ],
      correct: 0,
      why: "الخاصية المركزية: \\(P \\Rightarrow Q\\) صحيحة إذا وفقط إذا كانت متضادتها صحيحة — وهذا هو المبرر القانوني لطريقة الإثبات بالتضاد. أما العكس فلا يكافئ الأصل. (الفقرة: Raisonnement + Grands types)"
    },
    {
      sec: "raisonnement",
      q: "لإثبات \\(P \\Leftrightarrow Q\\) في ورقة الامتحان، الصواب:",
      choices: [
        "إثبات \\(P \\Rightarrow Q\\) فقط مع مثال توضيحي",
        "إثبات الاتجاهين \\(\\Rightarrow\\) ثم \\(\\Leftarrow\\) كخطوتين منفصلتين",
        "إثبات العكس \\(Q \\Rightarrow P\\) فقط",
      ],
      correct: 1,
      why: "\\(P \\Leftrightarrow Q\\) هي اختصار \\((P \\Rightarrow Q)\\ \\text{ET}\\ (Q \\Rightarrow P)\\)، فيجب إثبات الاتجاهين معاً — اتجاه واحد لا يكفي أبداً. (الفقرة: Raisonnement)"
    },

    /* ---------- Ensembles ---------- */
    {
      sec: "ensembles",
      q: "إذا كان \\(E = \\{1, 2\\}\\) فإن عدد أجزاء \\(\\mathcal{P}(E)\\) هو:",
      choices: ["2", "3", "4"],
      correct: 2,
      why: "\\(\\mathcal{P}(E) = \\{\\varnothing, \\{1\\}, \\{2\\}, \\{1,2\\}\\}\\): فارغة + أحاديتان (singletons) + المجموعة نفسها = 4 أجزاء. نتصرف بالتصنيف حسب عدد العناصر حتى لا ننسى أياً منها. (الفقرة: Opérations sur les ensembles)"
    },
    {
      sec: "ensembles",
      q: "العبارة \\(A \\subset B\\) تكافئ:",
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
      q: "خاصية التوزيع الصحيحة هي:",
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
      q: "متممة المتممة: \\(\\complement_E(\\complement_E F)\\) تساوي:",
      choices: ["\\(\\varnothing\\)", "\\(F\\)", "\\(E\\)"],
      correct: 1,
      why: "\\(\\complement_E(\\complement_E F) = F\\) — نتيجة مباشرة لقاعدة «نفي النفي يعيد الأصل» \\((\\text{non}((\\text{non } P)) \\Leftrightarrow P\\). (الفقرة: Opérations sur les ensembles)"
    },

    /* ---------- Démonstrations ---------- */
    {
      sec: "demonstrations",
      q: "في برهان بالتراجع (récurrence) نسيان التمهيد (initialisation) يجعل البرهان:",
      choices: [
        "صحيحاً إذا كانت الحالة الأولى بديهية",
        "غير صحيح — التمهيد خطوة إجبارية",
        "صحيحاً لأن التوارث وحده كافٍ",
      ],
      correct: 1,
      why: "لا بداية بلا درجة انطلاق: التمهيد يثبت \\(P(n_0)\\) والتوارث ينقل الصحة درجة درجة. تراجع بلا initialisation ليس برهاناً — والمُصحِّح يخصّص له نقطة مستقلة. (الفقرة: Grands types de démonstrations)"
    },
    {
      sec: "demonstrations",
      q: "لإثبات «لا يوجد» أو «مستحيل» (مثل \\(\\sqrt{3} \\notin \\mathbb{Q}\\)) الطريقة الأنسب عادة هي:",
      choices: [
        "التراجع (récurrence)",
        "التحليل والتركيب (analyse-synthèse)",
        "البرهان بالخلف (l'absurde)",
      ],
      correct: 2,
      why: "قاعدة الاختيار: إثبات استحالة ← خلف. نفترض العكس ثم نخرج بتناقض من الشكل \\(Q\\ \\text{ET}\\ (\\text{NON } Q)\\). (الفقرة: Grands types de démonstrations)"
    },

    /* ---------- Applications ---------- */
    {
      sec: "applications",
      q: "التطبيق \\(u : E \\to F\\) حقن (injectif) يعني:",
      choices: [
        "كل عنصر من \\(F\\) له أصل على الأقل",
        "كل عنصر من \\(F\\) له أكثر من أصل مستحيلة: \\(u(x_1) = u(x_2) \\Rightarrow x_1 = x_2\\)",
        "كل عنصر من \\(F\\) له أصل واحد بالضبط",
      ],
      correct: 1,
      why: "الحقن = au plus un antécédent (على الأكثر أصل واحد). السرجية = au moins (على الأقل). والتقابل = بالضبط واحد. الثلاثية تحفظ بهذا الترتيب. (الفقرة: Applications)"
    },
    {
      sec: "applications",
      q: "إذا كان \\(u\\) و \\(v\\) تقابلين، فإن معاكس المركب هو:",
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
      q: "الرمز \\(u^{-1}(B)\\) عندما \\(B \\subset F\\) (الصورة العكسية للمجموعة B):",
      choices: [
        "يُعرَّف فقط عندما يكون u تقابلاً",
        "يُعرَّف لكل تطبيق u حتى لو لم يكن تقابلاً",
        "يساوي دائماً \\(\\varnothing\\)",
      ],
      correct: 1,
      why: "\\(u^{-1}(B) = \\{x \\in E \\mid u(x) \\in B\\}\\) مجموعة أصول، معرَّفة لكل تطبيق — لا تخلط بينها وبين التطبيق المعاكس \\(u^{-1}\\) الذي يستوجب التقابل. أخطر لبس في فقرة التطبيقات. (الفقرة: Applications)"
    },

    /* ---------- Relations ---------- */
    {
      sec: "relations",
      q: "علاقة التكافؤ تتطلب الخصائص:",
      choices: [
        "متابكية + لامتناظرة + انتقالية",
        "متابكية + تناظرية + انتقالية",
        "تناظرية + انتقالية فقط",
      ],
      correct: 1,
      why: "التكافؤ: réflexive + symétrique + transitive. أما الترتيب فالفارق كلمة واحدة: symétrique ← antisymétrique. (الفقرة: Relations binaires)"
    },
    {
      sec: "relations",
      q: "علاقة الاحتواء \\(\\subset\\) على \\(\\mathcal{P}(E)\\) هي علاقة ترتيب:",
      choices: [
        "كلي (total)",
        "جزئي (partial) — مثل \\(\\{1\\)\\} و \\(\\{2\\}\\) غير قابلتين للمقارنة",
        "ليست علاقة ترتيب أصلاً",
      ],
      correct: 1,
      why: "الاحتواء ترتيب جزئي: يوجد زوجان غير قابلين للمقارنة مثل \\(\\{1\\}\\) و \\(\\{2\\}\\) — لا يحتوي أي منهما الآخر. بينما \\(\\le\\) على \\(\\mathbb{R}\\) ترتيب كلي. (الفقرة: Relations binaires)"
    },
    {
      sec: "relations",
      q: "أصناف التكافؤ لعلاقة تكافؤ على E تشكل دائماً:",
      choices: [
        "مجموعة أجزاء متقاطعة تغطي E",
        "تقسيماً (partition): غير فارغة، متباينة اثنين اثنين، واتحادها E",
        "مجموعة \\(\\mathcal{P}(E)\\) كاملة",
      ],
      correct: 1,
      why: "النظرية المركزية: أصناف التكافؤ تشكل تقسيماً — كل عنصر في صنف واحد بالضبط (بفضل المتابكية)، وصنفان إما يتساويان أو يتباعدان. (الفقرة: Relations binaires)"
    },

  ],
};
