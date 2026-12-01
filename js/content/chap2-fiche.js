/* ==========================================================================
   content/chap2-fiche.js — فشيت مراجعة الشابتر 2 = ملخص الشابتر (من الـPDF)
   Chapitre 2 — Polynômes et fractions rationnelles (Jawad SALHI — 72 diapos)
   --------------------------------------------------------------------------
   كل بند هنا منقول من ملف الـPDF الرسمي للدرس (المصدر المرجعي)، بنفس
   بنية وأسلوب فشيت الشابتر 1: { sec, fr (محتوى بالفرنسية + KaTeX), ar (سطر شرح) }.
   الأنواع المستعملة هي نفسها المعروفة في fiche.js:
     definition · theoreme · proposition · methode · remarque · erreur · astuce · attention
   النتائج العددية المذكورة في الـPDF تم التحقق منها آلياً (QF1–QF14 في tests/mathkit.test.js
   + تحقق مباشر: divmod(X^5,(X^2+X+1)^2)=X-2، قابلية القسمة على (X-1)^2 لـ P=aX^{n+1}+bX^n+1،
   والتحليل X^5+1=(X+1)(X^2-2cos(pi/5)X+1)(X^2-2cos(3pi/5)X+1)).
   ========================================================================== */

window.FICHE_CONTENT = {
  chap: "chap2",

  titleFr: "Fiche de révision — Chapitre 2",
  titleAr: "ملخص الشابتر الثاني: المتعددات الحدودية والكسور النسبية",

  groups: [

    /* ================= 1. Polynômes à une indéterminée ================= */
    {
      sec: "polynomes",
      fr: "1. Polynômes à une indéterminée — construction, degrés, arithmétique",
      ar: "المتعددات الحدودية: البناء والدرجات والقسمة والحساب",
      items: [
        {
          t: "definition",
          fr: "<b>Polynôme.</b> Un polynôme à coefficients dans \\(K=\\mathbb{R}\\) ou \\(\\mathbb{C}\\) est une <b>suite presque nulle</b> \\((a_k)_{k\\in\\mathbb{N}}\\) ; \\(a_k\\) est le coefficient de degré \\(k\\). L'ensemble est noté \\(K[X]\\). Deux polynômes sont égaux si, et seulement si, ils ont les mêmes coefficients.",
          ar: "كثير الحدود متتالية تكاد منعدمة؛ والتساوي هو تساوي المعاملات واحد بواحد."
        },
        {
          t: "definition",
          fr: "<b>Degré.</b> Pour \\(P\\neq 0\\) : \\(\\deg(P)=\\max\\{k\\in\\mathbb{N}\\mid a_k\\neq 0\\}\\). Le coefficient \\(a_{\\deg P}\\) est le <b>coefficient dominant</b> \\(\\mathrm{dom}(P)\\) ; il vaut \\(1\\) ⟹ \\(P\\) est <b>unitaire</b>. Polynôme constant \\(=\\lambda\\) ; par convention \\(\\deg(0)=-\\infty\\).",
          ar: "درجة المنعدم بالاصطلاح \\(-\\infty\\)؛ والواحدي هو ما كان معامله المهيمن \\(1\\)."
        },
        {
          t: "definition",
          fr: "<b>Somme et produit.</b> \\((P+Q)_k=a_k+b_k\\) et \\((PQ)_k=\\sum_{i=0}^{k}a_i b_{k-i}\\). Le triplet \\((K[X],+,\\times)\\) est un anneau commutatif d'élément nul \\(0\\) et d'unité \\(1\\).",
          ar: "الجمع بالمعاملات، والضرب بالالتواء؛ و\\(K[X]\\) حلقة تبادلية عنصرها المحايد \\(1\\)."
        },
        {
          t: "theoreme",
          fr: "<b>Notation polynomiale.</b> On note \\(X=(0,1,0,\\dots)\\), d'où \\(X^0=1\\) et \\(X^k\\) a son \\(1\\) en position \\(k\\). Tout polynôme de degré \\(n\\) s'écrit de façon unique : \\(P=\\sum_{k=0}^{n}a_kX^k\\) (ou \\(\\sum_{k=0}^{+\\infty}a_kX^k\\), somme finie car la suite est presque nulle).",
          ar: "الترميز \\(P=\\sum a_kX^k\\) فريد لكل كثير حدود."
        },
        {
          t: "attention",
          fr: "<b>\\(X\\) n'est pas un nombre !</b> L'indéterminée \\(X\\) est une notation réservée (comme le \\(i\\) des complexes) : ne jamais écrire « on pose \\(X=\\dots\\) ». Un polynôme n'est pas une fonction : \\(P=3X^2+4X+1\\) n'est pas \\(x\\mapsto 3x^2+4x+1\\) (on peut évaluer \\(P\\) en \\(5\\), en une matrice, en \\(\\exp\\)…).",
          ar: "لا تخلط أبداً بين العلامة \\(X\\) والمجهول \\(x\\)، ولا بين كثير الحدود ودالته الحدية."
        },
        {
          t: "theoreme",
          fr: "<b>Degrés.</b> \\(\\deg(P+Q)\\le\\max\\{\\deg P,\\deg Q\\}\\), avec égalité si \\(\\deg P\\neq\\deg Q\\) ; \\(\\deg(PQ)=\\deg P+\\deg Q\\) ; pour \\(\\lambda\\neq0\\) : \\(\\deg(\\lambda P)=\\deg P\\).",
          ar: "درجة الجمع لا تتجاوز الأعظم (وتساويه إذا اختلف الدرجان)، ودرجة الضرب مجموع الدرجات دائماً."
        },
        {
          t: "theoreme",
          fr: "<b>Intégrité.</b> \\(K[X]\\) est intègre : \\(PQ=0\\Rightarrow P=0\\) ou \\(Q=0\\). Les simplifiables sont les polynômes non nuls. Les éléments inversibles de \\(K[X]\\) sont les polynômes constants non nuls (de degré \\(0\\)).",
          ar: "لا مقسومات معدومة في \\(K[X]\\)؛ والقابلة للعكس هي الثوابت غير المنعدمة فقط."
        },
        {
          t: "definition",
          fr: "<b>Composition et évaluation.</b> \\(P\\circ Q=\\sum_{k=0}^{n}a_kQ^k\\) ; si \\(\\deg Q\\ge1\\) alors \\(\\deg(P\\circ Q)=\\deg P\\times\\deg Q\\). Évaluation : \\(P(\\lambda)=\\sum_{k=0}^{n}a_k\\lambda^k\\) ; la fonction \\(\\tilde P:x\\mapsto P(x)\\) est la fonction polynomiale associée.",
          ar: "درجة التركيب جداء الدرجتين (بشرط \\(\\deg Q\\ge1\\))، والتقييم يعمل في \\(\\mathbb{R}\\) و\\(\\mathbb{C}\\) وما يتوسع إليهما."
        },
        {
          t: "definition",
          fr: "<b>Dérivation.</b> \\(P'=\\sum_{k=1}^{n}ka_kX^{k-1}\\) ; puis \\(P^{(n+1)}=(P^{(n)})'\\). Propriétés : \\((P+Q)^{(n)}=P^{(n)}+Q^{(n)}\\) ; \\((PQ)'=P'Q+PQ'\\) et Leibniz \\((PQ)^{(n)}=\\sum_{k=0}^{n}\\binom{n}{k}P^{(k)}Q^{(n-k)}\\) ; \\((P\\circ Q)'=Q'\\times(P'\\circ Q)\\) ; \\(\\deg P^{(n)}=\\deg P-n\\) si \\(n\\le\\deg P\\) (sinon \\(P^{(n)}=0\\)).",
          ar: "قاعدة لايبنتز للضرب وقاعدة السلسلة للتركيب — كما في الدوال."
        },
        {
          t: "proposition",
          fr: "<b>Formule de Taylor.</b> Pour tous \\(n\\in\\mathbb{N}\\), \\(P\\in K_n[X]\\) et \\(\\lambda\\in K\\) : \\(P(X)=\\sum_{k=0}^{n}\\dfrac{P^{(k)}(\\lambda)}{k!}(X-\\lambda)^k\\).",
          ar: "صيغة تايلور تعيد كتابة \\(P\\) في حوض \\((X-\\lambda)\\)."
        },
        {
          t: "definition",
          fr: "<b>Divisibilité.</b> \\(A\\mid B\\iff\\exists C\\in K[X],\\ B=AC\\). Si \\(A,B\\neq0\\) et \\(A\\mid B\\) alors \\(\\deg A\\le\\deg B\\). \\(A\\mid B\\) et \\(B\\mid A\\) ⟺ \\(A\\) et \\(B\\) sont <b>associés</b> : \\(A=\\lambda B\\), \\(\\lambda\\in K^*\\).",
          ar: "القسمة علاقة ترتيب على الوحددية؛ والأقران تختلف الواحد عن الآخر بثابت."
        },
        {
          t: "theoreme",
          fr: "<b>Division euclidienne.</b> Pour \\(B\\neq0\\), il existe un couple <b>unique</b> \\((Q,R)\\) tel que \\(A=BQ+R\\) et \\(\\deg R<\\deg B\\). Conséquences : \\(B\\mid A\\iff\\) le reste est nul ; et le reste de la division de \\(P\\) par \\(X-\\lambda\\) est \\(P(\\lambda)\\).",
          ar: "القسمة الإقليدية موجودة وفريدة؛ وبقية القسمة على \\((X-\\lambda)\\) هي \\(P(\\lambda)\\) — مفتاح حساب الجذور."
        },
        {
          t: "definition",
          fr: "<b>Arithmétique : PGCD, Bézout.</b> \\(A\\wedge B\\) : le PGCD <b>unitaire</b> (unique) ; ses diviseurs sont exactement les diviseurs communs à \\(A\\) et \\(B\\). Il existe \\(U,V\\) : \\(A\\wedge B=AU+BV\\) (relation de Bézout). \\(A\\) et \\(B\\) sont <b>premiers entre eux</b> si \\(A\\wedge B=1\\) (ex. : \\((X-a)\\wedge(X-b)=1\\iff a\\neq b\\)).",
          ar: "الأمس الأعظم المشترك الواحدي، وهوية بيزو، والأولوية بين المتحولين — بنفس منطق الأعداد الصحيحة."
        },
        {
          t: "theoreme",
          fr: "<b>Théorème de Gauss.</b> \\((A\\wedge B=1\\ \\text{et}\\ A\\mid BC)\\Rightarrow A\\mid C\\). Corollaires : \\(A\\wedge(BC)=1\\iff A\\wedge B=1\\) et \\(A\\wedge C=1\\) ; si \\(A\\wedge B=1\\) alors \\(A^n\\wedge B^m=1\\) pour tous \\(n,m\\in\\mathbb{N}\\).",
          ar: "غاوس أساس البرهانات التي «تنقل» القسمة عبر الحاصلين الأولىين بينهما."
        },
        {
          t: "definition",
          fr: "<b>Racines.</b> \\(\\lambda\\) est racine de \\(P\\) ⟺ \\((X-\\lambda)\\mid P\\). Si \\(a_1,\\dots,a_m\\) sont des racines deux à deux distinctes : \\((X-a_1)\\cdots(X-a_m)\\mid P\\). Tout \\(P\\neq0\\) admet <b>au plus \\(\\deg(P)\\) racines distinctes</b> ; seul le polynôme nul a une infinité de racines. Sur \\(K=\\mathbb{R}\\) ou \\(\\mathbb{C}\\) : \\(\\tilde P=\\tilde Q\\iff P=Q\\) (identification).",
          ar: "الجذر يقابل قابلية القسمة على \\((X-\\lambda)\\)؛ وعدد الجذور المميزة محدود بالدرجة."
        },
        {
          t: "definition",
          fr: "<b>Multiplicité d'une racine.</b> \\(m\\) = le plus grand entier tel que \\((X-\\lambda)^m\\mid P\\), caractérisé par : \\(P=(X-\\lambda)^mQ\\) avec \\(Q(\\lambda)\\neq0\\). Par les dérivées : \\(P^{(i)}(\\lambda)=0\\) pour \\(0\\le i<m\\) <b>mais</b> \\(P^{(m)}(\\lambda)\\neq0\\). Racine simple : \\(m=1\\), double : \\(m=2\\).",
          ar: "تعدد الجذر يُحسب بالمشتقات المتتالية عند \\(\\lambda\\) حتى أول مشتقة غير منعدمة."
        },
        {
          t: "theoreme",
          fr: "<b>Racines conjuguées.</b> Si \\(P\\in\\mathbb{R}[X]\\) et \\(\\lambda\\in\\mathbb{C}\\) est racine de multiplicité \\(n\\), alors \\(\\bar{\\lambda}\\) est aussi racine de \\(P\\) de multiplicité \\(n\\) : les racines de \\(P\\) dans \\(\\mathbb{C}\\setminus\\mathbb{R}\\) vont par paires conjuguées.",
          ar: "جذور كثير الحدود الحقيقي غير الحقيقية تأتي مقترنة وبنفس التعدد."
        },
        {
          t: "theoreme",
          fr: "<b>Factorisation « par les racines ».</b> Si \\(\\lambda_1,\\dots,\\lambda_r\\) sont les racines distinctes de \\(P\\neq0\\) de multiplicités \\(m_1,\\dots,m_r\\) : \\((X-\\lambda_1)^{m_1}\\cdots(X-\\lambda_r)^{m_r}\\mid P\\), donc \\(\\sum_{k=1}^{r}m_k\\le\\deg(P)\\). Un polynôme de degré \\(n\\) possède au plus \\(n\\) racines comptées avec multiplicité. Ex. : \\((X-1)(X+1)^2(X-2)^3\\) : 3 racines distinctes, 6 comptées.",
          ar: "مجموع التعددات لا يتجاوز الدرجة — لهذا يُعدّ الجذر بتعدده كسؤالين."
        },
        {
          t: "methode",
          fr: "<b>Prouver que \\((X-a)^m\\mid P\\).</b> Il suffit de prouver \\(P(a)=P'(a)=\\dots=P^{(m-1)}(a)=0\\). Exemple du cours : \\(P=aX^{n+1}+bX^n+1\\) est divisible par \\((X-1)^2\\iff\\begin{cases}a+b+1=0\\\\(n+1)a+nb=0\\end{cases}\\iff a=n\\ \\text{et}\\ b=-1-n\\).",
          ar: "ناشط الشرطين \\(P(1)=0\\) و\\(P'(1)=0\\) ثم نحل الجهاز."
        },
        {
          t: "theoreme",
          fr: "<b>d'Alembert-Gauss et polynômes scindés.</b> Tout polynôme non constant de \\(\\mathbb{C}[X]\\) admet au moins une racine dans \\(\\mathbb{C}\\) (\\(\\mathbb{C}\\) est algébriquement clos). Corollaire : \\(P=A\\prod_{k=1}^{n}(X-\\lambda_k)\\). \\(P\\) est <b>scindé sur \\(K\\)</b> s'il possède exactement \\(\\deg(P)\\) racines comptées avec multiplicité, i.e. \\(P=A\\prod_{k=1}^{r}(X-\\lambda_k)^{m_k}\\). Tout polynôme non constant de \\(\\mathbb{C}[X]\\) est scindé sur \\(\\mathbb{C}\\).",
          ar: "نظرية دارمبير-غاوس تجعل \\(\\mathbb{C}\\) غلفاً جبرياً، وكل عنصر غير ثابت فيها منشطر."
        },
      ],
    },

    /* ================= 2. Factorisation irréductible ================= */
    {
      sec: "factorisation",
      fr: "2. Factorisation irréductible sur \\(\\mathbb{R}\\) ou \\(\\mathbb{C}\\)",
      ar: "التحليل إلى عوامل لا تقبل التحليل",
      items: [
        {
          t: "definition",
          fr: "<b>Polynôme irréductible.</b> \\(P\\in K[X]\\) est irréductible sur \\(K\\) si \\(P\\) n'est <b>pas constant</b> et ses seuls diviseurs dans \\(K[X]\\) sont les constantes non nulles et les polynômes \\(\\lambda P\\) (\\(\\lambda\\in K^*\\)). Autrement dit : \\(P=AB\\Rightarrow\\deg A=0\\) ou \\(\\deg B=0\\).",
          ar: "غير قابل للتحليل إلا بثابت أو بمقرون له — مثل الأعداد الأولية في \\(\\mathbb{Z}\\)."
        },
        {
          t: "proposition",
          fr: "<b>Irréductibles de \\(\\mathbb{C}[X]\\) et de \\(\\mathbb{R}[X]\\).</b> Sur \\(\\mathbb{C}\\) : les polynômes de degré 1. Sur \\(\\mathbb{R}\\) : les polynômes de degré 1, et les polynômes de degré 2 à discriminant strictement négatif (sans racine réelle).",
          ar: "على \\(\\mathbb{C}\\) لا شيء سوى الدرجات الأولى؛ وعلى \\(\\mathbb{R}\\) تضاف ثنائيات الدرجة التي بلا جذور حقيقية."
        },
        {
          t: "theoreme",
          fr: "<b>Existence et unicité.</b> Tout polynôme non constant \\(P\\) s'écrit \\(P=A\\prod_{k=1}^{r}P_k^{m_k}\\) où \\(A\\in K^*\\) et les \\(P_k\\) sont unitaires, deux à deux distincts et irréductibles. Cette décomposition est unique à l'ordre près des facteurs.",
          ar: "تحليل فريد — هو النسخة الحدية من المبرهنة الأساسية الحسابية."
        },
        {
          t: "theoreme",
          fr: "<b>Forme sur \\(\\mathbb{R}[X]\\).</b> Tout \\(P\\in\\mathbb{R}[X]\\) non constant s'écrit \\(P=A\\prod_{k=1}^{r}(X-a_k)^{n_k}\\prod_{k=1}^{s}(X^2+b_kX+c_k)^{m_k}\\) avec \\(b_k^2-4c_k<0\\) pour tout \\(k\\) — décomposition unique à l'ordre près.",
          ar: "على \\(\\mathbb{R}\\) تتجمع الأزواج المترافقة في معاملات من الدرجة الثانية ذات مميز سالب."
        },
        {
          t: "exemple",
          fr: "<b>Racines \\(n\\)-ièmes de l'unité.</b> \\(X^n-1\\) est unitaire et admet \\(n\\) racines simples \\(z_k=e^{\\frac{2ik\\pi}{n}}\\) : \\(X^n-1=\\prod_{k=0}^{n-1}\\left(X-e^{\\frac{2ik\\pi}{n}}\\right)\\). En simplifiant par \\(X-1\\) : \\(X^{n-1}+\\dots+X+1=\\prod_{k=1}^{n-1}\\left(X-e^{\\frac{2ik\\pi}{n}}\\right)\\).",
          ar: "جذور الواحد \\(n\\) عدداً وبسيطة، وتعطي تحليلات جاهزة بالتعويض."
        },
        {
          t: "methode",
          fr: "<b>Factoriser dans \\(\\mathbb{R}[X]\\) en passant par \\(\\mathbb{C}[X]\\).</b> Regrouper les racines conjuguées : \\((X-b)(X-\\bar b)=X^2-2\\mathrm{Re}(b)X+|b|^2\\in\\mathbb{R}[X]\\). Repère utile : \\(e^{it}\\) et \\(e^{it'}\\) sont conjugués \\(\\iff\\exists k\\in\\mathbb{Z},\\ t+t'=2k\\pi\\).",
          ar: "الخطة: نحلل على \\(\\mathbb{C}\\) ثم نجمع كل جذر مع مرافقه زوجاً زوجاً."
        },
        {
          t: "exemple",
          fr: "<b>Exemple du cours.</b> \\(X^5+1=\\left(X-e^{\\frac{i\\pi}{5}}\\right)\\left(X-e^{\\frac{3i\\pi}{5}}\\right)(X+1)\\left(X-e^{\\frac{7i\\pi}{5}}\\right)\\left(X-e^{\\frac{9i\\pi}{5}}\\right)\\), d'où après regroupement : \\(X^5+1=(X+1)\\left(X^2-2X\\cos\\frac{\\pi}{5}+1\\right)\\left(X^2-2X\\cos\\frac{3\\pi}{5}+1\\right)\\).",
          ar: "مثال \\(X^5+1\\) الكامل من الدرس — النتيجة معروفة ومتحقق منها آلياً."
        },
      ],
    },

    /* ================= 3. Fractions rationnelles ================= */
    {
      sec: "fractions",
      fr: "3. Fractions rationnelles — \\(K(X)\\), pôles, éléments simples",
      ar: "الكسور النسبية: البناء والأقطاب وتحليل العناصر البسيطة",
      items: [
        {
          t: "definition",
          fr: "<b>Le corps \\(K(X)\\).</b> Une fraction rationnelle est une classe du couple \\((P,Q)\\) (\\(Q\\neq0\\)) pour la relation \\((P,Q)R(P_1,Q_1)\\iff PQ_1=P_1Q\\) ; on écrit \\(F=\\frac{P}{Q}\\) (\\(P\\) : numérateur, \\(Q\\) : dénominateur). Addition et multiplication comme pour les quotients d'un anneau intègre.",
          ar: "\\(K(X)\\) هو حقل الكسور المبني على الحلقة \\(K[X]\\) — بنفس بناء \\(\\mathbb{Q}\\) فوق \\(\\mathbb{Z}\\)."
        },
        {
          t: "definition",
          fr: "<b>Forme irréductible.</b> \\(F=\\frac{P}{Q}\\) avec \\(P\\wedge Q=1\\). Elle existe toujours et est unique à multiplication près par des scalaires non nuls.",
          ar: "النمط غير القابل للاختزال فريد حتى ثابت — وبه وحده نقرأ خواص الكسر."
        },
        {
          t: "definition",
          fr: "<b>Racines et pôles.</b> Dans la forme irréductible \\(F=\\frac{P}{Q}\\) : les <b>racines</b> de \\(F\\) sont les racines de \\(P\\), les <b>pôles</b> de \\(F\\) sont les racines de \\(Q\\) ; l'ordre de multiplicité est celui dans \\(P\\) ou \\(Q\\). Un même \\(a\\) ne peut jamais être racine et pôle à la fois.",
          ar: "الجذور من البسط والأقطاب من المقام — وفي النمط غير القابل للاختزال لا يلتقيان أبداً."
        },
        {
          t: "attention",
          fr: "<b>Attention aux écritures réductibles.</b> Les racines et pôles se lisent uniquement sur une forme irréductible. Exemple du cours : \\(F=\\dfrac{X^3-1}{X^2-1}=\\dfrac{X^2+X+1}{X+1}\\) : le nombre \\(1\\) n'est <b>ni racine ni pôle</b> de \\(F\\), malgré les apparences.",
          ar: "احترس: \\(1\\) ليس جذراً ولا قطباً للكسر \\(\\frac{X^3-1}{X^2-1}\\) بعد الاختزال."
        },
        {
          t: "definition",
          fr: "<b>Fonction rationnelle.</b> Si \\(A\\) est l'ensemble des pôles de \\(F=\\frac{P}{Q}\\), on définit \\(F(\\alpha)=\\dfrac{P(\\alpha)}{Q(\\alpha)}\\) pour tout \\(\\alpha\\in K\\setminus A\\) ; \\(x\\mapsto F(x)\\) est la fonction rationnelle associée à \\(F\\).",
          ar: "الدالة النسبية معرفة على \\(K\\) خارج مجموعة الأقطاب."
        },
        {
          t: "proposition",
          fr: "<b>Partie entière.</b> Toute fraction rationnelle \\(F\\) s'écrit de façon unique \\(F=E+\\dfrac{R}{Q}\\) avec \\(\\deg(R)<\\deg(Q)\\) ; \\(E\\) est le <b>quotient</b> de la division euclidienne du numérateur par le dénominateur. Si \\(\\deg(F)<0\\) alors \\(E=0\\). Exemple du cours : la partie entière de \\(\\dfrac{X^5}{(X^2+X+1)^2}\\) est \\(X-2\\).",
          ar: "الجزء الصحيح هو خارج قسمة البسط على المقام — وفريد دوماً."
        },
        {
          t: "theoreme",
          fr: "<b>Décomposition en éléments simples sur \\(\\mathbb{C}\\).</b> Si les pôles de \\(F\\) sont \\(a_1,\\dots,a_n\\) d'ordres \\(r_1,\\dots,r_n\\) : \\(F=E+\\displaystyle\\sum_{i=1}^{n}\\sum_{j=1}^{r_i}\\dfrac{\\lambda_{i,j}}{(X-a_i)^j}\\) — la somme des termes d'indice \\(i\\) est la <b>partie polaire</b> associée au pôle \\(a_i\\). Décomposition unique.",
          ar: "على \\(\\mathbb{C}\\): جزء صحيح + أجزاء قطبية \\(\\frac{\\lambda}{(X-a)^j}\\) لكل قطب وتعدد."
        },
        {
          t: "theoreme",
          fr: "<b>Décomposition en éléments simples sur \\(\\mathbb{R}\\).</b> \\(F=E+\\displaystyle\\sum_{i=1}^{r}\\sum_{k=1}^{n_i}\\dfrac{\\lambda_{i,k}}{(X-a_i)^k}+\\displaystyle\\sum_{j=1}^{s}\\sum_{k=1}^{m_j}\\dfrac{u_{j,k}X+v_{j,k}}{(X^2+b_jX+c_j)^k}\\). Éléments de <b>1ʳᵉ espèce</b> \\(\\dfrac{\\lambda}{(X-a)^k}\\) et de <b>2ᵉ espèce</b> \\(\\dfrac{uX+v}{(X^2+bX+c)^k}\\) (\\(b^2-4c<0\\)). Quand les pôles non réels sont simples : regrouper les parties polaires conjuguées de la décomposition sur \\(\\mathbb{C}\\).",
          ar: "على \\(\\mathbb{R}\\) نضيف عناصر من النوع الثاني للقطب المترافق المركب — أو نجمع المترافقتين من تحليل \\(\\mathbb{C}\\)."
        },
        {
          t: "exemple",
          fr: "<b>Exemple complet du cours.</b> \\(F=\\dfrac{1}{(X^2+1)(X^2+X+1)}\\) : pôles \\(i,-i,j,j^2\\) simples ; on trouve \\(\\alpha=-\\dfrac{1}{2}\\) (en \\(i\\)) et \\(\\beta=\\dfrac{1-j}{3}\\) (en \\(j\\)), d'où sur \\(\\mathbb{R}\\) : \\(F=-\\dfrac{X}{X^2+1}+\\dfrac{X+1}{X^2+X+1}\\).",
          ar: "المثال الكامل من الدرس (الشرائح 64 إلى 67) — النتيجة متحقق منها آلياً في حزمة الاختبارات."
        },
      ],
    },

    /* ================= 4. Annexe — Racines n-ièmes et nombre j ================= */
    {
      sec: "annexe",
      fr: "4. Annexe — Racines \\(n\\)-ièmes et nombre \\(j\\)",
      ar: "ملحق: الجذور ن-ية والعدد \\(j\\)",
      items: [
        {
          t: "definition",
          fr: "<b>Racine \\(n\\)-ième.</b> Pour \\(z\\in\\mathbb{C}\\) et \\(n\\in\\mathbb{N}^*\\) : \\(\\zeta\\) est une racine \\(n\\)-ième de \\(z\\) si \\(z=\\zeta^n\\). Les racines \\(n\\)-ièmes de \\(1\\) s'appellent racines \\(n\\)-ièmes de l'unité et forment l'ensemble \\(U_n\\).",
          ar: "الجذر \\(n\\) لعدد \\(z\\) هو كل عدد \\(\\zeta\\) تحققه \\(\\zeta^n=z\\)."
        },
        {
          t: "theoreme",
          fr: "<b>Description de \\(U_n\\).</b> Pour tout \\(n\\in\\mathbb{N}^*\\) : \\(U_n=\\left\\{e^{\\frac{2ik\\pi}{n}}\\ \\middle|\\ k\\in\\{0,1,\\dots,n-1\\}\\right\\}\\) — exactement \\(n\\) racines simples, régulièrement espacées sur le cercle unité.",
          ar: "جذور الواحد \\(n\\) عدداً، موزعة بانتظام على دائرة الواحد."
        },
        {
          t: "definition",
          fr: "<b>Le nombre \\(j\\).</b> On pose \\(j=e^{\\frac{2i\\pi}{3}}=-\\dfrac{1}{2}+i\\dfrac{\\sqrt3}{2}\\). Alors : \\(j^3=1\\), \\(\\bar j=j^2\\), \\(1+j+j^2=0\\), et pour tout \\(z\\in\\mathbb{C}\\) : \\(z^2+z+1=(z-j)(z-\\bar j)\\).",
          ar: "العدد \\(j\\) هو مفتاح تحليل \\(X^2+X+1\\) وجذوره المركبة."
        },
        {
          t: "theoreme",
          fr: "<b>Racines \\(n\\)-ièmes générales.</b> La seule racine \\(n\\)-ième de \\(0\\) est \\(0\\). Pour \\(z=re^{i\\theta}\\in\\mathbb{C}^*\\) (\\(r>0\\)) : \\(z\\) possède exactement \\(n\\) racines \\(n\\)-ièmes : \\(\\sqrt[n]{r}\\,e^{i\\left(\\frac{\\theta}{n}+\\frac{2k\\pi}{n}\\right)}\\), \\(k\\in\\{0,1,\\dots,n-1\\}\\).",
          ar: "كل عدد مركب غير منعدم له بالضبط \\(n\\) جذر \\(n\\) تختلف منها \\(\\frac{2\\pi}{n}\\)."
        },
      ],
    },

  ],
};
