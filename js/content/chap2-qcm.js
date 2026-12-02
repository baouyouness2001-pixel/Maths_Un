/* ==========================================================================
   content/chap2-qcm.js — أسئلة اختبار QCM للشابتر 2
   Chapitre 2 — Polynômes et fractions rationnelles
   --------------------------------------------------------------------------
   كل سؤال مُشتق من الدرس (الشرائح) ومن الملخص، وكل نتيجة رقمية في الأسئلة
   تم التحقق منها آلياً (scripts/verify_chap2_facts.py — 46/46 OK).
   الشكل: { sec, q, choices: [...], correct: فهرس الجواب الصحيح, why: الشرح }
   المراجع: «ش N» = شريحة رقم N في الدرس (N/72) — «§X.Y» = القسم في الملخص.
   ========================================================================== */

window.QCM_CONTENT = {
  chap: "chap2",

  questions: [

    /* ---------- كثيرات الحدود: البناء والدرجة ---------- */
    {
      sec: "polynomes",
      q: "Par convention, le degré du polynôme nul \\(0\\) est :",
      choices: ["\\(0\\)", "\\(-\\infty\\)", "\\(1\\)"],
      correct: 1,
      why: "الاتفاق في الدرس: \\(\\deg(0) = -\\infty\\) — وهذا يضمن بقاء قواعد الدرجة صحيحة (مثل \\(\\deg(PQ)=\\deg P+\\deg Q\\)) حتى مع المعدومة. (المرجع: الدرس ش 4 · الملخص §1.2)"
    },
    {
      sec: "polynomes",
      q: "Soient \\(P = 2X^3 + 5X - 1\\) et \\(Q = -2X^3 + X^2\\). Alors \\(\\deg(P+Q)\\) vaut :",
      choices: ["\\(3\\)", "\\(2\\)", "\\(6\\)"],
      correct: 1,
      why: "\\(P+Q = X^2+5X-1\\): الحدان المسيطران \\(2X^3\\) و\\(-2X^3\\) أُلْغيا، فانخفضت الدرجة إلى \\(2\\) رغم أن \\(\\max\\{\\deg P, \\deg Q\\} = 3\\). المساواة \\(\\deg(P+Q)=\\max\\) ليست دائماً: هي مضمونة فقط عندما تختلف الدرجتان. (المرجع: الدرس ش 10 · الملخص §1.2 مثال)"
    },
    {
      sec: "polynomes",
      q: "Les éléments inversibles (pour la multiplication) de \\(K[X]\\) sont :",
      choices: [
        "tous les polynômes non nuls",
        "les polynômes unitaires",
        "les constantes non nulles uniquement (degré 0)",
      ],
      correct: 2,
      why: "لو وُجد \\(Q\\) بحيث \\(XQ = 1\\) لكان \\(\\deg(XQ) = \\deg Q + 1 \\geq 1\\) بينما \\(\\deg 1 = 0\\) — تناقض. فالقابلة للعكس هي الثوابت غير المعدومة فقط، ولهذا \\(K[X]\\) ليس جسماً. (المرجع: الدرس ش 11 · الملخص §1.3)"
    },
    {
      sec: "polynomes",
      q: "Si \\(\\deg P = 2\\) et \\(\\deg Q = 3\\) avec \\(\\deg Q \\geq 1\\), alors \\(\\deg(P \\circ Q)\\) vaut :",
      choices: ["\\(5\\)", "\\(6\\)", "\\(8\\)"],
      correct: 1,
      why: "درجة التركيب جداء الدرجتين: \\(\\deg(P \\circ Q) = \\deg P \\times \\deg Q = 2 \\times 3 = 6\\) (بشرط \\(\\deg Q \\geq 1\\)). مثال الدرس: \\(P = X^2+1\\)، \\(Q = X^3\\) يعطي \\(P \\circ Q = X^6+1\\). (المرجع: الدرس ش 12 · الملخص §1.4)"
    },

    /* ---------- القسمة الإقليدية ---------- */
    {
      sec: "polynomes",
      q: "Le reste de la division euclidienne de \\(A = 3X^3 + 5X^2 - 2X + 1\\) par \\(X - 1\\) est :",
      choices: ["\\(7\\)", "\\(5\\)", "\\(-4\\)"],
      correct: 0,
      why: "لا حاجة لأي قسمة: باقي القسمة على \\(X-\\lambda\\) هو \\(P(\\lambda)\\). هنا \\(A(1) = 3+5-2+1 = 7\\). (المرجع: الدرس ش 20 · الملخص §1.9 تمرين 1)"
    },
    {
      sec: "polynomes",
      q: "Dans la division euclidienne de \\(A = 2X^3 + X + 1\\) par \\(B = X^2 + 1\\), on trouve :",
      choices: [
        "\\(Q = 2X\\) et \\(R = -X + 1\\)",
        "\\(Q = 2X + 1\\) et \\(R = 0\\)",
        "\\(Q = X^2\\) et \\(R = X\\)",
      ],
      correct: 0,
      why: "بخطوتين: \\(2X^3+X+1 - 2X(X^2+1) = -X+1\\)، ولأن \\(\\deg(-X+1) = 1 < 2 = \\deg B\\) نتوقف: \\(A = (X^2+1)\\cdot 2X + (-X+1)\\). الشرط \\(\\deg R < \\deg B\\) هو لحظة التوقف. (المرجع: الدرس ش 19 · الملخص §1.9 مثال خطوة بخطوة)"
    },

    /* ---------- الأرتمنتيك: PGCD، بيزو، غاوس ---------- */
    {
      sec: "polynomes",
      q: "À propos du PGCD de polynômes \\(A, B\\) (non tous les deux nuls), quelle affirmation est correcte ?",
      choices: [
        "tous les PGCD sont rigoureusement égaux sans aucune convention supplémentaire",
        "tous les PGCD sont associés entre eux, et un seul d'entre eux est unitaire, noté \\(A \\wedge B\\)",
        "le PGCD est toujours unique et unitaire sans définition particulière",
      ],
      correct: 1,
      why: "الـPGCD هو قاسم مشترك بدرجة قصوى، وهو غير وحيد ككثيرة: كل النسخ مرتبطة (نسخ بعضها بثابت غير معدوم)، لذا نختار الوحيدة وحيدة القياس ونسماها \\(A \\wedge B\\). (المرجع: الدرس ش 21-22 · الملخص §1.10)"
    },
    {
      sec: "polynomes",
      q: "Pour les polynômes \\(X - a\\) et \\(X - b\\) (où \\(a, b \\in K\\)), on a \\((X-a) \\wedge (X-b) = 1\\) si et seulement si :",
      choices: ["\\(a = b\\)", "\\(a \\neq b\\)", "\\(a = -b\\)"],
      correct: 1,
      why: "إذا كان \\(a = b\\) فالمقسوم المشترك الأعظم هو \\(X-a \\neq 1\\). وإذا كان \\(a \\neq b\\) فأي قاسم مشترك \\(D\\) يقسم الفرق \\((X-b)-(X-a) = a-b \\neq 0\\) فيكون ثابتاً غير معدوم، أي \\(A \\wedge B = 1\\). (المرجع: الدرس ش 23 · الملخص §1.10)"
    },

    /* ---------- الجذور والتعّدد ---------- */
    {
      sec: "polynomes",
      q: "Le nombre \\(\\lambda \\in K\\) est racine du polynôme \\(P \\in K[X]\\) si et seulement si :",
      choices: [
        "\\(X - \\lambda\\) divise \\(P\\)",
        "\\(\\deg P = \\deg(X-\\lambda)\\)",
        "\\(P\\) est unitaire",
      ],
      correct: 0,
      why: "قسمة \\(P\\) على \\(X-\\lambda\\) تعطي \\(P = (X-\\lambda)Q + P(\\lambda)\\)، والباقي معدوم إذا وفقط إذا كان \\(P(\\lambda) = 0\\). هذه هي التكافؤة المركزية بين الجذور والقسمية. (المرجع: الدرس ش 28 · الملخص §1.11)"
    },
    {
      sec: "polynomes",
      q: "Le polynôme \\(P = (X-1)(X+1)^2(X-2)^3\\) possède :",
      choices: [
        "3 racines distinctes et 6 racines comptées avec multiplicité",
        "6 racines distinctes et 3 racines comptées avec multiplicité",
        "5 racines distinctes et 5 racines comptées avec multiplicité",
      ],
      correct: 0,
      why: "الجذور المميزة هي \\(-1, 1, 2\\) (ثلاثة)، ومعدّة مع التعّدد: \\(1\\) مرة و\\(-1\\) مرتين و\\(2\\) ثلاث مرات = \\(6\\). انتبه لألا تخلط بين العدّين. (المرجع: الدرس ش 39 · الملخص §1.12 مثال الدرس)"
    },
    {
      sec: "polynomes",
      q: "La multiplicité de la racine \\(1\\) dans \\(P = X^3 - 3X + 2\\) est :",
      choices: ["\\(1\\) (simple)", "\\(2\\) (double)", "\\(3\\) (triple)"],
      correct: 1,
      why: "\\(P = (X-1)^2(X+2)\\). وبالمشتقات: \\(P(1) = 0\\)، \\(P'(1) = 3-3 = 0\\)، \\(P''(1) = 6 \\neq 0\\) — صفران متتاليان عند الجذر ثم قيمة غير معدومة في المشتقة الثانية يعني تعّدداً بالضبط \\(2\\). (المرجع: الدرس ش 34-36 · الملخص §1.12 مثال المشتقات)"
    },
    {
      sec: "polynomes",
      q: "Pour que \\(P\\) soit divisible par \\((X-1)^2\\), il suffit et il est nécessaire de vérifier :",
      choices: ["\\(P(1) = 0\\)", "\\(P(1) = 0\\) et \\(P'(1) = 0\\)", "\\(P(1) = 0\\) et \\(P''(1) = 0\\)"],
      correct: 1,
      why: "\\((X-1)^2 \\mid P\\) يكافئ أن \\(1\\) جذر بتعّدد على الأقل \\(2\\)، أي \\(P(1) = P'(1) = 0\\). مثال الدرس: \\(P = aX^{n+1}+bX^n+1\\) يعطي النظام \\(a+b+1=0\\) و\\((n+1)a+nb=0\\) وحله \\(a=n\\)، \\(b=-1-n\\). (المرجع: الدرس ش 40-41 · الملخص §1.12 طريقة)"
    },
    {
      sec: "polynomes",
      q: "Si \\(P \\in \\mathbb{R}[X]\\) et \\(\\lambda \\in \\mathbb{C}\\) est racine de multiplicité \\(n\\), alors le conjugué \\(\\bar{\\lambda}\\) :",
      choices: [
        "n'est pas nécessairement racine",
        "est racine de la même multiplicité \\(n\\)",
        "est toujours racine de multiplicité \\(n+1\\)",
      ],
      correct: 1,
      why: "معاملات \\(P\\) حقيقية، فـ \\(P^{(i)}(\\lambda) = \\overline{P^{(i)}(\\bar{\\lambda})}\\)، ومنه صفر المشتقات ينتقل إلى المرافق بنفس الترتيب: \\(\\lambda\\) و\\(\\bar{\\lambda}\\) لهما نفس التعّدد. لهذا تأتي الجذور غير الحقيقية لكثيرة حقيقية أزواجاً. (المرجع: الدرس ش 37 · الملخص §1.12)"
    },
    {
      sec: "polynomes",
      q: "Le théorème de d'Alembert-Gauss affirme que tout polynôme non constant de \\(\\mathbb{C}[X]\\) :",
      choices: [
        "possède au moins deux racines distinctes",
        "est unitaire",
        "possède au moins une racine dans \\(\\mathbb{C}\\) — c'est-à-dire qu'il est scindé sur \\(\\mathbb{C}\\)",
      ],
      correct: 2,
      why: "النظرية (المقبولة في الدرس): \\(\\mathbb{C}\\) جسم مغلقي جبرياً، فكل كثيرة غير ثابتة تملك جذراً في \\(\\mathbb{C}\\)، وبالتكرار تُكتب \\(P = A\\prod_{k=1}^{n}(X-\\lambda_k)\\): أي أنها منشقة على \\(\\mathbb{C}\\). (المرجع: الدرس ش 42-44 · الملخص §1.13)"
    },

    /* ---------- التجزئة غير القابلة للاختزال ---------- */
    {
      sec: "factorisation",
      q: "Le polynôme \\(X^2 + 1\\) dans \\(\\mathbb{C}[X]\\) :",
      choices: [
        "est irréductible",
        "se factorise : \\((X-i)(X+i)\\)",
        "est constant",
      ],
      correct: 1,
      why: "على \\(\\mathbb{C}\\) غير القابلة للاختزال هي من الدرجة الأولى فقط، و\\(X^2+1 = (X-i)(X+i)\\). أما على \\(\\mathbb{R}\\) فمعاملها المميز \\(\\Delta = -4 < 0\\) فهي غير قابلة للاختزال هناك. الجسم يغيّر الحكم! (المرجع: الدرس ش 47 · الملخص §2.1/§2.3)"
    },
    {
      sec: "factorisation",
      q: "Dans \\(\\mathbb{C}[X]\\), on a \\(X^3 - 1 =\\) :",
      choices: [
        "\\((X-1)(X-j)(X-\\bar{j})\\) où \\(j = e^{2i\\pi/3}\\)",
        "\\((X-1)^3\\)",
        "\\((X^2+X+1)\\) seulement",
      ],
      correct: 0,
      why: "جذور \\(X^3-1\\) هي الجذور الثلاثية للوحدة \\(1, j, \\bar{j}\\) كلها بسيطة، فـ \\(X^3-1 = (X-1)(X-j)(X-\\bar{j})\\) — و\\((X-1)(X^2+X+1)\\) تعبير وسيط وليس تجزئة كاملة. (المرجع: الدرس ش 50 · الملخص §2.2 مثال + §4.2)"
    },
    {
      sec: "factorisation",
      q: "Les polynômes irréductibles de \\(\\mathbb{R}[X]\\) sont :",
      choices: [
        "ceux de degré 1 uniquement",
        "ceux de degré 1, ainsi que ceux de degré 2 à discriminant strictement négatif",
        "tous ceux de degré 2",
      ],
      correct: 1,
      why: "التصنيف المعروف: على \\(\\mathbb{R}\\) غير القابلة للاختزال هي من الدرجة 1، أو من الدرجة 2 بـ \\(\\Delta < 0\\) (بلا جذور حقيقية). مثال: \\(X^2+X+1\\) بمعامل مميز \\(-3\\). والثنائية ذات جذور حقيقية ليست غير قابلة للاختزال. (المرجع: الدرس ش 47 · الملخص §2.1)"
    },

    /* ---------- الدوال الكسرية ---------- */
    {
      sec: "fractions",
      q: "Pour la fraction rationnelle \\(F = \\dfrac{X^3-1}{X^2-1}\\), le nombre \\(1\\) est :",
      choices: [
        "à la fois racine et pôle",
        "un pôle simple",
        "ni racine ni pôle",
      ],
      correct: 2,
      why: "الجذور والأقطاب تُقرأ من الشكل غير القابل للاختزال فقط: \\(F = \\dfrac{X^2+X+1}{X+1}\\) بعد الاختصار بـ \\(X-1\\). عندها البسط عند \\(1\\) يساوي \\(3 \\neq 0\\) والمقام عند \\(1\\) يساوي \\(2 \\neq 0\\): فـ \\(1\\) ليس جذراً ولا قطباً (والقطب الوحيد هو \\(-1\\)). (المرجع: الدرس ش 58 · الملخص §3.2 انتبه)"
    },
    {
      sec: "fractions",
      q: "La partie entière de la fraction rationnelle \\(F = \\dfrac{2X^2+1}{X^2-1}\\) est :",
      choices: ["\\(2\\)", "\\(2X\\)", "\\(0\\)"],
      correct: 0,
      why: "الجزء الصحيح = خارج القسمة الإقليدية للبسط على المقام: \\(2X^2+1 = (X^2-1)\\cdot 2 + 3\\) فالخارج \\(E = 2\\) والباقي \\(3\\): \\(F = 2 + \\frac{3}{X^2-1}\\). (المرجع: الدرس ش 59-60 · الملخص §3.3 تمرين 4)"
    },
    {
      sec: "fractions",
      q: "La décomposition en éléments simples sur \\(\\mathbb{R}\\) de la fraction \\(\\dfrac{1}{(X^2+1)(X^2+X+1)}\\) est :",
      choices: [
        "\\(-\\dfrac{X}{X^2+1} + \\dfrac{X+1}{X^2+X+1}\\)",
        "\\(\\dfrac{1}{X^2+1} + \\dfrac{1}{X^2+X+1}\\)",
        "\\(\\dfrac{1}{(X-i)(X-j)}\\)",
      ],
      correct: 0,
      why: "بالمضرب والتعويض: عند \\(i\\) نجد \\(\\alpha = -\\frac12\\) وعند \\(j\\) نجد \\(\\beta = \\frac{1-j}{3}\\)، وبضم الأزواج المرافقة: \\(F = -\\frac{X}{X^2+1} + \\frac{X+1}{X^2+X+1}\\). يمكنك التحقق بإرجاع الناتج للمقام المشترك. (المرجع: الدرس ش 64-66 · الملخص §3.4 مثال الدرس)"
    },

    /* ---------- الملحق ---------- */
    {
      sec: "annexe",
      q: "Pour le nombre non nul \\(z = re^{i\\theta}\\) (où \\(r > 0\\)), le nombre de racines \\(n\\)-ièmes est :",
      choices: ["\\(1\\)", "\\(2\\)", "\\(n\\) exactement"],
      correct: 2,
      why: "الوصف العام: \\(\\sqrt[n]{r}\\,e^{i(\\theta/n + 2k\\pi/n)}\\) مع \\(k = 0, \\dots, n-1\\) — أي \\(n\\) جذور بالضبط موزعة على دائرة نصف قطرها \\(\\sqrt[n]{r}\\). انتبه: \\(0\\) له جذر وحيد هو نفسه. مثال: الجذور الثلاثية لـ \\(8\\) هي \\(2,\\ 2j,\\ 2\\bar{j}\\). (المرجع: الدرس ش 68-71 · الملخص §4.1)"
    },
    {
      sec: "annexe",
      q: "Le nombre \\(j = e^{2i\\pi/3}\\) vérifie :",
      choices: [
        "\\(j^3 = 1\\) et \\(1 + j + j^2 = 0\\)",
        "\\(j^3 = -1\\) et \\(1 + j + j^2 = 3\\)",
        "\\(j^2 = j\\) et \\(\\bar{j} = j\\)",
      ],
      correct: 0,
      why: "الخصائص الذهبية: \\(j^3 = 1\\)، \\(\\bar{j} = j^2\\)، \\(1+j+j^2 = 0\\)، ومنها التفكيك \\(z^2+z+1 = (z-j)(z-\\bar{j})\\). (المرجع: الدرس ش 70 · الملخص §4.2)"
    },
  ],
};
