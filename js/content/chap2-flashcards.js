/* ==========================================================================
   content/chap2-flashcards.js — بطاقات مراجعة الشابتر 2
   Chapitre 2 — Polynômes et fractions rationnelles
   --------------------------------------------------------------------------
   29 بطاقة. الوجه: مصطلح/سؤال بالفرنسية.
   الظهر: التعريف/النظرية بالفرنسية + سطر شرح بالفرنسية.
   كل بطاقة حرفية من الدرس (ش N = الشريحة) أو من الملخص (§X.Y) —
   لم يُخترع أي نص نظري، وكل الأمثلة الرقمية مُتحقق منها آلياً.
   ========================================================================== */

window.FC_CONTENT = {
  chap: "chap2",

  cards: [

    /* ---------- Polynômes à une indéterminée ---------- */
    {
      sec: "polynomes", tag: "Polynômes — Définition",
      q: "Qu'est-ce qu'un polynôme de \\(K[X]\\) ?",
      a: "Un polynôme à coefficients dans \\(K\\) (avec \\(K = \\mathbb{R}\\) ou \\(\\mathbb{C}\\)) est une suite presque nulle \\((a_k)_{k \\in \\mathbb{N}}\\) : tous les coefficients sont nuls à partir d'un certain rang.\nEn clair : un polynôme est une suite de coefficients « presque nulle » — le nombre de coefficients non nuls est fini, et l'ensemble \\(K[X]\\) est désigné par la variable supposée \\(X\\). (Cours diapo 3 · Résumé §1.1)"
    },
    {
      sec: "polynomes", tag: "Polynômes — Degré",
      q: "Comment définit-on le degré d'un polynôme ? Et que vaut \\(\\deg(0)\\) ?",
      a: "Pour \\(P \\neq 0\\), \\(\\deg(P) = \\max\\{k \\in \\mathbb{N} \\mid a_k \\neq 0\\}\\). Le coefficient \\(a_{\\deg P}\\) est le coefficient dominant ; s'il vaut \\(1\\), \\(P\\) est unitaire. Par convention : \\(\\deg(0) = -\\infty\\).\nEn clair : le degré est le plus grand rang où figure un coefficient non nul, et ce coefficient est le « dominant » ; le polynôme nul a pour degré \\(-\\infty\\) par convention. (diapo 4 · §1.2)"
    },
    {
      sec: "polynomes", tag: "Polynômes — Règles sur les degrés",
      q: "Que valent \\(\\deg(P+Q)\\) et \\(\\deg(PQ)\\) ?",
      a: "\\(\\deg(P+Q) \\leq \\max\\{\\deg P, \\deg Q\\}\\), avec égalité si \\(\\deg P \\neq \\deg Q\\). Et toujours : \\(\\deg(PQ) = \\deg P + \\deg Q\\) ; pour \\(\\lambda \\neq 0\\), \\(\\deg(\\lambda P) = \\deg P\\).\nEn clair : la somme est un « plafond » qui ne dépasse pas le plus grand (et peut descendre si le terme dominant s'annule), tandis que le produit est un « ascenseur » qui vaut toujours la somme des deux degrés. (diapo 10 · §1.2)"
    },
    {
      sec: "polynomes", tag: "Polynômes — Intégrité",
      q: "Pourquoi \\(K[X]\\) est-il intègre ? Quels sont ses éléments inversibles ?",
      a: "\\(K[X]\\) est intègre : \\(PQ = 0 \\Rightarrow P = 0\\) ou \\(Q = 0\\) (car \\(\\deg(PQ) = \\deg P + \\deg Q\\)). Les inversibles sont les polynômes de degré 0, c'est-à-dire les constantes non nulles.\nEn clair : un produit nul impose l'un des facteurs nul — exactement comme pour les entiers ; les inversibles sont uniquement les constantes non nulles, voilà pourquoi \\(K[X]\\) n'est pas un corps. (diapo 11 · §1.3)"
    },
    {
      sec: "polynomes", tag: "Polynômes — L'indéterminée",
      q: "Pourquoi n'a-t-on pas le droit d'écrire « en posant \\(X = 5\\) » ?",
      a: "L'indéterminée \\(X\\) n'est pas un nombre et n'a pas de valeur : c'est le symbole de la suite \\((0,1,0,0,\\cdots)\\). On évalue \\(P\\) en \\(\\lambda\\) en écrivant \\(P(\\lambda)\\) — mais on ne pose jamais \\(X = \\cdots\\). Il ne faut pas confondre l'indéterminée \\(X\\) (dans \\(K[X]\\)) avec l'inconnue \\(x\\) (dans une équation).\nEn clair : \\(X\\) n'est pas un nombre et n'a pas de valeur, on n'a jamais le droit de « poser une valeur » pour lui ; la différence avec l'inconnue \\(x\\) est une différence symbolique fondamentale. (diapo 8 · §1.1)"
    },
    {
      sec: "polynomes", tag: "Polynômes — Composition",
      q: "Qu'est-ce que \\(P \\circ Q\\) ? Quel est son degré ?",
      a: "\\(P \\circ Q = P(Q)\\) : on remplace chaque \\(X^k\\) par \\(Q^k\\). Si \\(\\deg Q \\geq 1\\), alors \\(\\deg(P \\circ Q) = \\deg P \\times \\deg Q\\). Attention : \\(P \\circ Q \\neq Q \\circ P\\) en général.\nEn clair : la composition consiste à « substituer \\(Q\\) à la place de \\(X\\) », et son degré est le produit des deux degrés (à condition que \\(\\deg Q \\geq 1\\)) ; la composition n'est pas commutative. (diapo 12 · §1.4)"
    },
    {
      sec: "polynomes", tag: "Évaluation — Fonction polynomiale",
      q: "Quand peut-on identifier un polynôme à sa fonction polynomiale ?",
      a: "\\(P(\\lambda) = \\sum a_k \\lambda^k\\) et \\(\\tilde P : x \\mapsto P(x)\\) est la fonction polynomiale associée. Sur \\(K = \\mathbb{R}\\) ou \\(\\mathbb{C}\\) (corps infini) : \\(P = Q \\iff \\tilde P = \\tilde Q\\). Sur un corps fini c'est faux : dans \\(\\mathbb{Z}/2\\mathbb{Z}\\), \\(X^3+X\\) et \\(X^2+X\\) donnent la même fonction.\nEn clair : l'évaluation consiste à substituer \\(\\lambda\\) dans chaque coefficient ; sur un corps infini, l'égalité des fonctions équivaut à celle des polynômes — mais sur \\(\\mathbb{Z}/2\\mathbb{Z}\\) cette égalité tombe en panne. (diapos 13 et 32-33 · §1.5 et §1.11)"
    },
    {
      sec: "polynomes", tag: "Dérivation",
      q: "Comment dérive-t-on un polynôme \\(P = \\sum a_k X^k\\) ?",
      a: "\\(P' = \\sum_{k \\geq 1} k\\, a_k X^{k-1}\\). Propriétés : \\(\\deg(P^{(n)}) = \\deg P - n\\) si \\(n \\leq \\deg P\\) (sinon \\(P^{(n)} = 0\\)) ; \\((PQ)' = P'Q + PQ'\\) et la formule de Leibniz : \\((PQ)^{(n)} = \\sum_{k=0}^{n} \\binom{n}{k} P^{(k)} Q^{(n-k)}\\).\nEn clair : on dérive terme à terme avec la règle \\(k a_k X^{k-1}\\) ; la dérivée \\(n\\)-ième a pour degré \\(\\deg P - n\\), et le produit se dérive avec la règle de Leibniz. (diapos 14-15 · §1.6)"
    },
    {
      sec: "polynomes", tag: "Formule de Taylor",
      q: "Énoncer la formule de Taylor pour les polynômes.",
      a: "Pour \\(P \\in K_n[X]\\) et \\(\\lambda \\in K\\) : \\(\\displaystyle P(X) = \\sum_{k=0}^{n} \\frac{P^{(k)}(\\lambda)}{k!}(X-\\lambda)^k\\).\nEn clair : tout polynôme se réécrit autour du point \\(\\lambda\\) à l'aide de ses dérivées en \\(\\lambda\\) — très utile pour lire la multiplicité autour d'un point. (diapo 16 · §1.7)"
    },
    {
      sec: "polynomes", tag: "Divisibilité",
      q: "Que signifie \\(A \\mid B\\) ? Quel lien avec le degré ?",
      a: "\\(A\\) divise \\(B\\) s'il existe \\(C \\in K[X]\\) tel que \\(B = AC\\). Si \\(A, B\\) sont non nuls et \\(A \\mid B\\), alors \\(\\deg A \\leq \\deg B\\). De plus \\(A \\mid B\\) et \\(B \\mid A \\iff A = \\lambda B\\) (polynômes associés).\nEn clair : \\(A\\) divise \\(B\\) s'il existe \\(C\\) tel que \\(B = AC\\) ; le diviseur ne dépasse jamais le degré du dividende, et la divisibilité mutuelle signifie « associés ». (diapos 17-18 · §1.8)"
    },
    {
      sec: "polynomes", tag: "Division euclidienne",
      q: "Énoncer la division euclidienne dans \\(K[X]\\).",
      a: "Pour \\(A, B \\in K[X]\\) avec \\(B \\neq 0\\), il existe un unique couple \\((Q, R)\\) tel que \\(A = BQ + R\\) et \\(\\deg R < \\deg B\\). Conséquence : \\(B \\mid A \\iff\\) le reste de la division de \\(A\\) par \\(B\\) est nul.\nEn clair : \\(A = BQ + R\\) avec \\(\\deg R < \\deg B\\), et le couple \\((Q,R)\\) est unique — la condition sur les degrés signifie l'arrêt du calcul ; le diviseur divise si et seulement si le reste est nul. (diapo 19 · §1.9)"
    },
    {
      sec: "polynomes", tag: "Division par \\(X - \\lambda\\)",
      q: "Quel est le reste de la division euclidienne de \\(P\\) par \\(X - \\lambda\\) ?",
      a: "C'est \\(P(\\lambda)\\) : \\(P = (X-\\lambda)Q + P(\\lambda)\\).\nEn clair : le reste est la valeur du polynôme en \\(\\lambda\\) — beaucoup de questions d'examen se résolvent par une seule substitution au lieu d'une division complète. (diapo 20 · §1.9)"
    },
    {
      sec: "polynomes", tag: "PGCD — Bézout",
      q: "Qu'est-ce que \\(A \\wedge B\\) ? Et l'identité de Bézout ?",
      a: "\\(A \\wedge B\\) est LE PGCD : un diviseur commun de degré maximal, unique en étant unitaire (les PGCDs sont associés). Bézout : \\(\\exists U, V \\in K[X]\\) tels que \\(AU + BV = A \\wedge B\\). En particulier \\(A \\wedge B = 1 \\iff \\exists U, V : AU + BV = 1\\) (premiers entre eux). Exemple du cours : \\(-(X-1) + X = 1\\) donc \\((X-1) \\wedge X = 1\\).\nEn clair : le PGCD devient unique en choisissant le représentant « unitaire » ; l'identité de Bézout écrit \\(A\\wedge B\\) comme combinaison linéaire, et deux polynômes sont premiers entre eux si et seulement si l'unité s'écrit comme combinaison de Bézout. (diapos 21-24 · §1.10)"
    },
    {
      sec: "polynomes", tag: "Théorème de Gauss",
      q: "Énoncer le théorème de Gauss (et le lemme qui l'accompagne).",
      a: "Si \\(A \\wedge B = 1\\) et \\(A \\mid BC\\), alors \\(A \\mid C\\). Lemme : si \\(A_1 \\wedge A_2 = 1\\), \\(A_1 \\mid B\\) et \\(A_2 \\mid B\\), alors \\(A_1 A_2 \\mid B\\). Corollaire : \\(A \\wedge B = 1 \\Rightarrow A^n \\wedge B^m = 1\\).\nEn clair : si \\(A\\) est premier avec \\(B\\) et divise leur produit, il divise nécessairement \\(C\\) tout seul — c'est la base de toutes les démonstrations de « divisibilité par les racines ». (diapos 26-27 et 25 · §1.10)"
    },
    {
      sec: "polynomes", tag: "Racines — Nombre de racines",
      q: "Combien de racines distinctes peut avoir un polynôme non nul de degré \\(n\\) ?",
      a: "Au plus \\(n\\) racines distinctes dans \\(K\\) (car les racines \\(a_1,\\dots,a_m\\) donnent \\((X-a_1)\\cdots(X-a_m) \\mid P\\)). Conséquences : un polynôme de degré \\(n\\) ayant \\(n+1\\) racines distinctes est nul ; et le seul polynôme avec une infinité de racines est le polynôme nul.\nEn clair : le nombre de racines distinctes ne dépasse jamais le degré ; si l'on exhibe plus de racines que le degré, le polynôme est nul — c'est une astuce de démonstration célèbre. (diapos 28-31 · §1.11)"
    },
    {
      sec: "polynomes", tag: "Multiplicité d'une racine",
      q: "Comment caractériser la multiplicité \\(m\\) d'une racine \\(\\lambda\\) avec les dérivées successives ?",
      a: "\\(\\lambda\\) est de multiplicité \\(m\\) dans \\(P\\) \\(\\iff P(\\lambda) = P'(\\lambda) = \\cdots = P^{(m-1)}(\\lambda) = 0\\) MAIS \\(P^{(m)}(\\lambda) \\neq 0\\). De façon équivalente : \\(P\\) divisible par \\((X-\\lambda)^m\\) mais pas par \\((X-\\lambda)^{m+1}\\). Exemple : \\(P = X^3-3X+2 = (X-1)^2(X+2)\\) : on a \\(P(1)=P'(1)=0\\), \\(P''(1)=6 \\neq 0\\) → \\(1\\) racine double.\nEn clair : la multiplicité = le nombre de zéros successifs des dérivées en la racine, puis la première valeur non nulle ; exemple \\(X^3-3X+2\\) : la racine \\(1\\) est double et la racine \\(-2\\) est simple. (diapos 34-36 · §1.12)"
    },
    {
      sec: "polynomes", tag: "Racines conjuguées",
      q: "Que sait-on des racines complexes d'un polynôme à coefficients réels ?",
      a: "Pour \\(P \\in \\mathbb{R}[X]\\) : \\(\\lambda\\) est racine de multiplicité \\(n\\) \\(\\iff \\bar{\\lambda}\\) est racine de multiplicité \\(n\\). Les racines non réelles vont donc par paires conjuguées.\nEn clair : les racines complexes d'un polynôme réel viennent par paires conjuguées et avec la même multiplicité — c'est la clé du passage de \\(\\mathbb{C}[X]\\) à \\(\\mathbb{R}[X]\\) dans la factorisation. (diapo 37 · §1.12)"
    },
    {
      sec: "polynomes", tag: "Scindé — d'Alembert-Gauss",
      q: "Qu'est-ce qu'un polynôme scindé ? Et le théorème de d'Alembert-Gauss ?",
      a: "\\(P\\) est scindé sur \\(K\\) s'il n'est pas constant et possède exactement \\(\\deg P\\) racines comptées avec multiplicité, i.e. \\(P = A\\prod (X-\\lambda_k)^{m_k}\\). Théorème de d'Alembert-Gauss : tout polynôme non constant de \\(\\mathbb{C}[X]\\) admet au moins une racine dans \\(\\mathbb{C}\\) — donc tout polynôme non constant est scindé sur \\(\\mathbb{C}\\).\nEn clair : « scindé » = le polynôme s'écrit comme produit de facteurs de degré 1 sur le corps ; le théorème de d'Alembert-Gauss rend \\(\\mathbb{C}\\) algébriquement clos, donc tout polynôme non constant est scindé sur \\(\\mathbb{C}\\). (diapos 42-44 · §1.13)"
    },

    /* ---------- Factorisation irréductible ---------- */
    {
      sec: "factorisation", tag: "Irréductible — Définition",
      q: "Qu'est-ce qu'un polynôme irréductible sur \\(K\\) ?",
      a: "\\(P \\in K[X]\\) est irréductible sur \\(K\\) si \\(P\\) n'est pas constant et ses seuls diviseurs dans \\(K[X]\\) sont les constantes non nulles et les associés de \\(P\\) : \\(P = AB \\Rightarrow \\deg A = 0\\) ou \\(\\deg B = 0\\).\nEn clair : un polynôme irréductible ne se casse que par des constantes — ce sont les « nombres premiers » du monde des polynômes. (diapo 46 · §2.1)"
    },
    {
      sec: "factorisation", tag: "Irréductible — Classification",
      q: "Quels sont les polynômes irréductibles sur \\(\\mathbb{C}\\) puis sur \\(\\mathbb{R}\\) ?",
      a: "Sur \\(\\mathbb{C}[X]\\) : les irréductibles sont les polynômes de degré 1. Sur \\(\\mathbb{R}[X]\\) : les polynômes de degré 1, et les polynômes de degré 2 à discriminant strictement négatif (sans racine réelle).\nEn clair : sur \\(\\mathbb{C}\\) tout se casse en facteurs linéaires ; sur \\(\\mathbb{R}\\) les « briques » restent les polynômes de degré 1 ou les trinômes de degré 2 à discriminant \\(\\Delta < 0\\). (diapo 47 · §2.1)"
    },
    {
      sec: "factorisation", tag: "Factorisation — Existence & unicité",
      q: "Que dit le théorème de factorisation irréductible ? Exemple de \\(X^n - 1\\) ?",
      a: "Tout polynôme non constant est produit de polynômes irréductibles, et la décomposition est unique à l'ordre près des facteurs : \\(P = A\\,P_1^{m_1}\\cdots P_r^{m_r}\\) avec \\(P_k\\) unitaires irréductibles distincts. Exemple du cours : \\(X^n - 1 = \\prod_{k=0}^{n-1}\\left(X - e^{2ik\\pi/n}\\right)\\) — \\(n\\) racines simples dans \\(\\mathbb{C}\\).\nEn clair : la factorisation existe et est unique (à l'ordre des facteurs près) — l'analogue du « théorème fondamental de l'arithmétique » ; exemple \\(X^n-1\\) : les racines \\(n\\)-ièmes de l'unité sont toutes simples. (diapos 48-50 · §2.2)"
    },
    {
      sec: "factorisation", tag: "Méthode — Factoriser dans ℝ via ℂ",
      q: "Comment factoriser dans \\(\\mathbb{R}[X]\\) en passant par \\(\\mathbb{C}[X]\\) ?",
      a: "On factorise d'abord dans \\(\\mathbb{C}[X]\\), puis on regroupe les racines conjuguées : \\((X-b)(X-\\bar{b}) = X^2 - 2\\operatorname{Re}(b)X + |b|^2 \\in \\mathbb{R}[X]\\). Exemple du cours : \\(X^5+1 = (X+1)\\left(X^2 - 2X\\cos\\tfrac{\\pi}{5} + 1\\right)\\left(X^2 - 2X\\cos\\tfrac{3\\pi}{5} + 1\\right)\\).\nEn clair : factoriser sur \\(\\mathbb{C}\\), puis regrouper chaque racine avec sa conjuguée dans un facteur quadratique réel — la recette pratique adoptée dans tous les exercices de factorisation. (diapos 52-53 · §2.3)"
    },

    /* ---------- Fractions rationnelles ---------- */
    {
      sec: "fractions", tag: "K(X) — Construction",
      q: "Qu'est-ce que le corps des fractions rationnelles \\(K(X)\\) ?",
      a: "\\(K(X)\\) est le corps des fractions de l'anneau intègre \\(K[X]\\) : les couples \\((P,Q)\\) avec \\(Q \\neq 0\\), quotientés par \\((P,Q) \\sim (P_1,Q_1) \\iff PQ_1 = P_1Q\\). On écrit \\(F = P/Q\\).\nEn clair : parce que \\(K[X]\\) n'est pas un corps, on construit au-dessus de lui le corps des fractions avec des couples (numérateur, dénominateur non nul) et l'équivalence « produits croisés égaux ». (diapos 54-55 · §3.1)"
    },
    {
      sec: "fractions", tag: "Forme irréductible",
      q: "Qu'est-ce que la forme irréductible d'une fraction rationnelle ?",
      a: "C'est une écriture \\(F = P/Q\\) avec \\(P\\) et \\(Q\\) premiers entre eux. Elle existe toujours et est unique à multiplication près par des scalaires non nuls.\nEn clair : simplifier le numérateur et le dénominateur jusqu'à ce qu'ils soient premiers entre eux — la forme finale d'où l'on lit tout, unique à constante près. (diapo 56 · §3.2)"
    },
    {
      sec: "fractions", tag: "Racines et pôles",
      q: "Comment définir les racines et les pôles d'une fraction rationnelle ?",
      a: "Dans la forme irréductible \\(F = P/Q\\) : les racines de \\(F\\) sont les racines de \\(P\\), les pôles de \\(F\\) sont les racines de \\(Q\\) (avec leurs multiplicités). Attention : on ne lit jamais racines/pôles avant simplification — \\(\\frac{X^3-1}{X^2-1} = \\frac{X^2+X+1}{X+1}\\) n'admet pas \\(1\\) comme racine ni comme pôle.\nEn clair : les racines viennent du numérateur et les pôles du dénominateur — mais uniquement après simplification ; l'exemple du cours montre que \\(1\\) n'est plus ni racine ni pôle après réduction. (diapos 57-58 · §3.2)"
    },
    {
      sec: "fractions", tag: "Partie entière",
      q: "Comment obtenir la partie entière d'une fraction rationnelle \\(F = P/Q\\) ?",
      a: "C'est le quotient \\(E\\) de la division euclidienne de \\(P\\) par \\(Q\\) : \\(F = E + R/Q\\) avec \\(\\deg R < \\deg Q\\). L'écriture est unique. Si \\(\\deg F < 0\\), la partie entière est nulle. Exemple : \\(\\frac{2X^2+1}{X^2-1} = 2 + \\frac{3}{X^2-1}\\).\nEn clair : la partie entière = le quotient d'une simple division euclidienne du numérateur par le dénominateur ; si le degré de la fraction est négatif, elle est nulle. (diapos 59-60 · §3.3)"
    },
    {
      sec: "fractions", tag: "Éléments simples",
      q: "À quoi ressemble la décomposition en éléments simples sur \\(\\mathbb{C}\\) puis sur \\(\\mathbb{R}\\) ?",
      a: "Sur \\(\\mathbb{C}\\) : \\(F = E + \\sum_i \\sum_{j=1}^{r_i} \\frac{\\lambda_{i,j}}{(X-a_i)^j}\\) (partie entière + parties polaires). Sur \\(\\mathbb{R}\\) on ajoute les éléments de 2e espèce : \\(\\frac{uX+v}{(X^2+bX+c)^k}\\). Méthode : multiplier par \\((X-a)\\) et substituer \\(X=a\\) pour le coefficient du pôle simple. Exemple du cours : \\(\\frac{1}{(X^2+1)(X^2+X+1)} = -\\frac{X}{X^2+1} + \\frac{X+1}{X^2+X+1}\\).\nEn clair : sur \\(\\mathbb{C}\\) tout est de la forme \\(\\frac{\\lambda}{(X-a)^j}\\) ; sur \\(\\mathbb{R}\\) apparaissent des éléments de 2e espèce, à numérateur linéaire sur un trinôme ; la méthode « multiplier puis substituer » est le chemin le plus rapide vers les coefficients. (diapos 61-66 · §3.4)"
    },

    /* ---------- Annexe : racines n-ièmes et j ---------- */
    {
      sec: "annexe", tag: "Racines n-ièmes",
      q: "Comment décrire les racines n-ièmes d'un complexe \\(z = re^{i\\theta}\\) ? Et \\(U_n\\) ?",
      a: "Racine n-ième de \\(z\\) : tout \\(\\zeta\\) tel que \\(\\zeta^n = z\\). Pour \\(z \\neq 0\\) : exactement \\(n\\) racines \\(\\sqrt[n]{r}\\,e^{i(\\theta/n + 2k\\pi/n)}\\), \\(k = 0,\\dots,n-1\\) (0 a une seule racine n-ième : lui-même). Les racines n-ièmes de l'unité : \\(U_n = \\left\\{e^{2ik\\pi/n} \\mid k \\in [\\![0, n-1]\\!]\\right\\}\\). Exemple : les racines cubiques de \\(8\\) sont \\(2,\\ 2j,\\ 2\\bar{j}\\).\nEn clair : un nombre non nul a exactement \\(n\\) racines n-ièmes sur le cercle de rayon \\(\\sqrt[n]{r}\\) ; le zéro n'a qu'une seule racine n-ième, lui-même ; et les racines n-ièmes de l'unité sont \\(n\\) points équidistants sur le cercle unité. (diapos 68-71 · §4.1)"
    },
    {
      sec: "annexe", tag: "Le nombre j",
      q: "Quelles sont les propriétés essentielles de \\(j = e^{2i\\pi/3}\\) ?",
      a: "\\(j^3 = 1\\), \\(\\bar{j} = j^2\\), \\(1 + j + j^2 = 0\\), et pour tout \\(z \\in \\mathbb{C}\\) : \\(z^2 + z + 1 = (z-j)(z-\\bar{j})\\).\nEn clair : \\(j\\) est la première racine cubique de l'unité (angle de 120°) ; ses trois propriétés dorées rendent la factorisation du trinôme \\(z^2+z+1\\) immédiate. (diapo 70 · §4.2)"
    },
  ],
};
