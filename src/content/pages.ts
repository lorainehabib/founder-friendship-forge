// Textes validés des pages principales (refonte décembre 2026).
// Ne pas reformuler : ces textes ont été relus et validés mot pour mot.

import type { Qa, Step, Testimony } from "@/components/Blocks";

export const situations = [
  "Votre rôle a changé d'échelle, la pression monte, et vous sentez qu'il y a une marche à passer.",
  "Avec votre manager ou un pair, la relation est devenue tendue.",
  "On vous fait régulièrement le même feedback, ou vous vous le faites vous-même, et vous avez beau essayer, rien ne change.",
  "Une situation vous pèse depuis des mois, et vous ne savez plus très bien où vous en êtes.",
  "Avec votre associé, le même désaccord revient sans cesse.",
  "Au codir, ça tourne en rond : ce sont toujours les mêmes qui prennent la parole, et les décisions ne se prennent pas.",
];

export const testimonials: Record<"marie" | "matieu" | "fintech", Testimony> = {
  marie: {
    quote:
      "Je traversais une période particulièrement stressante. Je suis repartie avec des options claires. Et surtout, c'étaient les miennes.",
    who: "Marie Loubière · Cofondatrice, Gynea",
  },
  matieu: {
    quote:
      "J'étais dans le flou. Loraine a mis des mots précis sur ce que je n'arrivais pas à formuler. À partir de là, j'ai pu structurer une vision claire de mon organisation.",
    who: "Matieu Pons · Cofondateur, Datack",
  },
  fintech: {
    quote:
      "Loraine m'a aidé à regarder en face ce que j'évitais, et à trancher. Ce qui traînait depuis des mois s'est débloqué en quelques semaines.",
    who: "CEO · Fintech · +40 collaborateurs",
  },
};

export const formats = [
  {
    label: "Seul",
    text: "Vous venez seul, même si d'autres personnes sont concernées par la situation qui vous amène.",
    link: "Accompagnement individuel",
    to: "/offres/individuel/",
  },
  {
    label: "À deux",
    text: "Vous venez avec votre associé.",
    link: "Accompagnement d'associés",
    to: "/offres/associes/",
  },
  {
    label: "À trois ou plus",
    text: "Entre associés ou en équipe de direction.",
    link: "Séminaire pour associés et équipes de direction",
    to: "/offres/seminaire/",
  },
];

export const difference = [
  "La plupart des accompagnements travaillent sur la personne : ses réflexes, son mental, ses points faibles. Puis vous retournez face aux mêmes interlocuteurs, dans la même équipe, et la dynamique initiale revient.",
  "Je travaille sur la personne dans son environnement : ce qu'elle fait, ce que font les autres, et la façon dont tout cela s'entretient. Y compris entre vous et vous-même, quand ce que vous vous dites entretient ce que vous voulez changer.",
  "C'est ce qui rend le changement rapide et durable. Rapide, parce qu'on agit directement là où le problème se joue. Durable, parce que quand votre façon de réagir change, ce qui se passe autour change aussi, et plus rien ne ramène l'ancien problème.",
];

export const quiJeSuis =
  "Ancienne Chief of Staff du CEO de BlaBlaCar et membre de son COMEX, j'ai passé dix ans dans les équipes dirigeantes de start-ups. En parallèle, je me suis formée à la thérapie, et je reçois encore des patients aujourd'hui. En séance comme au COMEX, je voyais les mêmes blocages entre les personnes, avec les mêmes effets : on n'arrive plus à décider, à avancer, à se faire confiance. Entre associés, ces blocages pèsent plus lourd qu'ailleurs, parce que toute l'entreprise en dépend. C'est devenu le cœur de mon travail.";

export const cta = {
  format: "Quarante minutes, gratuites et confidentielles, pour voir où vous en êtes et quel format vous correspond.",
  accompagnement:
    "Quarante minutes, gratuites et confidentielles, pour voir où vous en êtes et si cet accompagnement vous correspond.",
  seminaire: "Quarante minutes, gratuites et confidentielles, pour voir où vous en êtes et si ce format vous correspond.",
};

/* ---------- Approche ---------- */

