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
      q: "ما معنى \\(P \\Rightarrow Q\\) بالضبط؟",
      a: "\\(P \\Rightarrow Q\\) هي اختصار \\((\\text{NON } P)\\ \\text{OU}\\ Q\\).\nعملياً: إذا كان \\(P\\) صحيحاً فلا بد أن يكون \\(Q\\) صحيحاً؛ وإذا كان \\(P\\) خاطئاً فالاستلزام صحيح تلقائياً ولا يطالبك بشيء."
    },
    {
      sec: "raisonnement", tag: "Logique — Négation",
      q: "ما نفي الاستلزام \\(P \\Rightarrow Q\\)؟",
      a: "نفيه هو: \\(P\\ \\text{ET}\\ (\\text{NON } Q)\\).\nأي يكفي مثال واحد يكون فيه \\(P\\) صحيحاً و \\(Q\\) خاطئاً في نفس الوقت لهدم الاستلزام."
    },
    {
      sec: "raisonnement", tag: "Logique — Équivalence",
      q: "ما معنى \\(P \\Leftrightarrow Q\\)؟ وكيف نثبتها؟",
      a: "هي اختصار \\((P \\Rightarrow Q)\\ \\text{ET}\\ (Q \\Rightarrow P)\\).\nلإثباتها نثبت الاتجاهين معاً كخطوتين منفصلتين بعنوانين — إثبات اتجاه واحد لا يكفي أبداً."
    },
    {
      sec: "raisonnement", tag: "Logique — Contraposée",
      q: "ما المتضادة (contraposée) لـ \\(P \\Rightarrow Q\\)؟ وهل تكافئها؟",
      a: "المتضادة هي \\((\\text{NON } Q) \\Rightarrow (\\text{NON } P)\\).\nنعم تكافئ الأصل دائماً: \\(P \\Rightarrow Q\\) صحيحة إذا وفقط إذا كانت متضادتها صحيحة."
    },
    {
      sec: "raisonnement", tag: "Logique — Réciproque",
      q: "ما العكس (réciproque) لـ \\(P \\Rightarrow Q\\)؟ وهل تكافئها؟",
      a: "العكس هو \\(Q \\Rightarrow P\\).\nلا تكافئ الأصل تلقائياً — مثال: \\(x = 2\\) يستلزم \\(x^2 = 4\\) لكن عكسه خاطئ لأن \\(x\\) قد يكون \\(-2\\)."
    },
    {
      sec: "raisonnement", tag: "Logique — Quantificateurs",
      q: "ما نفي «\\(\\forall\\)» وما نفي «\\(\\exists\\)»؟",
      a: "نفي «لكل» هو «يوجد»: \\(\\forall\\) ← \\(\\exists\\).\nونفي «يوجد» هو «لكل»: \\(\\exists\\) ← \\(\\forall\\).\nوفي النفي يتبدل «و» مع «أو»."
    },
    {
      sec: "raisonnement", tag: "Logique — Prédicats",
      q: "ما نفي «\\(\\forall x \\in E,\\ P(x) \\Rightarrow Q(x)\\)»؟",
      a: "نفيها: \\(\\exists x \\in E,\\ P(x)\\ \\text{ET}\\ (\\text{NON } Q(x))\\).\nأي يوجد مثال يكون فيه الأول صحيحاً والثاني خاطئاً."
    },

    /* ---------- Ensembles (المجموعات) ---------- */
    {
      sec: "ensembles", tag: "Ensembles — Inclusion",
      q: "ماذا يعني \\(F \\subset E\\)؟",
      a: "يعني \\(\\forall x \\in F,\\ x \\in E\\): كل عنصر من \\(F\\) موجود في \\(E\\).\nلا يُشترط أن تكون \\(F\\) أصغر — قد تساوي \\(E\\)."
    },
    {
      sec: "ensembles", tag: "Ensembles — Égalité",
      q: "كيف نثبت أن \\(E = F\\)؟",
      a: "بالتضمين المزدوج: نثبت \\(E \\subset F\\) ثم \\(F \\subset E\\).\n\\(E = F \\Leftrightarrow (E \\subset F\\ \\text{ET}\\ F \\subset E)\\) — اتجاه واحد لا يكفي أبداً."
    },
    {
      sec: "ensembles", tag: "Ensembles — Union / Inter",
      q: "ترجمة العضوية: \\(x \\in E \\cup F\\) و \\(x \\in E \\cap F\\)؟",
      a: "\\(x \\in E \\cup F \\Leftrightarrow x \\in E\\ \\text{OU}\\ x \\in F\\) (يكفي واحدة).\n\\(x \\in E \\cap F \\Leftrightarrow x \\in E\\ \\text{ET}\\ x \\in F\\) (الاثنتان معاً).\n«union» = أو، و«inter» = و."
    },
    {
      sec: "ensembles", tag: "Ensembles — Disjoints",
      q: "متى تكون المجموعتان E و F منفصلتين (disjoints)؟",
      a: "إذا كان \\(E \\cap F = \\varnothing\\): لا يشتركان في أي عنصر."
    },
    {
      sec: "ensembles", tag: "Ensembles — Distributivité",
      q: "اذكر خاصيتي التوزيع في المجموعات.",
      a: "1) \\(A \\cap (B \\cup C) = (A \\cap B) \\cup (A \\cap C)\\)\n2) \\(A \\cup (B \\cap C) = (A \\cup B) \\cap (A \\cup C)\\)\nالتقاطع يتوزع على الاتحاد والاتحاد يتوزع على التقاطع."
    },
    {
      sec: "ensembles", tag: "Ensembles — Différence",
      q: "ما تعريف \\(E \\setminus F\\)؟ وما صيغته بالمتممة؟",
      a: "\\(x \\in E \\setminus F \\Leftrightarrow x \\in E\\ \\text{ET}\\ x \\notin F\\).\nوعندما \\(F \\subset E\\) نسميها متممة \\(F\\) في \\(E\\): \\(\\complement_E F\\).\nالصيغة المفيدة: \\(E \\setminus F = E \\cap \\complement_E F\\)."
    },
    {
      sec: "ensembles", tag: "Ensembles — Complémentaire",
      q: "ما قيمة متممة المتممة \\(\\complement_E(\\complement_E F)\\)؟",
      a: "\\(\\complement_E(\\complement_E F) = F\\).\nنفس قاعدة «نفي النفي يعيد الأصل» من فقرة الاستدلال."
    },
    {
      sec: "ensembles", tag: "Ensembles — P(E)",
      q: "ما هو \\(\\mathcal{P}(E)\\)؟",
      a: "مجموعة أجزاء \\(E\\): كل عنصر فيها هو مجموعة داخل \\(E\\).\n\\(F \\in \\mathcal{P}(E) \\Leftrightarrow F \\subset E\\).\nانتبه: عنصر من جهة ومجموعة من جهة أخرى."
    },
    {
      sec: "ensembles", tag: "Ensembles — P(E) عدد الأجزاء",
      q: "إذا كان \\(E = \\{1, 2\\}\\) اكتب \\(\\mathcal{P}(E)\\).",
      a: "\\(\\mathcal{P}(E) = \\{\\varnothing, \\{1\\}, \\{2\\}, \\{1,2\\}\\}\\) — 4 أجزاء.\nنصنفها حسب عدد العناصر: فارغة، ثم أحادية (singletons)، ثم \\(E\\) نفسها."
    },

    /* ---------- Démonstrations (البراهين) ---------- */
    {
      sec: "demonstrations", tag: "Preuves — Contraposée",
      q: "متى نستعمل البرهان بالمتضادة؟",
      a: "عندما يكون نفي الفرضية أسهل: بدل إثبات \\(P \\Rightarrow Q\\) نثبت \\((\\text{NON } Q) \\Rightarrow (\\text{NON } P)\\).\nمثال: «\\(n^2\\) فردي يستلزم \\(n\\) فردي» تُثبت بالافتراض أن \\(n\\) زوجي."
    },
    {
      sec: "demonstrations", tag: "Preuves — Absurde",
      q: "ما مبدأ البرهان بالخلف (l'absurde)؟",
      a: "نفترض أن المطلوب خاطئاً (نفترض \\(\\text{NON } P\\))، ثم نخرج بتناقض واضح من الشكل \\(Q\\ \\text{ET}\\ (\\text{NON } Q)\\).\nالتناقض يعني أن الفرضية الخاطئة ساقطة، إذن \\(P\\) صحيحة.\nمثال: إثبات أن \\(\\sqrt{3} \\notin \\mathbb{Q}\\)."
    },
    {
      sec: "demonstrations", tag: "Preuves — Analyse-Synthèse",
      q: "ما خطوتا التحليل والتركيب (analyse-synthèse)؟",
      a: "التحليل: نضيّق البحث — «الحل إن وُجد لا بد أن يكون على هذه الصورة».\nالتركيب: نتحقق أن كل مرشح خرج من التحليل هو حل فعلاً.\nنسيان التركيب هو الخطأ القاتل في هذه الطريقة."
    },
    {
      sec: "demonstrations", tag: "Preuves — Récurrence",
      q: "ما خطوتا البرهان بالتراجع (récurrence)؟",
      a: "1) التمهيد (initialisation): نتحقق أن \\(P(n_0)\\) صحيحة.\n2) التوارث (hérédité): لكل \\(n \\ge n_0\\): إذا كانت \\(P(n)\\) صحيحة فإن \\(P(n+1)\\) صحيحة.\nلا تتخطَّ التمهيد أبداً ولو بدا واضحاً."
    },
    {
      sec: "demonstrations", tag: "Preuves — اختيار الطريقة",
      q: "قاعدة سريعة لاختيار طريقة الإثبات؟",
      a: "نفي بسيط ← متضادة.\nإثبات استحالة ← خلف (absurde).\nتحديد كل الحلول ← تحليل وتركيب.\nخاصية عن كل الأعداد الطبيعية ← تراجع."
    },

    /* ---------- Applications (التطبيقات) ---------- */
    {
      sec: "applications", tag: "Applications — Définition",
      q: "ما هو التطبيق (application) من E إلى F؟",
      a: "قاعدة تعطي كل \\(x \\in E\\) عنصراً واحداً فقط من \\(F\\):\n\\(\\forall x \\in E,\\ \\exists!\\, y \\in F,\\ y = u(x)\\).\nلا عنصر بلا صورة، ولا عنصر بصورتين."
    },
    {
      sec: "applications", tag: "Applications — Injectivité",
      q: "متى يكون التطبيق حقناً (injectif)؟",
      a: "عندما: \\(u(x_1) = u(x_2) \\Rightarrow x_1 = x_2\\).\nأي كل عنصر من \\(F\\) له أكثر من أصل مستحيلة (au plus un antécédent).\nللهدم يكفي عنصران مختلفان بنفس الصورة."
    },
    {
      sec: "applications", tag: "Applications — Surjectivité",
      q: "متى يكون التطبيق سرجياً (surjectif)؟",
      a: "عندما: \\(\\forall y \\in F,\\ \\exists x \\in E,\\ y = u(x)\\).\nأي كل عنصر من \\(F\\) له أصل على الأقل (au moins un antécédent).\nللهدم يكفي عنصر في \\(F\\) بلا أصل — مثال \\(x^2\\) والعدد \\(-1\\)."
    },
    {
      sec: "applications", tag: "Applications — Bijectivité",
      q: "متى يكون التطبيق تقابلاً (bijectif)؟",
      a: "إذا كان حقناً وسرجياً معاً: كل عنصر من \\(F\\) له أصل واحد بالضبط.\nوجود المعاكس \\(u^{-1}\\) مشروط بالتقابل — لا يُكتب \\(u^{-1}\\) قبل إثباته."
    },
    {
      sec: "applications", tag: "Applications — Composée",
      q: "كيف نقرأ \\(v \\circ u\\) وما معاكسه؟",
      a: "نقرأه من اليمين إلى اليسار: نطبّق \\(u\\) أولاً ثم \\(v\\).\nوعندما يكون الاثنان تقابلين: \\((v \\circ u)^{-1} = u^{-1} \\circ v^{-1}\\)\nقاعدة المشدّين: الترتيب ينعكس — كتابته بنفس الترتيب خطأ شهير."
    },
    {
      sec: "applications", tag: "Applications — Image réciproque",
      q: "ما هي \\(u^{-1}(B)\\) عندما \\(B \\subset F\\)؟ وهل تحتاج التقابل؟",
      a: "هي مجموعة الأصول: \\(u^{-1}(B) = \\{x \\in E \\mid u(x) \\in B\\}\\).\nمعرَّفة لكل تطبيق حتى لو لم يكن تقابلاً — لا تخلط بينها وبين التطبيق المعاكس \\(u^{-1}\\).\nوهي تحافظ على العمليات: اتحاد، تقاطع، ومتممة."
    },

    /* ---------- Relations (العلاقات) ---------- */
    {
      sec: "relations", tag: "Relations — Équivalence",
      q: "ما الخصائص الثلاث لعلاقة التكافؤ؟",
      a: "1) انعكاسية (réflexive): \\(x\\,R\\,x\\)\n2) تناظرية (symétrique): \\(x\\,R\\,y \\Rightarrow y\\,R\\,x\\)\n3) انتقالية (transitive): \\((x\\,R\\,y\\ \\text{et}\\ y\\,R\\,z) \\Rightarrow x\\,R\\,z\\)"
    },
    {
      sec: "relations", tag: "Relations — Ordre",
      q: "ما الفرق بين علاقة الترتيب وعلاقة التكافؤ؟",
      a: "الفرق كلمة واحدة: التناظرية استُبدلت باللامتناظرة (antisymétrique):\n\\((x\\,R\\,y\\ \\text{et}\\ y\\,R\\,x) \\Rightarrow x = y\\).\nترتيب كلي إذا كان كل عنصرين قابلين للمقارنة، وإلا فهو جزئي (مثل الاحتواء على \\(\\mathcal{P}(E)\\))."
    },
    {
      sec: "relations", tag: "Relations — Congruence",
      q: "ما التطابق بالنسبة إلى n (congruence modulo n)؟",
      a: "\\(x \\equiv y\\ [n] \\Leftrightarrow n\\) يقسم \\(x - y\\) أي \\(\\exists k \\in \\mathbb{Z},\\ x - y = kn\\).\nهي علاقة تكافؤ على \\(\\mathbb{Z}\\) — وأصنافها بالعدد \\(n\\).\nحيل الإثبات: المتابكية بـ \\(k=0\\)، التناظرية بـ \\(-k\\)، الانتقالية بالجمع."
    },
    {
      sec: "relations", tag: "Relations — Classes",
      q: "ما هو صنف العنصر \\(\\mathrm{cl}(x)\\)؟ ومتى يتساوى صنفان؟",
      a: "\\(\\mathrm{cl}(x) = \\{y \\in E \\mid x\\,R\\,y\\}\\): كل من يشبه \\(x\\).\nثلاث صيغ مكافئة: \\(x\\,R\\,y\\) ⇔ \\(y \\in \\mathrm{cl}(x)\\) ⇔ \\(\\mathrm{cl}(x) = \\mathrm{cl}(y)\\).\nولتساوي صنفين يكفي أن يشتركا في عنصر واحد."
    },
    {
      sec: "relations", tag: "Relations — Partition",
      q: "ما علاقة أصناف التكافؤ بالتقسيم (partition)؟",
      a: "نظرية مركزية: أصناف علاقة التكافؤ تشكل تقسيماً للمجموعة.\nوالتقسيم: أجزاء غير فارغة، متباينة اثنين اثنين، واتحادها كل المجموعة.\nكل عنصر في صندوق واحد بالضبط — لا فائض ولا تداخل."
    },

  ],
};
