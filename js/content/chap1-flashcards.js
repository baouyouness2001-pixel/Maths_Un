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
      a: "\\(P \\Rightarrow Q\\) est l'abréviation de \\((\\text{NON } P)\\ \\text{OU}\\ Q\\).\nConcrètement : si \\(P\\) est vraie, alors \\(Q\\) doit être vraie ; si \\(P\\) est fausse, l'implication est automatiquement vraie et n'exige rien de vous."
    },
    {
      sec: "raisonnement", tag: "Logique — Négation",
      q: "Quelle est la négation de l'implication \\(P \\Rightarrow Q\\) ?",
      a: "Sa négation est : \\(P\\ \\text{ET}\\ (\\text{NON } Q)\\).\nAutrement dit, un seul exemple où \\(P\\) est vraie et \\(Q\\) fausse en même temps suffit à démolir l'implication."
    },
    {
      sec: "raisonnement", tag: "Logique — Équivalence",
      q: "Que signifie \\(P \\Leftrightarrow Q\\) ? Et comment la démontrer ?",
      a: "C'est l'abréviation de \\((P \\Rightarrow Q)\\ \\text{ET}\\ (Q \\Rightarrow P)\\).\nPour la démontrer, on démontre les deux sens, comme deux étapes séparées avec leurs titres — démontrer un seul sens ne suffit jamais."
    },
    {
      sec: "raisonnement", tag: "Logique — Contraposée",
      q: "Quelle est la contraposée de \\(P \\Rightarrow Q\\) ? Équivaut-elle à l'implication ?",
      a: "La contraposée est \\((\\text{NON } Q) \\Rightarrow (\\text{NON } P)\\).\nOui, elle équivaut toujours à l'originale : \\(P \\Rightarrow Q\\) est vraie si et seulement si sa contraposée est vraie."
    },
    {
      sec: "raisonnement", tag: "Logique — Réciproque",
      q: "Quelle est la réciproque de \\(P \\Rightarrow Q\\) ? Équivaut-elle à l'implication ?",
      a: "La réciproque est \\(Q \\Rightarrow P\\).\nElle n'équivaut pas automatiquement à l'originale — exemple : \\(x = 2\\) implique \\(x^2 = 4\\), mais sa réciproque est fausse car \\(x\\) pourrait être \\(-2\\)."
    },
    {
      sec: "raisonnement", tag: "Logique — Quantificateurs",
      q: "Quelle est la négation de « \\(\\forall\\) » et celle de « \\(\\exists\\) » ?",
      a: "La négation de « pour tout » est « il existe » : \\(\\forall\\) devient \\(\\exists\\).\nLa négation de « il existe » est « pour tout » : \\(\\exists\\) devient \\(\\forall\\).\nEt sous la négation, « ET » s'échange avec « OU »."
    },
    {
      sec: "raisonnement", tag: "Logique — Prédicats",
      q: "Quelle est la négation de « \\(\\forall x \\in E,\\ P(x) \\Rightarrow Q(x)\\) » ?",
      a: "Sa négation : \\(\\exists x \\in E,\\ P(x)\\ \\text{ET}\\ (\\text{NON } Q(x))\\).\nAutrement dit, il existe un exemple où la première est vraie et la seconde fausse."
    },

    /* ---------- Ensembles (المجموعات) ---------- */
    {
      sec: "ensembles", tag: "Ensembles — Inclusion",
      q: "Que signifie \\(F \\subset E\\) ?",
      a: "Cela signifie \\(\\forall x \\in F,\\ x \\in E\\) : chaque élément de \\(F\\) appartient à \\(E\\).\nIl n'est pas exigé que \\(F\\) soit plus petite — elle peut égaler \\(E\\)."
    },
    {
      sec: "ensembles", tag: "Ensembles — Égalité",
      q: "Comment démontrer que \\(E = F\\) ?",
      a: "Par double inclusion : on démontre \\(E \\subset F\\) puis \\(F \\subset E\\).\n\\(E = F \\Leftrightarrow (E \\subset F\\ \\text{ET}\\ F \\subset E)\\) — un seul sens ne suffit jamais."
    },
    {
      sec: "ensembles", tag: "Ensembles — Union / Inter",
      q: "Traduction de l'appartenance : \\(x \\in E \\cup F\\) et \\(x \\in E \\cap F\\) ?",
      a: "\\(x \\in E \\cup F \\Leftrightarrow x \\in E\\ \\text{OU}\\ x \\in F\\) (une seule suffit).\n\\(x \\in E \\cap F \\Leftrightarrow x \\in E\\ \\text{ET}\\ x \\in F\\) (les deux à la fois).\n« union » = OU, et « inter » = ET."
    },
    {
      sec: "ensembles", tag: "Ensembles — Disjoints",
      q: "Quand les ensembles E et F sont-ils disjoints ?",
      a: "Lorsque \\(E \\cap F = \\varnothing\\) : ils n'ont aucun élément en commun."
    },
    {
      sec: "ensembles", tag: "Ensembles — Distributivité",
      q: "Énoncer les deux propriétés de distributivité dans les ensembles.",
      a: "1) \\(A \\cap (B \\cup C) = (A \\cap B) \\cup (A \\cap C)\\)\n2) \\(A \\cup (B \\cap C) = (A \\cup B) \\cap (A \\cup C)\\)\nL'intersection se distribue sur l'union, et l'union se distribue sur l'intersection."
    },
    {
      sec: "ensembles", tag: "Ensembles — Différence",
      q: "Quelle est la définition de \\(E \\setminus F\\) ? Et sa forme avec le complémentaire ?",
      a: "\\(x \\in E \\setminus F \\Leftrightarrow x \\in E\\ \\text{ET}\\ x \\notin F\\).\nLorsque \\(F \\subset E\\), on l'appelle le complémentaire de \\(F\\) dans \\(E\\) : \\(\\complement_E F\\).\nForme utile : \\(E \\setminus F = E \\cap \\complement_E F\\)."
    },
    {
      sec: "ensembles", tag: "Ensembles — Complémentaire",
      q: "Que vaut le complémentaire du complémentaire \\(\\complement_E(\\complement_E F)\\) ?",
      a: "\\(\\complement_E(\\complement_E F) = F\\).\nC'est la même règle que « la négation de la négation redonne l'original » de la partie raisonnement."
    },
    {
      sec: "ensembles", tag: "Ensembles — P(E)",
      q: "Qu'est-ce que \\(\\mathcal{P}(E)\\) ?",
      a: "L'ensemble des parties de \\(E\\) : chaque élément est un ensemble inclus dans \\(E\\).\n\\(F \\in \\mathcal{P}(E) \\Leftrightarrow F \\subset E\\).\nAttention : élément d'un côté, ensemble de l'autre."
    },
    {
      sec: "ensembles", tag: "Ensembles — P(E) : nombre de parties",
      q: "Si \\(E = \\{1, 2\\}\\), écrire \\(\\mathcal{P}(E)\\).",
      a: "\\(\\mathcal{P}(E) = \\{\\varnothing, \\{1\\}, \\{2\\}, \\{1,2\\}\\}\\) — 4 parties.\nOn les classe par nombre d'éléments : la partie vide, puis les singletons, puis \\(E\\) lui-même."
    },

    /* ---------- Démonstrations (البراهين) ---------- */
    {
      sec: "demonstrations", tag: "Preuves — Contraposée",
      q: "Quand utilise-t-on la démonstration par contraposée ?",
      a: "Lorsque la négation de l'hypothèse est plus simple : au lieu de démontrer \\(P \\Rightarrow Q\\), on démontre \\((\\text{NON } Q) \\Rightarrow (\\text{NON } P)\\).\nExemple : « \\(n^2\\) impair implique \\(n\\) impair » se démontre en supposant \\(n\\) pair."
    },
    {
      sec: "demonstrations", tag: "Preuves — Absurde",
      q: "Quel est le principe du raisonnement par l'absurde ?",
      a: "On suppose que l'énoncé voulu est faux (on suppose \\(\\text{NON } P\\)), puis on aboutit à une contradiction claire de la forme \\(Q\\ \\text{ET}\\ (\\text{NON } Q)\\).\nLa contradiction signifie que l'hypothèse fausse tombe, donc \\(P\\) est vraie.\nExemple : démontrer que \\(\\sqrt{3} \\notin \\mathbb{Q}\\)."
    },
    {
      sec: "demonstrations", tag: "Preuves — Analyse-Synthèse",
      q: "Quelles sont les deux étapes de l'analyse-synthèse ?",
      a: "L'analyse : on restreint la recherche — « la solution, si elle existe, doit nécessairement être de cette forme ».\nLa synthèse : on vérifie que chaque candidat issu de l'analyse est réellement une solution.\nOublier la synthèse est l'erreur fatale de cette méthode."
    },
    {
      sec: "demonstrations", tag: "Preuves — Récurrence",
      q: "Quelles sont les deux étapes d'une démonstration par récurrence ?",
      a: "1) L'initialisation : on vérifie que \\(P(n_0)\\) est vraie.\n2) L'hérédité : pour tout \\(n \\ge n_0\\) : si \\(P(n)\\) est vraie alors \\(P(n+1)\\) est vraie.\nNe sautez jamais l'initialisation, même si elle paraît évidente."
    },
    {
      sec: "demonstrations", tag: "Preuves — Choix de la méthode",
      q: "Règle rapide pour choisir la méthode de démonstration ?",
      a: "Négation simple → contraposée.\nDémontrer une impossibilité → l'absurde.\nDéterminer toutes les solutions → analyse-synthèse.\nPropriété valable pour tout entier naturel → récurrence."
    },

    /* ---------- Applications (التطبيقات) ---------- */
    {
      sec: "applications", tag: "Applications — Définition",
      q: "Qu'est-ce qu'une application de E vers F ?",
      a: "Une règle qui associe à chaque \\(x \\in E\\) un unique élément de \\(F\\) :\n\\(\\forall x \\in E,\\ \\exists!\\, y \\in F,\\ y = u(x)\\).\nAucun élément sans image, et aucun élément avec deux images."
    },
    {
      sec: "applications", tag: "Applications — Injectivité",
      q: "Quand une application est-elle injective ?",
      a: "Lorsque : \\(u(x_1) = u(x_2) \\Rightarrow x_1 = x_2\\).\nAutrement dit, chaque élément de \\(F\\) a au plus un antécédent.\nPour réfuter, il suffit de deux éléments distincts ayant la même image."
    },
    {
      sec: "applications", tag: "Applications — Surjectivité",
      q: "Quand une application est-elle surjective ?",
      a: "Lorsque : \\(\\forall y \\in F,\\ \\exists x \\in E,\\ y = u(x)\\).\nAutrement dit, chaque élément de \\(F\\) a au moins un antécédent.\nPour réfuter, il suffit d'un élément de \\(F\\) sans antécédent — exemple \\(x^2\\) et le nombre \\(-1\\)."
    },
    {
      sec: "applications", tag: "Applications — Bijectivité",
      q: "Quand une application est-elle bijective ?",
      a: "Si elle est à la fois injective et surjective : chaque élément de \\(F\\) a exactement un antécédent.\nL'existence de l'inverse \\(u^{-1}\\) est conditionnée par la bijectivité — on n'écrit pas \\(u^{-1}\\) avant de l'avoir démontrée."
    },
    {
      sec: "applications", tag: "Applications — Composée",
      q: "Comment lire \\(v \\circ u\\) et quel est son inverse ?",
      a: "On le lit de droite à gauche : on applique \\(u\\) d'abord, puis \\(v\\).\nEt lorsque les deux sont bijectives : \\((v \\circ u)^{-1} = u^{-1} \\circ v^{-1}\\)\nRègle « chaussettes-chaussures » : l'ordre s'inverse — l'écrire dans le même ordre est une erreur célèbre."
    },
    {
      sec: "applications", tag: "Applications — Image réciproque",
      q: "Qu'est-ce que \\(u^{-1}(B)\\) lorsque \\(B \\subset F\\) ? Nécessite-t-elle la bijectivité ?",
      a: "C'est l'ensemble des antécédents : \\(u^{-1}(B) = \\{x \\in E \\mid u(x) \\in B\\}\\).\nElle est définie pour toute application, même non bijective — ne la confondez pas avec l'application réciproque \\(u^{-1}\\).\nEt elle préserve les opérations : union, intersection et complémentaire."
    },

    /* ---------- Relations (العلاقات) ---------- */
    {
      sec: "relations", tag: "Relations — Équivalence",
      q: "Quelles sont les trois propriétés d'une relation d'équivalence ?",
      a: "1) Réflexivité : \\(x\\,R\\,x\\)\n2) Symétrie : \\(x\\,R\\,y \\Rightarrow y\\,R\\,x\\)\n3) Transitivité : \\((x\\,R\\,y\\ \\text{et}\\ y\\,R\\,z) \\Rightarrow x\\,R\\,z\\)"
    },
    {
      sec: "relations", tag: "Relations — Ordre",
      q: "Quelle est la différence entre une relation d'ordre et une relation d'équivalence ?",
      a: "La différence tient en un mot : la symétrie est remplacée par l'antisymétrie :\n\\((x\\,R\\,y\\ \\text{et}\\ y\\,R\\,x) \\Rightarrow x = y\\).\nL'ordre est total si deux éléments quelconques sont comparables, sinon il est partiel (comme l'inclusion sur \\(\\mathcal{P}(E)\\))."
    },
    {
      sec: "relations", tag: "Relations — Congruence",
      q: "Qu'est-ce que la congruence modulo n ?",
      a: "\\(x \\equiv y\\ [n] \\Leftrightarrow n\\) divise \\(x - y\\), c'est-à-dire \\(\\exists k \\in \\mathbb{Z},\\ x - y = kn\\).\nC'est une relation d'équivalence sur \\(\\mathbb{Z}\\) — avec exactement \\(n\\) classes.\nAstuces de démonstration : la réflexivité avec \\(k=0\\), la symétrie avec \\(-k\\), la transitivité par addition."
    },
    {
      sec: "relations", tag: "Relations — Classes",
      q: "Qu'est-ce que la classe \\(\\mathrm{cl}(x)\\) d'un élément ? Et quand deux classes sont-elles égales ?",
      a: "\\(\\mathrm{cl}(x) = \\{y \\in E \\mid x\\,R\\,y\\}\\) : tous ceux qui ressemblent à \\(x\\).\nTrois formulations équivalentes : \\(x\\,R\\,y\\) ⇔ \\(y \\in \\mathrm{cl}(x)\\) ⇔ \\(\\mathrm{cl}(x) = \\mathrm{cl}(y)\\).\nEt pour que deux classes soient égales, il suffit qu'elles partagent un seul élément."
    },
    {
      sec: "relations", tag: "Relations — Partition",
      q: "Quel est le lien entre les classes d'équivalence et la partition ?",
      a: "Théorème central : les classes d'une relation d'équivalence forment une partition de l'ensemble.\nEt une partition : des parties non vides, deux à deux disjointes, et d'union tout l'ensemble.\nChaque élément est dans exactement une boîte — ni surplus ni chevauchement."
    },

  ],
};