export const approche = {
  title: "Une situation vous bloque, et vous ne savez pas par quel bout la prendre.",
  essaye: "Vous avez sans doute déjà essayé des choses : en parler, prendre sur vous, changer de ton, de moment, de méthode. Vous avez l'impression de faire autrement, et pourtant le résultat est le même. Chaque tentative est une variante de la précédente. Plus de la même chose.",
  bouger:
    "Ce qui fait bouger une situation, ce n'est pas un bon conseil de plus. C'est de casser le cercle vicieux qui l'entretient. Quand on y parvient, tout le reste change.",
  systeme:
    "Un problème se joue dans un système : entre vous et les autres (un associé, un pair, un manager, un N-1, un codir, une équipe), ou entre vous et vous-même. C'est ce système qu'on regarde de près : ce que vous faites face à la situation et, quand d'autres personnes sont concernées, ce qu'elles font aussi. Ce que chacun fait répond à ce que font les autres, et le relance en retour. C'est ce cercle vicieux qui entretient le problème, et c'est sur lui qu'on travaille. Quand votre façon de réagir change, le cercle ne peut plus tourner de la même façon, et les autres réagissent autrement à leur tour. C'est pour ça que le changement va vite, et qu'il tient.",
  steps: [
    {
      label: "Explorer",
      when: "Premières séances",
      text: [
        "Au départ, on sait rarement de quoi on a vraiment besoin, et c'est normal. On commence donc par explorer la situation, jusqu'à identifier ce qui a besoin de changer. Cette exploration aboutit à l'objectif de l'accompagnement. C'est l'étape la plus importante : sans objectif précis, on ne peut ni travailler au bon endroit, ni savoir à la fin si on y est arrivé.",
      ],
    },
    {
      label: "Faire bouger",
      when: "Ensuite",
      text: [
        "C'est le cœur du travail. On choisit où intervenir dans le système. En séance comme entre les séances, vous vivez autrement des situations qui vous bloquaient. Pour ça, je vous propose parfois des choses précises à essayer dans votre quotidien.",
      ],
    },
    {
      label: "Consolider",
      when: "Dernières séances",
      text: [
        "Les séances s'espacent, pour que le changement tienne sans moi. La dernière revient sur le chemin parcouru : ce qui a changé par rapport à l'objectif de départ, et comment vous vous y êtes pris, pour savoir comment vous y prendre quand une autre difficulté se présentera.",
      ],
    },
  ] as Step[],
  faq: [
    {
      q: "Est-ce que vous allez me donner des solutions ?",
      a: "Pas toutes faites. Je vous proposerai parfois des choses précises à essayer entre deux séances. Mais c'est vous qui les essayez, qui voyez ce qu'elles changent, et qui décidez de ce que vous gardez. Ce n'est pas toujours confortable : on avance rarement en ligne droite, et certaines séances bousculent. C'est ce qui fait que le changement est le vôtre, et qu'il tient une fois l'accompagnement terminé.",
    },
    {
      q: "Pourquoi pas de 360 ?",
      a: "Un 360 recueille ce que les autres pensent de vous. C'est utile pour savoir comment vous êtes perçu, mais ça ne dit pas ce qui se passe entre vous et eux, ni comment le faire bouger. Et ça fait de vous le seul sujet du problème. Je préfère partir de situations précises : qui fait quoi, et ce qui se passe ensuite.",
    },
    {
      q: "Et pourquoi pas de test de personnalité ?",
      a: "Parce qu'un profil dit ce que vous êtes, et que je travaille sur ce que vous faites. « Je suis comme ça », « il est comme ça » : ces phrases figent une situation au lieu de la faire bouger. Elles placent le problème à l'intérieur d'une personne, alors qu'il se joue entre les personnes. Et elles donnent une bonne raison de ne rien changer. Je préfère regarder ce que chacun fait, dans des situations précises. Ça, on peut le changer.",
    },
    {
      q: "On ne cherche pas d'où vient le problème ?",
      a: "Peu. Comprendre l'origine d'un problème ne suffit pas à le faire bouger. Je cherche plutôt ce qui l'entretient aujourd'hui, parce que c'est là qu'on peut agir.",
    },
  ] as Qa[],
};

/* ---------- Offres ---------- */

