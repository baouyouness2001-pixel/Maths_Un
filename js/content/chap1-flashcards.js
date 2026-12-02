/* ==========================================================================
   content/chap1-flashcards.js — بطاقات مراجعة الشابتر 1 (الخطوة 4)
   Chapitre 1 — Logique — Ensembles — Applications — Relations
   --------------------------------------------------------------------------
   كل بطاقة مبنية حرفياً من فقرات الدرس الموجودة في الموقع نفسه
   (raisonnement / ensembles / demonstrations / applications / relations).
   الشكل: { sec, tag, q (السؤال), a (الإجابة) }
   ========================================================================== */

window.FC_CONTENT = {
  chap: "chap1",

  cards: [

    /* ---------- Logique (الاستدلال) ---------- */
    {
      sec: "raisonnement", tag: "Logique — Implication",
      q: "Que signifie exactement \\(P \\Rightarrow Q\\) ?",
      a: "\\(P \\Rightarrow Q\\) هي اختصار \\((\\text{NON } P)\\ \\text{OU}\\ Q\\).\nعملياً: إذا كان \\(P\\) صحيحاً فلا بد أن يكون \\(Q\\) صحيحاً؛ وإذا كان \\(P\\) خاطئاً فالاستلزام صحيح تلقائياً ولا يطالبك بشيء."
    },
    {
      sec: "raisonnement", tag: "Logique — Négation",
      q: "Quelle est la négation de l'implication \\(P \\Rightarrow Q\\) ?",
      a: "نفيه هو: \\(P\\ \\text{ET}\\ (\\text{NON } Q)\\).\nأي يكفي مثال واحد يكون فيه \\(P\\) صحيحاً و \\(Q\\) خاطئاً في نفس الوقت لهدم الاستلزام."
    },
    {
      sec: "raisonnement", tag: "Logique — Équivalence",
      q: "Que signifie \\(P \\Leftrightarrow Q\\) ? Et comment la démontrer ?",
      a: "هي اختصار \\((P \\Rightarrow Q)\\ \\text{ET}\\ (Q \\Rightarrow P)\\).\nلإثباتها نثبت الاتجاهين معاً كخطوتين منفصلتين بعنوانين — إثبات اتجاه واحد لا يكفي أبداً."
    },
    {
      sec: "raisonnement", tag: "Logique — Contraposée",
      q: "Quelle est la contraposée de \\(P \\Rightarrow Q\\) ? Équivaut-elle à l'implication ?",
      a: "المتضادة هي \\((\\text{NON } Q) \\Rightarrow (\\text{NON } P)\\).\nنعم تكافئ الأصل دائماً: \\(P \\Rightarrow Q\\) صحيحة إذا وفقط إذا كانت متضادتها صحيحة."
    },
    {
      sec: "raisonnement", tag: "Logique — Réciproque",
      q: "Quelle est la réciproque de \\(P \\Rightarrow Q\\) ? Équivaut-elle à l'implication ?",
      a: "العكس هو \\(Q \\Rightarrow P\\).\nلا تكافئ الأصل تلقائياً — مثال: \\(x = 2\\) يستلزم \\(x^2 = 4\\) لكن عكسه خاطئ لأن \\(x\\) قد يكون \\(-2\\)."
    },
    {
      sec: "raisonnement", tag: "Logique — Quantificateurs",
      q: "Quelle est la négation de « \\(\\forall\\) » et celle de « \\(\\exists\\) » ?",
      a: "نفي «لكل» هو «يوجد»: \\(\\forall\\) ← \\(\\exists\\).\nونفي «يوجد» هو «لكل»: \\(\\exists\\) ← \\(\\forall\\).\nوفي النفي يتبدل «و» مع «أو»."
    },
    {
      sec: "raisonnement", tag: "Logique — Prédicats",
      q: "Quelle est la négation de « \\(\\forall x \\in E,\\ P(x) \\Rightarrow Q(x)\\) » ?",
      a: "نفيها: \\(\\exists x \\in E,\\ P(x)\\ \\text{ET}\\ (\\text{NON } Q(x))\\).\nأي يوجد مثال يكون فيه الأول صحيحاً والثاني خاطئاً."
    },

    /* ---------- Ensembles (المجموعات) ---------- */
    {
      sec: "ensembles", tag: "Ensembles — Inclusion",
      q: "Que signifie \\(F \\subset E\\) ?",
      a: "يعني \\(\\forall x \\in F,\\ x \\in E\\): كل عنصر من \\(F\\) موجود في \\(E\\).\nلا يُشترط أن تكون \\(F\\) أصغر — قد تساوي \\(E\\)."
    },
    {
      sec: "ensembles", tag: "Ensembles — Égalité",
      q: "Comment démontrer que \\(E = F\\) ?",
      a: "بالتضمين المزدوج: نثبت \\(E \\subset F\\) ثم \\(F \\subset E\\).\n\\(E = F \\Leftrightarrow (E \\subset F\\ \\text{ET}\\ F \\subset E)\\) — اتجاه واحد لا يكفي أبداً."
    },
    {
      sec: "ensembles", tag: "Ensembles — Union / Inter",
      q: "Traduction de l'appartenance : \\(x \\in E \\cup F\\) et \\(x \\in E \\cap F\\) ?",
      a: "\\(x \\in E \\cup F \\Leftrightarrow x \\in E\\ \\text{OU}\\ x \\in F\\) (يكفي واحدة).\n\\(x \\in E \\cap F \\Leftrightarrow x \\in E\\ \\text{ET}\\ x \\in F\\) (الاثنتان معاً).\n«union» = أو، و«inter» = و."
    },
    {
      sec: "ensembles", tag: "Ensembles — Disjoints",
      q: "Quand les ensembles E et F sont-ils disjoints ?",
      a: "إذا كان \\(E \\cap F = \\varnothing\\): لا يشتركان في أي عنصر."
    },
    {
      sec: "ensembles", tag: "Ensembles — Distributivité",
      q: "Énoncer les deux propriétés de distributivité dans les ensembles.",
      a: "1) \\(A \\cap (B \\cup C) = (A \\cap B) \\cup (A \\cap C)\\)\n2) \\(A \\cup (B \\cap C) = (A \\cup B) \\cap (A \\cup C)\\)\nالتقاطع يتوزع على الاتحاد والاتحاد يتوزع على التقاطع."
    },
    {
      sec: "ensembles", tag: "Ensembles — Différence",
      q: "Quelle est la définition de \\(E \\setminus F\\) ? Et sa forme avec le complémentaire ?",
      a: "\\(x \\in E \\setminus F \\Leftrightarrow x \\in E\\ \\text{ET}\\ x \\notin F\\).\nوعندما \\(F \\subset E\\) نسميها متممة \\(F\\) في \\(E\\): \\(\\complement_E F\\).\nالصيغة المفيدة: \\(E \\setminus F = E \\cap \\complement_E F\\)."
    },
    {
      sec: "ensembles", tag: "Ensembles — Complémentaire",
      q: "Que vaut le complémentaire du complémentaire \\(\\complement_E(\\complement_E F)\\) ?",
      a: "\\(\\complement_E(\\complement_E F) = F\\).\nنفس قاعدة «نفي النفي يعيد الأصل» من فقرة الاستدلال."
    },
    {
      sec: "ensembles", tag: "Ensembles — P(E)",
      q: "Qu'est-ce que \\(\\mathcal{P}(E)\\) ?",
      a: "مجموعة أجزاء \\(E\\): كل عنصر فيها هو مجموعة داخل \\(E\\).\n\\(F \\in \\mathcal{P}(E) \\Leftrightarrow F \\subset E\\).\nانتبه: عنصر من جهة ومجموعة من جهة أخرى."
    },
    {
      sec: "ensembles", tag: "Ensembles — P(E) عدد الأجزاء",
      q: "Si \\(E = \\{1, 2\\}\\), écrire \\(\\mathcal{P}(E)\\).",
      a: "\\(\\mathcal{P}(E) = \\{\\varnothing, \\{1\\}, \\{2\\}, \\{1,2\\}\\}\\) — 4 أجزاء.\nنصنفها حسب عدد العناصر: فارغة، ثم أحادية (singletons)، ثم \\(E\\) نفسها."
    },

    /* ---------- Démonstrations (البراهين) ---------- */
    {
      sec: "demonstrations", tag: "Preuves — Contraposée",
      q: "Quand utilise-t-on la démonstration par contraposée ?",
      a: "عندما يكون نفي الفرضية أسهل: بدل إثبات \\(P \\Rightarrow Q\\) نثبت \\((\\text{NON } Q) \\Rightarrow (\\text{NON } P)\\).\nمثال: «\\(n^2\\) فردي يستلزم \\(n\\) فردي» تُثبت بالافتراض أن \\(n\\) زوجي."
    },
    {
      sec: "demonstrations", tag: "Preuves — Absurde",
      q: "Quel est le principe du raisonnement par l'absurde ?",
      a: "نفترض أن المطلوب خاطئاً (نفترض \\(\\text{NON } P\\))، ثم نخرج بتناقض واضح من الشكل \\(Q\\ \\text{ET}\\ (\\text{NON } Q)\\).\nالتناقض يعني أن الفرضية الخاطئة ساقطة، إذن \\(P\\) صحيحة.\nمثال: إثبات أن \\(\\sqrt{3} \\notin \\mathbb{Q}\\)."
    },
    {
      sec: "demonstrations", tag: "Preuves — Analyse-Synthèse",
      q: "Quelles sont les deux étapes de l'analyse-synthèse ?",
      a: "التحليل: نضيّق البحث — «الحل إن وُجد لا بد أن يكون على هذه الصورة».\nالتركيب: نتحقق أن كل مرشح خرج من التحليل هو حل فعلاً.\nنسيان التركيب هو الخطأ القاتل في هذه الطريقة."
    },
    {
      sec: "demonstrations", tag: "Preuves — Récurrence",
      q: "Quelles sont les deux étapes d'une démonstration par récurrence ?",
      a: "1) التمهيد (initialisation): نتحقق أن \\(P(n_0)\\) صحيحة.\n2) التوارث (hérédité): لكل \\(n \\ge n_0\\): إذا كانت \\(P(n)\\) صحيحة فإن \\(P(n+1)\\) صحيحة.\nلا تتخطَّ التمهيد أبداً ولو بدا واضحاً."
    },
    {
      sec: "demonstrations", tag: "Preuves — اختيار الطريقة",
      q: "Règle rapide pour choisir la méthode de démonstration ?",
      a: "نفي بسيط ← متضادة.\nإثبات استحالة ← خلف (absurde).\nتحديد كل الحلول ← تحليل وتركيب.\nخاصية عن كل الأعداد الطبيعية ← تراجع."
    },

    /* ---------- Applications (التطبيقات) ---------- */
    {
      sec: "applications", tag: "Applications — Définition",
      q: "Qu'est-ce qu'une application de E vers F ?",
      a: "قاعدة تعطي كل \\(x \\in E\\) عنصراً واحداً فقط من \\(F\\):\n\\(\\forall x \\in E,\\ \\exists!\\, y \\in F,\\ y = u(x)\\).\nلا عنصر بلا صورة، ولا عنصر بصورتين."
    },
    {
      sec: "applications", tag: "Applications — Injectivité",
      q: "Quand une application est-elle injective ?",
      a: "عندما: \\(u(x_1) = u(x_2) \\Rightarrow x_1 = x_2\\).\nأي كل عنصر من \\(F\\) له أكثر من أصل مستحيلة (au plus un antécédent).\nللهدم يكفي عنصران مختلفان بنفس الصورة."
    },
    {
      sec: "applications", tag: "Applications — Surjectivité",
      q: "Quand une application est-elle surjective ?",
      a: "عندما: \\(\\forall y \\in F,\\ \\exists x \\in E,\\ y = u(x)\\).\nأي كل عنصر من \\(F\\) له أصل على الأقل (au moins un antécédent).\nللهدم يكفي عنصر في \\(F\\) بلا أصل — مثال \\(x^2\\) والعدد \\(-1\\)."
    },
    {
      sec: "applications", tag: "Applications — Bijectivité",
      q: "Quand une application est-elle bijective ?",
      a: "إذا كان حقناً وسرجياً معاً: كل عنصر من \\(F\\) له أصل واحد بالضبط.\nوجود المعاكس \\(u^{-1}\\) مشروط بالتقابل — لا يُكتب \\(u^{-1}\\) قبل إثباته."
    },
    {
      sec: "applications", tag: "Applications — Composée",
      q: "Comment lire \\(v \\circ u\\) et quel est son inverse ?",
      a: "نقرأه من اليمين إلى اليسار: نطبّق \\(u\\) أولاً ثم \\(v\\).\nوعندما يكون الاثنان تقابلين: \\((v \\circ u)^{-1} = u^{-1} \\circ v^{-1}\\)\nقاعدة المشدّين: الترتيب ينعكس — كتابته بنفس الترتيب خطأ شهير."
    },
    {
      sec: "applications", tag: "Applications — Image réciproque",
      q: "Qu'est-ce que \\(u^{-1}(B)\\) lorsque \\(B \\subset F\\) ? Nécessite-t-elle la bijectivité ?",
      a: "هي مجموعة الأصول: \\(u^{-1}(B) = \\{x \\in E \\mid u(x) \\in B\\}\\).\nمعرَّفة لكل تطبيق حتى لو لم يكن تقابلاً — لا تخلط بينها وبين التطبيق المعاكس \\(u^{-1}\\).\nوهي تحافظ على العمليات: اتحاد، تقاطع، ومتممة."
    },

    /* ---------- Relations (العلاقات) ---------- */
    {
      sec: "relations", tag: "Relations — Équivalence",
      q: "Quelles sont les trois propriétés d'une relation d'équivalence ?",
      a: "1) انعكاسية (réflexive): \\(x\\,R\\,x\\)\n2) تناظرية (symétrique): \\(x\\,R\\,y \\Rightarrow y\\,R\\,x\\)\n3) انتقالية (transitive): \\((x\\,R\\,y\\ \\text{et}\\ y\\,R\\,z) \\Rightarrow x\\,R\\,z\\)"
    },
    {
      sec: "relations", tag: "Relations — Ordre",
      q: "Quelle est la différence entre une relation d'ordre et une relation d'équivalence ?",
      a: "الفرق كلمة واحدة: التناظرية استُبدلت باللامتناظرة (antisymétrique):\n\\((x\\,R\\,y\\ \\text{et}\\ y\\,R\\,x) \\Rightarrow x = y\\).\nترتيب كلي إذا كان كل عنصرين قابلين للمقارنة، وإلا فهو جزئي (مثل الاحتواء على \\(\\mathcal{P}(E)\\))."
    },
    {
      sec: "relations", tag: "Relations — Congruence",
      q: "Qu'est-ce que la congruence modulo n ?",
      a: "\\(x \\equiv y\\ [n] \\Leftrightarrow n\\) يقسم \\(x - y\\) أي \\(\\exists k \\in \\mathbb{Z},\\ x - y = kn\\).\nهي علاقة تكافؤ على \\(\\mathbb{Z}\\) — وأصنافها بالعدد \\(n\\).\nحيل الإثبات: المتابكية بـ \\(k=0\\)، التناظرية بـ \\(-k\\)، الانتقالية بالجمع."
    },
    {
      sec: "relations", tag: "Relations — Classes",
      q: "Qu'est-ce que la classe \\(\\mathrm{cl}(x)\\) d'un élément ? Et quand deux classes sont-elles égales ?",
      a: "\\(\\mathrm{cl}(x) = \\{y \\in E \\mid x\\,R\\,y\\}\\): كل من يشبه \\(x\\).\nثلاث صيغ مكافئة: \\(x\\,R\\,y\\) ⇔ \\(y \\in \\mathrm{cl}(x)\\) ⇔ \\(\\mathrm{cl}(x) = \\mathrm{cl}(y)\\).\nولتساوي صنفين يكفي أن يشتركا في عنصر واحد."
    },
    {
      sec: "relations", tag: "Relations — Partition",
      q: "Quel est le lien entre les classes d'équivalence et la partition ?",
      a: "نظرية مركزية: أصناف علاقة التكافؤ تشكل تقسيماً للمجموعة.\nوالتقسيم: أجزاء غير فارغة، متباينة اثنين اثنين، واتحادها كل المجموعة.\nكل عنصر في صندوق واحد بالضبط — لا فائض ولا تداخل."
    },

  ],
};
