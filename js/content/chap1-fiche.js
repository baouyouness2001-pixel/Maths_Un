/* ==========================================================================
   content/chap1-fiche.js — فشيت مراجعة الشابتر 1 = ملخص الشابتر (الخطوة 4)
   Chapitre 1 — Logique — Ensembles — Applications — Relations
   --------------------------------------------------------------------------
   هذه الصفحة هي «ملخص الشابتر 1» الذي يفتح من زر الملخص في البطاقة،
   وهي قابلة للطباعة كملف PDF نظيف من زر «حفظ PDF (طباعة)».
   كل بند منقول من محتوى الدرس الموجود في الموقع نفسه (الفقرات الخمس).
   الشكل: { chap, titleFr, titleAr, groups: [ { sec, fr, ar, items:[{t,fr,ar}] } ] }
   ========================================================================== */

window.FICHE_CONTENT = {
  chap: "chap1",

  titleFr: "Fiche de révision — Chapitre 1",
  titleAr: "ملخص الشابتر الأول: المنطق، المجموعات، التطبيقات والعلاقات",

  groups: [

    /* ================= 1. Logique ================= */
    {
      sec: "raisonnement",
      fr: "1. Logique — Raisonnement",
      ar: "المنطق والاستدلال",
      items: [
        {
          t: "definition",
          fr: "<b>Implication.</b> \\(P \\Rightarrow Q\\) est l'abréviation de \\((\\text{NON } P)\\ \\text{OU}\\ Q\\). Si \\(P\\) est vraie, alors \\(Q\\) doit être vraie ; si \\(P\\) est fausse, l'implication est vraie automatiquement.",
          ar: "الاستلزام: إذا كان \\(P\\) صحيحاً فيجب أن يكون \\(Q\\) صحيحاً؛ وإذا كان \\(P\\) خاطئاً فالاستلزام صحيح تلقائياً."
        },
        {
          t: "definition",
          fr: "<b>Négation d'une implication.</b> La négation de \\(P \\Rightarrow Q\\) est : \\(P\\ \\text{ET}\\ (\\text{NON } Q)\\). Et : la négation de « \\(\\forall x, P(x) \\Rightarrow Q(x)\\) » est « \\(\\exists x, P(x)\\ \\text{ET}\\ (\\text{NON } Q(x))\\) ».",
          ar: "نفي الاستلزام: \\(P\\) صحيحة و \\(Q\\) خاطئة. نفي «لكل…يستلزم» = يوجد مثال فيه الأول صحيح والثاني خاطئ."
        },
        {
          t: "definition",
          fr: "<b>Équivalence.</b> \\(P \\Leftrightarrow Q\\) est l'abréviation de \\((P \\Rightarrow Q)\\ \\text{ET}\\ (Q \\Rightarrow P)\\). Pour la démontrer : prouver les deux implications séparément.",
          ar: "التكافؤ اتجاهان: يجب إثبات الاتجاهين كل واحد على حدة — اتجاه واحد لا يكفي أبداً."
        },
        {
          t: "proposition",
          fr: "<b>Contraposée.</b> \\((\\text{NON } Q) \\Rightarrow (\\text{NON } P)\\) est la contraposée de \\(P \\Rightarrow Q\\), et : \\(P \\Rightarrow Q\\) est vraie si, et seulement si, sa contraposée est vraie. La réciproque \\(Q \\Rightarrow P\\) n'est pas équivalente à l'implication.",
          ar: "المتضادة تكافئ الأصل دائماً (أساس طريقة التضاد). أما العكس فلا يكافئه — لا تخلط بينهما."
        },
        {
          t: "astuce",
          fr: "Négations à mémoriser : « \\(\\forall\\) » ← « \\(\\exists\\) » et « \\(\\exists\\) » ← « \\(\\forall\\) » ; en niant, « ET » devient « OU » et « OU » devient « ET ».",
          ar: "احفظ: نفي «لكل» = «يوجد» ونفي «يوجد» = «لكل»، وفي النفي يتبادل «و» و«أو»."
        },
      ],
    },

    /* ================= 2. Ensembles ================= */
    {
      sec: "ensembles",
      fr: "2. Ensembles — Opérations",
      ar: "المجموعات والعمليات عليها",
      items: [
        {
          t: "definition",
          fr: "<b>Inclusion et égalité.</b> \\(F \\subset E \\Leftrightarrow \\forall x \\in F,\\ x \\in E\\). Et : \\(E = F \\Leftrightarrow (E \\subset F\\ \\text{ET}\\ F \\subset E)\\) (double inclusion).",
          ar: "الاحتواء: كل عنصر من \\(F\\) في \\(E\\). والمساواة تُثبت بالتضمين المزدوج دائماً."
        },
        {
          t: "definition",
          fr: "<b>Réunion et intersection.</b> \\(x \\in E \\cup F \\Leftrightarrow x \\in E\\ \\text{OU}\\ x \\in F\\) ; \\(x \\in E \\cap F \\Leftrightarrow x \\in E\\ \\text{ET}\\ x \\in F\\). E et F sont disjoints si \\(E \\cap F = \\varnothing\\).",
          ar: "«union» تُترجم بـ«أو» و«inter» تُترجم بـ«و» — هذا الربط مفتاح كل تمارين الفقرة."
        },
        {
          t: "proposition",
          fr: "<b>Distributivité.</b> \\(A \\cap (B \\cup C) = (A \\cap B) \\cup (A \\cap C)\\) et \\(A \\cup (B \\cap C) = (A \\cup B) \\cap (A \\cup C)\\).",
          ar: "التوزيع في الاتجاهين: التقاطع على الاتحاد، والاتحاد على التقاطع."
        },
        {
          t: "definition",
          fr: "<b>Différence et complémentaire.</b> \\(x \\in E \\setminus F \\Leftrightarrow x \\in E\\ \\text{ET}\\ x \\notin F\\). Si \\(F \\subset E\\) : \\(E \\setminus F = \\complement_E F\\), avec \\(\\complement_E(\\complement_E F) = F\\) et \\(E \\setminus F = E \\cap \\complement_E F\\).",
          ar: "الفارق = في E وليس في F. المتممة تُذكر فقط عندما \\(F\\subset E\\)، ومتممة المتممة ترجع للأصل."
        },
        {
          t: "definition",
          fr: "<b>Ensemble des parties.</b> \\(\\mathcal{P}(E) = \\{F \\mid F \\subset E\\}\\), donc \\(F \\in \\mathcal{P}(E) \\Leftrightarrow F \\subset E\\). Exemple : \\(\\mathcal{P}(\\{1,2\\}) = \\{\\varnothing, \\{1\\}, \\{2\\}, \\{1,2\\}\\}\\).",
          ar: "مجموعة الأجزاء: أن تكون \\(F\\) عنصراً فيها تعني أن \\(F\\) مجموعة داخل \\(E\\). للعد لا ننسى: فارغة، أحادية، ثم الكاملة."
        },
        {
          t: "attention",
          fr: "Ne pas confondre l'élément \\(x\\) et le singleton \\(\\{x\\}\\), ni l'appartenance « \\(\\in\\) » et l'inclusion « \\(\\subset\\) ».",
          ar: "الخطأ الشائع: الخلط بين العنصر والأحادية، وبين الانتماء والاحتواء."
        },
      ],
    },

    /* ================= 3. Démonstrations ================= */
    {
      sec: "demonstrations",
      fr: "3. Grands types de démonstrations",
      ar: "الأنواع الكبرى للبراهين",
      items: [
        {
          t: "methode",
          fr: "<b>Par contraposée.</b> Pour prouver \\(P \\Rightarrow Q\\), on prouve \\((\\text{NON } Q) \\Rightarrow (\\text{NON } P)\\) quand elle est plus simple. Exemple : « \\(n^2\\) impair \\(\\Rightarrow\\) n impair » se prouve en supposant n pair.",
          ar: "التضاد: عندما يكون نفي الفرضية أسهل. اكتب دائماً جملة «نفترض أنّ…» ثم «إذن…»."
        },
        {
          t: "methode",
          fr: "<b>Par l'absurde.</b> On suppose (NON P) et on exhibe une contradiction \\(Q\\ \\text{ET}\\ (\\text{NON } Q)\\). Exemples classiques : \\(\\sqrt{3} \\notin \\mathbb{Q}\\), infinité des nombres premiers.",
          ar: "الخلف: افترض عكس المطلوب حتى تظهر نتيجة تناقضها مع نفسها، فسقط الفرضية وصحّ المطلوب."
        },
        {
          t: "methode",
          fr: "<b>Analyse-synthèse.</b> Analyse : restreindre les solutions possibles (« la solution, si elle existe, a forcément cette forme »). Synthèse : vérifier que chaque candidat obtenu est bien solution. Ne jamais sauter la synthèse !",
          ar: "التحليل يضيّق شكل الحل، والتركيب يتحقق منه — نسيان التحقق هو الخطأ القاتل."
        },
        {
          t: "theoreme",
          fr: "<b>Par récurrence.</b> Si \\(P(0)\\) est vraie (initialisation) et si \\(\\forall n,\\ P(n) \\Rightarrow P(n+1)\\) (hérédité), alors \\(P(n)\\) est vraie pour tout \\(n \\in \\mathbb{N}\\).",
          ar: "التراجع: تمهيد (الدرجة الأولى صحيحة) + توارث (الصحة تنتقل من الدرجة إلى تابعتها). لا تتخطَّ التمهيد أبداً."
        },
        {
          t: "astuce",
          fr: "Choisir la méthode : négation plus simple → contraposée ; « impossible » → absurde ; « trouver tous les… » → analyse-synthèse ; « pour tout n » → récurrence.",
          ar: "قاعدة الاختيار السريعة: نفي أسهل ← تضاد؛ استحالة ← خلف؛ تحديد كل الحلول ← تحليل وتركيب؛ لكل الأعداد ← تراجع."
        },
      ],
    },

    /* ================= 4. Applications ================= */
    {
      sec: "applications",
      fr: "4. Applications",
      ar: "التطبيقات",
      items: [
        {
          t: "definition",
          fr: "<b>Application.</b> \\(u \\subset E \\times F\\) telle que \\(\\forall x \\in E,\\ \\exists!\\, y \\in F,\\ y = u(x)\\). L'ensemble des applications de E dans F est noté \\(\\mathcal{F}(E,F)\\) ou \\(F^E\\).",
          ar: "التطبيق: لكل عنصر من المصدر صورة واحدة بالضبط — لا عنصر بلا صورة ولا عنصر بصورتين."
        },
        {
          t: "definition",
          fr: "<b>Injective :</b> \\(u(x_1) = u(x_2) \\Rightarrow x_1 = x_2\\) (au plus un antécédent). <b>Surjective :</b> \\(\\forall y \\in F,\\ \\exists x \\in E,\\ y = u(x)\\) (au moins un antécédent). <b>Bijection :</b> les deux à la fois (exactement un antécédent).",
          ar: "الثلاثية للحفظ: حقنة = على الأكثر أصل؛ سرجية = على الأقل أصل؛ تقابل = أصل واحد بالضبط."
        },
        {
          t: "methode",
          fr: "Pour prouver l'injectivité : partir de \\(u(x_1) = u(x_2)\\) et conclure \\(x_1 = x_2\\). Pour la nier : exhiber \\(x_1 \\neq x_2\\) avec \\(u(x_1) = u(x_2)\\). Pour nier la surjectivité : exhiber \\(y \\in F\\) sans antécédent.",
          ar: "للإثبات نبدأ من التعريف؛ وللهدم يكفي مثال مضاد واحد — النفي لا يحتاج برهاناً عاماً."
        },
        {
          t: "proposition",
          fr: "<b>Composée.</b> \\(v \\circ u\\) (lire de droite à gauche : u d'abord) hérite des propriétés : injectives ⟹ injective, surjectives ⟹ surjective, bijectives ⟹ bijective, et \\((v \\circ u)^{-1} = u^{-1} \\circ v^{-1}\\).",
          ar: "التركيب يرث الخصائص، ومعاكس المركب بالترتيب المعاكس (قاعدة المشدّين) — كتابته بنفس الترتيب خطأ شهير."
        },
        {
          t: "definition",
          fr: "<b>Réciproque.</b> Si u est bijective, \\(u^{-1}\\) associe à chaque \\(y\\) l'unique x tel que \\(y = u(x)\\), avec \\(u^{-1} \\circ u = \\mathrm{Id}_E\\) et \\(u \\circ u^{-1} = \\mathrm{Id}_F\\). Méthode : exhiber v avec les deux identités ⟹ u bijective et \\(u^{-1} = v\\).",
          ar: "المعاكس يلغي الأصل من الجهتين. طريقة ذكية: اقترح مرشحاً وتحقق من المعادلتين — تنجز التقابل ومعاكسه دفعة واحدة."
        },
        {
          t: "attention",
          fr: "\\(u^{-1}(B)\\) (image réciproque de la partie B) : \\(\\{x \\in E \\mid u(x) \\in B\\}\\), définie pour toute application u même non bijective. Elle respecte tout : \\(u^{-1}(B \\cup B') = u^{-1}(B) \\cup u^{-1}(B')\\), \\(u^{-1}(\\complement_F B) = \\complement_E u^{-1}(B)\\). Pour les images directes : \\(u(A \\cap A') \\subset u(A) \\cap u(A')\\) seulement.",
          ar: "أخطر لبس: الصورة العكسية لمجموعة موجودة دائماً، والتطبيق المعاكس يستوجب التقابل. الصور العكسية تحافظ على كل العمليات، أما المباشرة فالتقاطع فيها تضمين فقط."
        },
      ],
    },

    /* ================= 5. Relations binaires ================= */
    {
      sec: "relations",
      fr: "5. Relations binaires",
      ar: "العلاقات الثنائية",
      items: [
        {
          t: "definition",
          fr: "<b>Relation binaire.</b> Une partie de \\(E \\times E\\). \\(x\\,R\\,y\\) signifie que le couple \\((x,y)\\) appartient à R.",
          ar: "العلاقة الثنائية = مجموعة أزواج، لا أكثر ولا أقل."
        },
        {
          t: "definition",
          fr: "<b>Équivalence :</b> réflexive (\\(x\\,R\\,x\\)) + symétrique (\\(x\\,R\\,y \\Rightarrow y\\,R\\,x\\)) + transitive (\\(x\\,R\\,y, y\\,R\\,z \\Rightarrow x\\,R\\,z\\)). <b>Ordre :</b> réflexive + antisymétrique (\\(x\\,R\\,y, y\\,R\\,x \\Rightarrow x = y\\)) + transitive.",
          ar: "الفرق الوحيد بين التعريفين: التناظرية أصبحت لامتناظرة. في الامتحان اكتب الخصائص الثلاث بثلاث فقرات بعناوين."
        },
        {
          t: "exemple",
          fr: "<b>Congruence modulo n :</b> \\(x \\equiv y\\ [n] \\Leftrightarrow \\exists k \\in \\mathbb{Z},\\ x - y = kn\\) — équivalence sur \\(\\mathbb{Z}\\). Réflexive (k = 0), symétrique (−k), transitive (addition).",
          ar: "التطابق: الفرق مضاعف لـ n. حيل الإثبات: صفر للمتابكية، الطرح للتناظر، الجمع للانتقال."
        },
        {
          t: "definition",
          fr: "<b>Classe d'équivalence.</b> \\(\\mathrm{cl}(x) = \\{y \\in E \\mid x\\,R\\,y\\}\\). On a : \\(x\\,R\\,y \\Leftrightarrow y \\in \\mathrm{cl}(x) \\Leftrightarrow \\mathrm{cl}(x) = \\mathrm{cl}(y)\\). Deux classes égales dès qu'elles ont un élément commun.",
          ar: "صنف العنصر = كل من يشبهه. لتساوي صنفين يكفي عنصر مشترك واحد ثم التناظر والانتقال."
        },
        {
          t: "theoreme",
          fr: "<b>Partition.</b> Les classes d'une relation d'équivalence forment une partition de E : parties non vides, disjointes deux à deux, de réunion E. Réciproquement, toute partition définit une équivalence.",
          ar: "النظرية المركزية: أصناف التكافؤ تصنّف المجموعة بلا فائض ولا تداخل — كل عنصر في صندوق واحد بالضبط."
        },
        {
          t: "exemple",
          fr: "<b>Ordre total / partiel.</b> R est un ordre total si tout couple est comparable (\\(\\le\\) sur \\(\\mathbb{R}\\)) ; sinon partiel (\\(\\subset\\) sur \\(\\mathcal{P}(E)\\), divisibilité sur \\(\\mathbb{N}\\)).",
          ar: "ترتيب كلي إذا كان كل عنصرين قابلين للمقارنة دائماً، وجزئي إذا وُجد زوج لا يقارن — مثل \\(\\{1\\}\\) و \\(\\{2\\}\\) للاحتواء."
        },
      ],
    },

  ],
};