export const offres = {
  intro:
    "Une seule méthode déclinée en trois formats selon qui est autour de la table : vous seul, vous et votre associé, ou votre équipe. Dans tous les cas, on part du même point : la situation qui vous amène.",
  items: [
    {
      label: "Seul",
      name: "Accompagnement individuel",
      who: "Vous venez seul, même si d'autres personnes sont concernées par la situation qui vous amène.",
      format: "Huit séances d'1h30, sur quatre à six mois. Au bureau, à Paris 2e, ou en visio.",
      price: "4 500 € HT",
      to: "/offres/individuel/",
    },
    {
      label: "À deux",
      name: "Accompagnement d'associés",
      who: "Vous venez avec votre associé.",
      format: "Huit séances de 2 heures, sur quatre à six mois. Au bureau, à Paris 2e, ou en visio.",
      price: "6 000 € HT",
      to: "/offres/associes/",
    },
    {
      label: "À trois ou plus",
      name: "Séminaire pour associés et équipes de direction",
      who: "Vous venez à plusieurs, entre associés ou en équipe de direction.",
      format:
        "Deux jours en présentiel pour explorer et faire bouger. Un mois plus tard, une séance de deux heures pour consolider.",
      price: "À partir de 12 000 € HT",
      to: "/offres/seminaire/",
    },
  ],
  faq: [
    {
      q: "Pourquoi ce prix ?",
      a: "La question pourrait être : combien vous coûte ce problème, et combien vaudrait sa résolution ? Une décision qui ne se prend pas, un associé qui finit par partir, une équipe qui s'use : une situation qui dure coûte bien plus cher qu'un accompagnement. La plupart du temps, c'est l'entreprise qui le prend en charge. Si vous le financez vous-même, parlons-en lors du premier échange.",
    },
  ] as Qa[],
};

/* ---------- Accompagnement individuel ---------- */

export const individuel = {
  lede: "Vous venez seul, pour une situation qui vous pèse.",
  situations: [
    "Votre rôle a changé d'échelle, la pression monte, et vous sentez qu'il y a une marche à passer.",
    "Avec votre associé, votre manager ou un pair, la relation est devenue tendue.",
    "On vous fait régulièrement le même feedback, ou vous vous le faites vous-même, et vous avez beau essayer, rien ne change.",
    "Vous vous demandez depuis des mois si vous devez rester ou partir.",
  ],
  pasSeul:
    "Vous vous faites accompagner individuellement, mais quand d'autres personnes sont concernées par la situation qui vous amène, on regarde aussi ce qu'elles font, et la façon dont vos réactions et les leurs se répondent. Lorsque vous changez, c'est toute la dynamique qui change.",
  steps: [
    {
      label: "Explorer",
      when: "Premières séances",
      text: ["On cerne le problème et ce qui l'entretient, jusqu'à un objectif précis : ce qui sera différent quand ce sera réglé."],
    },
    {
      label: "Faire bouger",
      when: "Ensuite",
      text: ["En séance comme entre les séances, vous vivez autrement des situations qui vous bloquaient."],
    },
    {
      label: "Consolider",
      when: "Dernières séances",
      text: [
        "Les séances s'espacent, pour que le changement tienne sans moi. La dernière revient sur ce qui a changé et sur la façon dont vous vous y êtes pris, pour savoir comment vous y prendre quand une autre difficulté se présentera.",
      ],
    },
  ] as Step[],
  pratique: "Huit séances d'1h30, sur quatre à six mois. Au bureau, à Paris 2e, ou en visio.",
  price: "4 500 € HT",
  faq: [
    {
      q: "Est-ce que mon entreprise peut financer l'accompagnement ?",
      a: "Oui, c'est fréquent. Elle sait que l'accompagnement a lieu, pas ce qui s'y dit. Quand l'accompagnement est demandé par votre manager ou par les RH, on ajoute des entretiens tripartites en début et en fin de coaching.",
    },
    {
      q: "Ça marche aussi à distance ?",
      a: "Oui, mon cadre s'adapte au distanciel, avec quelques règles pour que la séance se déroule bien.",
    },
    {
      q: "Les autres personnes concernées doivent-elles venir ?",
      a: "Non. L'accompagnement individuel se fait seul, du début à la fin. On travaille avec ce que vous faites, et la relation change parce que votre façon de réagir change. Si vous voulez travailler avec votre associé, c'est un autre format : l'accompagnement d'associés, où vous êtes tous les deux à chaque séance.",
    },
  ] as Qa[],
};

/* ---------- Accompagnement d'associés ---------- */

export const associes = {
  lede: "Vous venez avec votre associé.",
  situations: [
    "Le même désaccord revient sans cesse.",
    "Vous ne vous parlez plus que du strict nécessaire.",
    "L'un de vous a l'impression de porter plus que sa part, ou de ne plus avoir son mot à dire.",
    "L'un de vous se demande s'il veut continuer.",
    "Tout va bien, mais une étape importante arrive, et la dynamique entre vous va changer.",
  ],
  pourquoi:
    "Une relation d'associés se joue à deux : chacun réagit à ce que fait l'autre, et ces réactions s'entretiennent. En venant ensemble, chacun voit ce qui se passe entre vous, et peut y répondre autrement. Je ne cherche pas qui a raison, mais ce qui marche entre vous et ce qui ne marche pas.",
  steps: [
    {
      label: "Explorer",
      when: "Premières séances",
      text: [
        "Chacun raconte la situation telle qu'il la vit. On cerne ce qui se joue entre vous, jusqu'à un objectif commun et précis : ce qui sera différent quand ce sera réglé.",
      ],
    },
    {
      label: "Faire bouger",
      when: "Ensuite",
      text: ["En séance comme entre les séances, vous vivez autrement des situations qui vous bloquaient."],
    },
    {
      label: "Consolider",
      when: "Dernières séances",
      text: [
        "Les séances s'espacent, pour que le changement tienne sans moi. La dernière revient sur ce qui a changé et sur la façon dont vous vous y êtes pris, pour savoir comment vous y prendre quand une autre difficulté se présentera.",
      ],
    },
  ] as Step[],
  pratique: "Huit séances de 2 heures, sur quatre à six mois. Au bureau, à Paris 2e, ou en visio.",
  price: "6 000 € HT",
  faq: [
    {
      q: "Et si l'un de nous a quelque chose à vous dire sans l'autre ?",
      a: "Je vous vois toujours à deux. Si l'un de vous me dit quelque chose seul, je lui proposerai de le dire devant l'autre.",
    },
    {
      q: "Ça marche aussi à distance ?",
      a: "Oui, mon cadre s'adapte au distanciel, avec quelques règles pour que la séance se déroule bien.",
    },
  ] as Qa[],
};

/* ---------- Séminaire d'associés ---------- */

export const seminaire = {
  lede: "Vous venez à plusieurs, entre associés ou en équipe de direction.",
  situations: [
    "Votre entreprise a beaucoup grandi, et la façon dont vous fonctionniez ensemble avant ne marche plus aujourd'hui.",
    "Vous n'arrivez plus à décider ensemble : soit tout le monde doit être d'accord et rien n'avance, soit certains décident sans les autres.",
    "Des tensions s'installent entre vous : sur les rôles, sur ce que chacun apporte, sur ce que chacun attend des autres.",
    "Vous n'avez plus les mêmes ambitions pour la suite.",
    "Une levée, l'arrivée ou le départ d'un associé change l'équilibre entre vous.",
  ],
  pourquoi: [
    "Nous ne disons jamais quoi faire. Et pourtant, en sortant, les équipes font les choses autrement. Une réponse venue de l'extérieur règle un sujet, mais la dynamique qui l'avait rendu difficile reste là, et le sujet suivant demandera à nouveau une aide extérieure. C'est cette dynamique que nous travaillons. Ensuite, vous trouvez vos propres réponses, et elles tiennent.",
    "À plusieurs, ce qui se joue entre vous apparaît lorsque tout le monde est dans la même pièce, assez longtemps pour que ça se rejoue devant nous.",
    "Deux jours d'affilée, loin de l'opérationnel, donnent le temps d'aller jusqu'au bout : voir ce que chacun fait et comment ça entretient la situation, puis expérimenter sur place d'autres façons de réagir.",
  ],
  travailIntro: "Chaque séminaire est construit à partir de votre situation, pas d'un programme tout fait. Certains sujets reviennent néanmoins souvent d'un séminaire à l'autre :",
  travail: [
    "ce que vous voulez construire ensemble, et ce que chacun cherche pour lui",
    "qui décide, et comment trancher un désaccord",
    "les rôles et les périmètres de chacun",
    "la confiance entre vous, et les sujets que vous évitez",
    "ce que vous gardez de vos débuts, et ce que vous laissez derrière vous",
  ],
  coachs:
    "À partir de trois personnes à accompagner, nous animons à deux : pendant que l'une mène le travail, l'autre observe la dynamique entre vous. Tout au long des deux jours, nous croisons nos observations et ajustons le séminaire au fur et à mesure. Deux regards voient plus qu'un seul, et le travail avance plus vite.",
  steps: [
    {
      label: "Préparer",
      when: "Avant le séminaire",
      text: [
        "Une à deux séances de préparation. On définit avec vous un objectif précis : ce qui sera différent après le séminaire. Quand il y a un dirigeant, on prépare aussi avec lui le rôle qu'il va jouer.",
      ],
    },
    {
      label: "Explorer et faire bouger",
      when: "Deux jours en présentiel",
      text: [
        "À travers des exercices concrets, on met au jour ce qui se joue entre vous, on vous confronte quand c'est utile, et vous expérimentez d'autres façons de faire. Vous repartez avec un nouveau regard sur la dynamique entre vous, et sur le rôle que vous jouez chacun.",
      ],
    },
    {
      label: "Consolider",
      when: "Un mois plus tard",
      text: [
        "Une séance de deux heures pour revenir sur ce qui a changé depuis le séminaire, ce qui tient, et ce qui reste à travailler.",
      ],
    },
  ] as Step[],
  pratique: "Deux jours en présentiel, puis une séance de deux heures un mois plus tard. La préparation est comprise. Le séminaire a lieu hors de vos bureaux, dans un lieu que vous choisissez. Le lieu et les déplacements sont à votre charge. Sur demande, nous vous mettons en relation avec un dirigeant que nous avons accompagné.",
  price: "À partir de 12 000 € HT pour trois associés. Au-delà, ou pour une équipe de direction, sur devis.",
  faq: [] as Qa[],
};

/* ---------- À propos ---------- */

export const aPropos = {
  intro: [
    "J'ai passé huit ans chez BlaBlaCar. J'y ai ouvert des pays, mené des réorganisations, participé aux levées de fonds, et j'ai été Chief of Staff du CEO et membre du COMEX. J'ai vu l'entreprise passer de 50 à 700 personnes.",
    "Pendant deux ans, j'ai mené deux vies de front : quatre jours par semaine au COMEX, le cinquième en cabinet, où je recevais des patients. Je m'étais formée à la thérapie en parallèle de mon poste, et j'en reçois encore aujourd'hui.",
    "En séance, un thème revenait plus que les autres : les difficultés dans les relations. J'ai appris à les dénouer, en travaillant sur la façon dont les gens interagissent. Ces mêmes difficultés, je les retrouvais au comité exécutif, avec les mêmes conséquences sur la capacité à décider, à avancer, à se faire confiance.",
  ],
  echelleTitre: "La différence tenait à l'échelle",
  echelle: [
    "En cabinet, ce travail changeait une personne. Entre dirigeants, il pouvait changer la trajectoire d'une entreprise. J'ai décidé d'en faire mon métier.",
    "Aujourd'hui, je travaille avec l'approche systémique et stratégique, issue de l'école de Palo Alto. Elle regarde la personne dans son environnement plutôt que seule, et cherche ce qui entretient un problème plutôt que d'où il vient. D'où sa rapidité. Je continue de m'y former.",
    "Je croise donc deux regards : celui de quelqu'un qui a vécu de l'intérieur la croissance d'une start-up, et celui de la systémie, qui voit comment chacun, avec de bonnes raisons, entretient ce qui bloque.",
    "J'accompagne des fondateurs et des dirigeants, en individuel, avec leur associé ou en équipe. Au fil des accompagnements, la relation entre associés est devenue le cœur de mon travail.",
    "Un accompagnement avec moi a toujours une fin. Ce que j'aime dans ce métier, c'est de passer d'un avant à un après. Je ne veux pas être une béquille : le jour où vous n'avez plus besoin de moi, j'ai réussi.",
  ],
  pairs: {
    avant: "Je ne travaille pas seule. Je fais ce métier sous supervision. Je fais aussi partie de deux collectifs de coachs, ",
    collectifs: [
      { name: "Squadra", url: "https://squadra.team/collective/loraine-habib" },
      { name: "Side Coach", url: "https://six-dish-b48.notion.site/Loraine-HABIB-219b50b008cf8000aceeff0398bd24a2" },
    ],
    apres: ", où j'échange avec mes pairs. Et j'anime les séminaires avec une autre coach systémicienne. J'ai besoin moi aussi d'un regard extérieur, pour que mes angles morts ne deviennent jamais les vôtres.",
  },
  formations: [
    { year: "2026", school: "FSL", title: "Certificat « L'approche systémique et stratégique : plongée dans le paradigme »" },
    { year: "2024", school: "HEC Paris", title: "Certificat de Coaching Professionnel Avancé" },
    { year: "2019", school: "AEMD", title: "Certificat de Thérapeute, méthode issue de la Thérapie Centrée sur les Émotions" },
    { year: "2012", school: "EM Lyon Business School", title: "MSc in Management" },
  ],
};
