export type ResourceArticle = {
  slug: string;
  title: string;
  metaDescription: string;
  publishedDate: string;
  updatedDate?: string;
  intro: string;
  body: {
    heading: string;
    paragraphs: string[];
    list?: { ordered: boolean; items: string[] };
  }[];
  relatedLinks?: string[];
};

export const resourceArticles: ResourceArticle[] = [
  {
    slug: "cout-campagne-google-ads-meta-ads-israel",
    title: "Combien coûte une campagne Google Ads ou Meta Ads en Israël ?",
    metaDescription:
      "Comment se fixe le budget d'une campagne Google Ads ou Meta Ads en Israël : coût par clic, facteurs qui font varier le prix, et pourquoi il n'existe pas de forfait générique.",
    publishedDate: "2026-07-28",
    intro:
      "C'est la première question de la plupart des entrepreneurs francophones en Israël avant de se lancer en publicité en ligne. Il n'y a pas de réponse unique, mais voici les facteurs qui déterminent réellement le budget.",
    body: [
      {
        heading: "Le coût par clic dépend de votre secteur",
        paragraphs: [
          "Sur Google Ads comme sur Meta Ads, le coût par clic varie fortement selon la concurrence sur vos mots-clés ou votre audience. Des secteurs comme l'immobilier ou le juridique ont un coût par clic plus élevé que des mots-clés locaux peu concurrentiels, simplement parce que plus d'annonceurs enchérissent dessus.",
          "Il n'existe donc pas de tarif générique valable pour tous les secteurs : le budget se fixe en fonction de votre marché, pas d'une grille tarifaire universelle.",
        ],
      },
      {
        heading: "Le budget se fixe selon vos objectifs, pas selon un forfait",
        paragraphs: [
          "Chez Roasly, le budget publicitaire se définit avec vous lors du diagnostic gratuit, en fonction de vos objectifs de leads et du niveau de concurrence réel sur vos mots-clés ou audiences. Le seul coût fixe est celui de la gestion, discuté à ce moment-là.",
          "Ce qui ne change pas, quel que soit le budget : vous voyez exactement où va chaque shekel investi, via un dashboard en temps réel connecté directement à vos comptes publicitaires.",
        ],
      },
      {
        heading: "Ce que ça donne concrètement",
        paragraphs: [
          "À ce jour, Roasly a accompagné plus de 50 projets et géré plus de 1,8 M₪ de budget publicitaire, pour un ROAS moyen de 3,8x généré pour ses clients. Ces chiffres varient évidemment d'un compte à l'autre selon le secteur et le budget engagé, mais ils donnent un ordre de grandeur réaliste plutôt qu'une promesse abstraite.",
        ],
      },
    ],
    relatedLinks: ["generation-de-leads", "marketing-digital-tel-aviv"],
  },
  {
    slug: "delai-premiers-resultats-publicite-israel",
    title: "Combien de temps avant les premiers résultats avec une agence Google Ads ou Meta Ads ?",
    metaDescription:
      "Le calendrier réaliste d'une campagne Google Ads ou Meta Ads en Israël : quand arrivent les premiers leads, et quand le coût par lead commence à baisser.",
    publishedDate: "2026-07-28",
    updatedDate: "2026-12-24",
    intro: "Une question légitime avant de se lancer : en combien de temps une campagne devient-elle rentable ? La réponse honnête tient en deux temps. Les premiers contacts arrivent vite. La rentabilité se construit ensuite, avec des réglages fondés sur vos propres données.",
    body: [
      {
        heading: "Avant le lancement : ce qui conditionne tout le reste",
        paragraphs: [
          "Le calendrier commence avant la première annonce. Trois éléments doivent être en place : une page d'arrivée qui répond à la recherche, un suivi des formulaires, des appels et des messages WhatsApp, et un endroit où noter ce que devient chaque contact.",
          "Sans ce suivi, les premières semaines ne servent presque à rien. On voit des clics et des dépenses, mais on ne sait pas lesquels ont produit un vrai prospect. Il faut alors recommencer la collecte une fois la mesure réparée.",
        ],
      },
      {
        heading: "Semaines 1 et 2 : premiers leads et collecte de données",
        paragraphs: [
          "Les premiers leads arrivent en général dans les deux premières semaines après le lancement. Cette phase sert surtout à observer : quels mots-clés ou quelles audiences convertissent, quelles annonces attirent les bonnes personnes, à quelles heures et depuis quelles zones.",
          "C'est aussi le moment de repérer les recherches hors sujet et de les exclure. Un coût par lead élevé à ce stade n'est pas un verdict sur la campagne.",
        ],
      },
      {
        heading: "Semaines 3 et 4 : premiers tris",
        paragraphs: [
          "On commence à voir des écarts nets. Certaines annonces n'obtiennent aucun contact, certaines zones coûtent cher sans rien rapporter. On coupe ce qui ne marche pas et on déplace le budget vers ce qui répond.",
          "La qualité compte autant que le volume. Demandez-vous combien de contacts étaient réellement dans votre cible, et combien ont accepté un rendez-vous ou un devis.",
        ],
      },
      {
        heading: "Semaines 4 à 8 : la phase qui fait baisser le coût par lead",
        paragraphs: [
          "C'est sur cette période que se joue la vraie optimisation : ajustement des enchères, mots-clés négatifs, arrêt des créations qui ne convertissent pas, renforcement de celles qui marchent. Elle repose sur des données réelles plutôt que sur des hypothèses.",
        ],
      },
      {
        heading: "Pourquoi le délai varie d'une activité à l'autre",
        paragraphs: [
        ],
        list: {
          ordered: false,
          items: [
            "La demande existe-t-elle déjà ? Un patient qui cherche un dentiste est plus proche de l'action qu'une personne qui découvre votre offre sur Instagram.",
            "La durée de décision. Une réparation se décide en quelques minutes, un achat immobilier en plusieurs mois.",
            "Le budget. Avec peu de clics, il faut plus de temps pour distinguer une tendance d'un hasard.",
            "Votre réactivité. Un prospect rappelé trois jours plus tard a souvent déjà choisi quelqu'un d'autre.",
          ],
        },
      },
      {
        heading: "Ce qu'il faut regarder chaque semaine",
        paragraphs: [
          "Quatre chiffres suffisent au début : la dépense, le nombre de contacts, le coût par contact et le nombre de contacts devenus clients. Les clics et les impressions aident à diagnostiquer, mais ne disent pas si la campagne rapporte.",
        ],
      },
      {
        heading: "Pourquoi ce délai n'est pas contournable",
        paragraphs: [
          "Aucune agence sérieuse ne peut optimiser une campagne sans données à analyser. Méfiez-vous d'une promesse de résultats immédiats. Ce qui différencie une bonne gestion, c'est la fréquence d'ajustement une fois les données disponibles : chez Roasly, les campagnes sont revues chaque semaine, pas une fois par trimestre.",
        ],
      },
      {
        heading: "Exemple en Israël : 305 leads en 30 jours",
        paragraphs: [
          "Pour Noctalis, une orthèse anti-ronflement vendue en Israël, nos campagnes Meta Ads ont généré 305 leads en 30 jours, pour environ 6 080 ₪ dépensés, soit 20 ₪ par lead.",
          "Le volume a été multiplié par 2,5 après les premières itérations créatives : les visuels au-dessus du coût cible ont été coupés et les meilleurs déclinés en variantes.",
          "Il s'agit d'une campagne précise : un résultat passé ne garantit pas le vôtre. Le détail est sur la page Cas clients.",
        ],
      },
      {
        heading: "Exemple en Israël : Holy Lands, les premières semaines",
        paragraphs: [
          "Holy Lands propose un investissement foncier à Kiryat Ata. La campagne Meta Ads en hébreu, diffusée en Israël, a été lancée le 7 décembre 2026.",
          "Au 24 décembre : 49 demandes via formulaire pour environ 2 200 ₪ dépensés, soit environ 45 ₪ par demande. Ce sont des chiffres de démarrage, sur lesquels l'optimisation continue.",
          "Il s'agit de campagnes précises, chiffres arrondis au 24 décembre 2026 : ils ne garantissent pas vos résultats.",
        ],
      },
      {
        heading: "Quand s'inquiéter",
        paragraphs: [
          "Si aucun contact n'arrive après deux ou trois semaines avec un budget réellement dépensé, il ne faut pas simplement attendre. Vérifiez dans cet ordre : le suivi fonctionne-t-il, le formulaire s'envoie-t-il, les recherches déclenchées correspondent-elles à votre métier, et la page d'arrivée dit-elle clairement comment vous contacter ?",
        ],
      },
    ],
    relatedLinks: ["generation-de-leads", "cas-clients"],
  },
  {
    slug: "agence-freelance-ou-interne-israel",
    title: "Agence, freelance ou en interne : comment choisir pour son acquisition de clients en Israël ?",
    metaDescription:
      "Comparatif honnête entre agence marketing digital, freelance et gestion en interne pour les entrepreneurs francophones en Israël : ce qui change vraiment au quotidien.",
    publishedDate: "2026-07-28",
    updatedDate: "2026-12-24",
    intro: "Trois options s'offrent à un entrepreneur qui veut lancer ou reprendre sa publicité : une agence, un freelance ou la gestion en interne. Aucune n'est la meilleure dans tous les cas. Le bon choix dépend de votre budget, de votre temps et de ce qui manque dans votre chaîne d'acquisition.",
    body: [
      {
        heading: "La gestion en interne",
        paragraphs: [
          "Vous, ou un salarié, pilotez les campagnes. Vous connaissez le métier mieux que personne et réagissez vite. En contrepartie, il faut apprendre les outils, suivre leurs changements et y consacrer du temps chaque semaine.",
          "C'est adapté quand le budget est modeste, l'offre simple, et qu'une personne a réellement ce temps. Le risque est que la publicité passe après tout le reste.",
        ],
      },
      {
        heading: "Le freelance",
        paragraphs: [
          "Vous avez un interlocuteur direct qui fait le travail lui-même. C'est souvent souple. Vérifiez ce qui se passe pendant ses absences, et qui s'occupe de la page d'arrivée, du suivi et des visuels : le freelance se concentre souvent sur les annonces.",
        ],
      },
      {
        heading: "L'agence",
        paragraphs: [
          "Une agence peut réunir plusieurs compétences : annonces, page, suivi, création. Demandez qui travaillera concrètement sur votre compte et combien de temps par semaine. Une agence traditionnelle gère souvent uniquement les publicités.",
        ],
      },
      {
        heading: "Système complet ou simple gestion des publicités",
        paragraphs: [
          "Landing page, suivi, CRM et campagnes connectés évitent les angles morts entre ces éléments, qui sont souvent la vraie cause d'un coût par lead élevé. Quelle que soit l'option, quelqu'un doit être responsable de chacun.",
        ],
      },
      {
        heading: "La propriété des données",
        paragraphs: [
          "Vérifiez qui possède le compte publicitaire, le suivi et la liste des contacts. Ils devraient être à votre nom, avec un accès administrateur pour vous. Sinon, changer de prestataire peut vous faire perdre l'historique.",
        ],
      },
      {
        heading: "Rythme d'optimisation et engagement",
        paragraphs: [
          "La fréquence d'ajustement varie beaucoup : chaque semaine pour certains, chaque trimestre pour d'autres. L'engagement aussi : certains prestataires imposent 6 à 12 mois, d'autres non. Chez Roasly, les campagnes sont revues chaque semaine, sans engagement long terme.",
        ],
      },
      {
        heading: "Comparer le coût complet",
        paragraphs: [
          "Ne comparez pas seulement les honoraires. Additionnez le budget publicitaire, la page, les visuels, les outils et vos propres heures. Une solution peu chère qui vous prend une journée par semaine ne l'est pas forcément.",
        ],
      },
      {
        heading: "Les questions à poser avant de signer",
        paragraphs: [
        ],
        list: {
          ordered: true,
          items: [
            "Le compte publicitaire est-il à mon nom ?",
            "Que se passe-t-il si nous arrêtons ?",
            "Comment sont comptés les leads ?",
            "À quelle fréquence le compte est-il modifié ?",
            "Quels chiffres vais-je voir, et quand ?",
            "Qui répond quand j'ai une question ?",
          ],
        },
      },
      {
        heading: "Exemple en Israël : un système complet",
        paragraphs: [
          "Pour le programme immobilier neuf d'Uplife, la landing page, le formulaire de qualification, le CRM et les campagnes Meta Ads fonctionnaient ensemble. Seules les demandes prêtes à visiter remontaient à l'équipe commerciale.",
          "Résultat : environ 200 leads qualifiés pour 1 717 ₪ dépensés, soit 8,76 ₪ par lead.",
          "Il s'agit d'une campagne précise : un résultat passé ne garantit pas le vôtre. Le détail est sur la page Cas clients.",
        ],
      },
      {
        heading: "Comment trancher",
        paragraphs: [
          "Vous avez du temps et un besoin simple : l'interne peut suffire. Il vous manque surtout la gestion des annonces : un freelance convient. Il vous manque aussi la page, le suivi et la relation entre tous : cherchez une équipe qui prend l'ensemble en charge.",
        ],
      },
    ],
    relatedLinks: ["secteurs", "cas-clients"],
  },
  {
    slug: "publicite-generique-echoue-francophones-israel",
    title: "Pourquoi une publicité générique ne marche pas pour les francophones d'Israël",
    metaDescription:
      "Une campagne pensée pour Israël en général rate souvent l'audience francophone. Pourquoi la langue et la ville changent tout, avec des exemples concrets à Netanya et Ashdod.",
    publishedDate: "2026-09-23",
    updatedDate: "2026-12-24",
    intro: "Beaucoup de campagnes en Israël sont construites pour « le marché israélien » au sens large, puis traduites en français. Le problème n'est pas seulement la traduction : c'est l'audience qu'on manque en procédant ainsi.",
    body: [
      {
        heading: "Chercher en français n'est pas un détail",
        paragraphs: [
          "Une personne qui cherche un service en français ne tape pas les mêmes mots, ne réagit pas aux mêmes arguments et ne fait pas confiance aux mêmes signaux qu'en hébreu. Traduire mot à mot laisse passer les expressions réellement utilisées, et souvent l'intention.",
        ],
      },
      {
        heading: "Des recherches qui mélangent les langues",
        paragraphs: [
          "Un francophone d'Israël peut chercher « dentiste francophone Netanya », écrire le nom d'une ville en lettres latines avec plusieurs orthographes, ou utiliser un mot hébreu dans une phrase française. Une liste de mots-clés traduite depuis l'hébreu ne prévoit pas ces variantes.",
          "Relisez régulièrement les termes de recherche réels. Ils montrent comment vos clients parlent, ce qu'aucune traduction ne devine.",
        ],
      },
      {
        heading: "La confiance ne repose pas sur les mêmes preuves",
        paragraphs: [
          "Pour un nouvel arrivant, pouvoir expliquer sa situation dans sa langue est souvent décisif. Dites clairement qui parle français : vous, un associé, l'accueil. N'annoncez que ce que vous pouvez tenir au téléphone.",
          "Les avis rédigés en français, des explications sur les démarches locales et un contact WhatsApp rassurent davantage qu'un slogan traduit.",
        ],
      },
      {
        heading: "Des villes où l'audience francophone change la donne",
        paragraphs: [
          "Dans des villes comme Netanya ou Ashdod, la part de résidents et de nouveaux arrivants francophones justifie une stratégie dédiée. Un cabinet dentaire, une agence immobilière ou un commerce de proximité a intérêt à traiter le français comme une audience à part entière, avec son propre suivi.",
          "À l'inverse, une ville comme Haïfa a une audience plus mélangée, ce qui demande une autre approche, pas la même campagne recopiée.",
        ],
      },
      {
        heading: "La page d'arrivée doit suivre l'annonce",
        paragraphs: [
          "Une annonce en français qui mène à une page en hébreu perd une partie des visiteurs en quelques secondes. La langue doit rester la même de l'annonce au formulaire, puis jusqu'à la première réponse.",
        ],
      },
      {
        heading: "Ce que ça change dans une campagne",
        paragraphs: [
        ],
        list: {
          ordered: false,
          items: [
            "Des campagnes séparées par langue plutôt qu'une campagne bilingue.",
            "Des annonces écrites pour l'audience, pas traduites après coup.",
            "Un budget propre à chaque langue, pour que l'une n'absorbe pas l'autre.",
            "Des mots-clés négatifs dans chaque langue.",
            "Un suivi qui indique quelle langue produit quels contacts.",
          ],
        },
      },
      {
        heading: "Faut-il se limiter au français ?",
        paragraphs: [
          "Non. Selon votre activité, la clientèle hébréophone peut représenter un volume bien plus important. L'idée est de traiter chaque public séparément, puis de comparer le coût par client de chacun.",
        ],
      },
      {
        heading: "Exemple en Israël : une clinique dentaire en deux langues",
        paragraphs: [
          "Pour une clinique dentaire en Israël, les campagnes Meta Ads ont été dédoublées par langue, hébreu et français, avec un formulaire qui écarte les demandes hors zone ou hors budget.",
          "Sur environ 10 mois : plus de 400 demandes de rendez-vous, à partir de 30 ₪ la demande sur les meilleures campagnes.",
          "Il s'agit d'une campagne précise : un résultat passé ne garantit pas le vôtre. Le détail est sur la page Cas clients.",
        ],
      },
      {
        heading: "Exemple : BH Nadlan, de l'immobilier en Israël expliqué en français",
        paragraphs: [
          "BH Nadlan accompagne des francophones dans l'achat immobilier en Israël. Les campagnes Meta Ads de génération de leads sont rédigées en français et diffusées en France : des annonces sur des biens précis à Jérusalem ou Tel Aviv, des extraits de podcast sur les questions d'achat, et un rappel en français.",
          "Depuis le 21 octobre 2026 : plus de 300 demandes via les formulaires Meta, pour environ 4 000 ₪ dépensés, soit environ 12 ₪ par demande.",
          "Il s'agit de campagnes précises, chiffres arrondis au 24 décembre 2026 : ils ne garantissent pas vos résultats.",
        ],
      },
      {
        heading: "Trois questions à poser à votre prestataire",
        paragraphs: [
        ],
        list: {
          ordered: true,
          items: [
            "Les campagnes françaises et hébraïques sont-elles séparées ?",
            "Qui écrit les annonces en français, et d'après quelles recherches ?",
            "Puis-je voir le coût par lead de chaque langue ?",
          ],
        },
      },
    ],
    relatedLinks: ["cas-clients", "marketing-digital-netanya", "marketing-digital-ashdod", "generation-de-leads"],
  },
  {
    slug: "google-ads-ou-meta-ads-demarrer-israel",
    title: "Google Ads ou Meta Ads : lequel choisir pour démarrer en Israël ?",
    metaDescription:
      "Google Ads capte une demande qui existe déjà, Meta Ads la crée. Comment choisir le bon canal pour démarrer selon votre activité en Israël.",
    publishedDate: "2026-09-23",
    intro:
      "C'est souvent la première question avant de se lancer : Google Ads ou Meta Ads ? La bonne réponse dépend moins de la plateforme la plus à la mode que de la manière dont vos clients cherchent réellement une solution comme la vôtre.",
    body: [
      {
        heading: "Google Ads : capter une demande qui existe déjà",
        paragraphs: [
          "Google Ads fonctionne bien quand vos clients savent déjà qu'ils ont besoin de votre service et le recherchent activement : un cabinet dentaire, un avocat, un artisan, un service d'urgence. Vous captez une intention déjà formée, ce qui donne en général un taux de conversion plus élevé, mais à un coût par clic qui reflète cette demande existante.",
        ],
      },
      {
        heading: "Meta Ads : créer la demande avant qu'elle ne cherche",
        paragraphs: [
          "Meta Ads (Facebook et Instagram) fonctionne différemment : vous ne captez pas une recherche, vous créez l'envie chez quelqu'un qui ne cherchait pas encore activement. C'est plus adapté à des produits ou services moins évidents à chercher spontanément, ou pour construire la notoriété avant qu'un besoin devienne urgent.",
        ],
      },
      {
        heading: "Comment trancher selon votre activité",
        paragraphs: [
          "Si votre activité répond à un besoin déjà identifié par le client (santé, réparation, service juridique), commencer par Google Ads donne en général des résultats plus rapides à suivre. Si votre activité repose sur la découverte ou l'achat impulsif, Meta Ads est souvent plus efficace en premier.",
          "Chez Roasly, on ne lance pas les deux canaux en même temps par défaut : on commence par celui qui correspond le mieux à votre cycle de décision, et on ajoute le second une fois que le premier est rentable et suivi correctement, sur le même dashboard.",
        ],
      },
    ],
    relatedLinks: [
      "google-ads-tel-aviv",
      "meta-ads-tel-aviv",
      "marketing-digital-avocats",
      "marketing-digital-dentistes",
      "marketing-digital-immobilier",
      "cas-clients",
    ],
  },
  {
    slug: "erreurs-cout-par-lead-petite-entreprise-israel",
    title: "5 erreurs qui plombent le coût par lead d'une petite entreprise en Israël",
    metaDescription:
      "Les erreurs les plus fréquentes qui font grimper le coût par lead d'une petite entreprise en Israël, et comment les corriger concrètement.",
    publishedDate: "2026-09-23",
    updatedDate: "2026-12-24",
    intro: "Un coût par lead élevé n'est pas une fatalité liée au secteur ou à la concurrence. Il vient souvent de quelques erreurs de structure. Voici les cinq à vérifier, avec un test simple pour chacune.",
    body: [
      {
        heading: "D'abord, savoir ce que vous mesurez",
        paragraphs: [
          "Le coût par lead se calcule simplement : la dépense publicitaire divisée par le nombre de contacts obtenus. Le piège est dans le mot « contact ». Un appel raté, une demande d'emploi et une demande de devis ne valent pas la même chose. Comptez à part les contacts qualifiés, ceux à qui vous pourriez réellement vendre.",
        ],
      },
      {
        heading: "1. Un suivi des conversions cassé ou incomplet",
        paragraphs: [
          "Sans suivi des formulaires, des appels et du CRM, impossible de savoir quel mot-clé ou quelle audience génère des leads. On optimise à l'aveugle, et on coupe parfois des campagnes qui marchaient parce que leurs conversions n'étaient pas comptées.",
          "Le test : remplissez votre propre formulaire depuis un téléphone, cliquez sur le bouton d'appel, puis vérifiez que les deux apparaissent dans vos statistiques.",
        ],
      },
      {
        heading: "2. Un ciblage géographique trop large",
        paragraphs: [
          "Cibler tout le pays quand votre clientèle vient d'une ville ou d'un quartier fait payer des clics qui ne peuvent pas convertir. Attention aussi au réglage de zone, qui peut inclure des personnes seulement intéressées par la zone, sans y être présentes.",
          "Le test : ouvrez le rapport géographique et repérez les villes qui dépensent sans jamais produire de client.",
        ],
      },
      {
        heading: "3. L'absence de mots-clés négatifs",
        paragraphs: [
          "Sans liste entretenue, une campagne Google Ads capte des recherches hors sujet : offres d'emploi, formations, contenu gratuit, concurrents. Ce budget fait monter le coût par lead réel.",
          "Le test : lisez les termes de recherche des 30 derniers jours. Chaque terme que vous n'auriez jamais payé volontairement est un négatif à ajouter. En Israël, faites cette lecture en français, en hébreu et en anglais.",
        ],
      },
      {
        heading: "4. Une seule campagne pour des intentions très différentes",
        paragraphs: [
          "Regrouper toutes les recherches empêche d'ajuster les enchères selon la valeur de chacune. « Dentiste urgence Netanya » et « prix d'un implant » ne demandent ni la même annonce ni la même page.",
          "Le test : une annonce répond-elle précisément à la recherche qui la déclenche ? Sinon, séparez par intention et par langue.",
        ],
      },
      {
        heading: "5. Optimiser une fois par trimestre au lieu d'une fois par semaine",
        paragraphs: [
          "Le coût par lead baisse quand quelqu'un ajuste les enchères, coupe ce qui ne marche pas et renforce ce qui fonctionne. Une révision trimestrielle laisse des semaines de budget mal employé s'accumuler.",
          "Le test : consultez l'historique des modifications du compte. S'il est vide depuis des semaines, personne ne le pilote.",
        ],
      },
      {
        heading: "Et après le clic ?",
        paragraphs: [
          "Deux problèmes ne se voient pas dans le compte publicitaire. Le premier est une page lente ou confuse sur mobile, qui perd les visiteurs avant qu'ils vous écrivent. Le second est un rappel trop tardif : le lead est payé, mais il part chez un concurrent.",
          "Mesurez le délai entre la demande et votre réponse. C'est souvent le réglage le moins cher à améliorer.",
        ],
      },
      {
        heading: "Exemple en Israël : séparer par intention",
        paragraphs: [
          "Pour le programme immobilier neuf d'Uplife, nous avons séparé les campagnes Meta Ads par intention d'achat. Le coût par lead allait de 6,20 ₪ (retargeting des visiteurs) à 8,10 ₪ (investisseurs), 9,40 ₪ (primo-accédants) et 9,80 ₪ (familles).",
          "Au total : environ 200 leads qualifiés pour 1 717 ₪ dépensés. Sans cette séparation, ces écarts n'auraient pas été visibles.",
          "Il s'agit d'une campagne précise : un résultat passé ne garantit pas le vôtre. Le détail est sur la page Cas clients.",
        ],
      },
      {
        heading: "Par où commencer",
        paragraphs: [
          "Dans l'ordre : le suivi, puis le ciblage et les négatifs, puis la structure. Corriger la structure sans mesure fiable revient à déplacer le budget au hasard.",
        ],
      },
    ],
    relatedLinks: ["generation-de-leads", "cas-clients", "marketing-digital-tel-aviv"],
  },
  {
    slug: "premiers-clients-israel-francophone",
    title: "Trouver ses premiers clients en Israël quand on est francophone",
    metaDescription:
      "Comment un entrepreneur francophone trouve ses premiers clients en Israël : choisir sa clientèle, la langue, les premiers canaux et ce qu'il faut mesurer.",
    publishedDate: "2026-11-15",
    updatedDate: "2026-12-24",
    intro: "Vous venez de lancer votre activité en Israël, votre réseau est encore petit et vous parlez français avant l'hébreu. Vous pouvez trouver vos premiers clients sans disperser votre budget, à condition d'avancer dans le bon ordre.",
    body: [
      {
        heading: "Choisir une clientèle avant de choisir un canal",
        paragraphs: [
          "Décidez qui vous voulez servir : la communauté francophone, une clientèle hébréophone, ou les deux. Chaque choix change la langue, le message et les canaux. Commencer par un seul public évite de diluer vos efforts et donne un résultat lisible.",
          "Soyez précis. « Les francophones » reste large. « Les familles francophones de Netanya qui cherchent un orthodontiste » permet d'écrire une annonce et une page qui parlent à quelqu'un.",
        ],
      },
      {
        heading: "Préparer ce que le prospect verra",
        paragraphs: [
          "Avant de payer pour du trafic, vérifiez trois choses. Votre offre se comprend en une phrase. On peut vous joindre en un geste, par téléphone ou WhatsApp. Quelques preuves sont visibles : avis, réalisations, diplômes ou autorisations d'exercer.",
        ],
      },
      {
        heading: "Commencer là où l'on vous cherche déjà",
        paragraphs: [
          "Pour un service local, votre fiche Google Business Profile et quelques recherches précises (métier, ville, « en français ») touchent des clients prêts à appeler. La demande existe déjà, vous n'avez pas à la créer.",
          "Remplissez la fiche complètement : catégorie exacte, horaires, zone desservie, photos, description en français et en hébreu. Demandez un avis à chaque client satisfait.",
        ],
      },
      {
        heading: "Faire jouer le réseau francophone, sans en dépendre",
        paragraphs: [
          "Les groupes et associations francophones, les recommandations et les partenaires (comptables, avocats, agents immobiliers) sont de vraies sources de clients. Proposez un échange utile aux partenaires plutôt qu'une simple demande de recommandation.",
          "Ces sources sont irrégulières : utiles pour démarrer, rarement suffisantes pour croître. Une publicité régulière comble les creux.",
        ],
      },
      {
        heading: "Lancer une première publicité, petite et ciblée",
        paragraphs: [
          "Si vos clients cherchent déjà votre service, commencez par Google Ads sur quelques recherches précises. Si votre offre se découvre plus qu'elle ne se cherche, testez Meta Ads avec deux ou trois messages différents.",
          "Un seul canal, une seule zone, une seule page : vous saurez d'où viennent les résultats.",
        ],
      },
      {
        heading: "Répondre vite, et dans la bonne langue",
        paragraphs: [
          "Les premiers clients se gagnent souvent sur la réactivité. Répondez le jour même, dans la langue du message reçu. Préparez à l'avance une réponse courte avec vos disponibilités et la prochaine étape.",
        ],
      },
      {
        heading: "Ajouter l'hébreu quand le français plafonne",
        paragraphs: [
          "La communauté francophone est un bon point de départ, mais un marché limité. Quand vos campagnes en français tournent bien, une page et des annonces en hébreu ouvrent une clientèle plus large. Testez-les à part, et faites relire les textes par un natif.",
        ],
      },
      {
        heading: "Mesurer dès le premier shekel",
        paragraphs: [
          "Notez d'où vient chaque contact, ce qu'il a coûté et ce qu'il est devenu. Une feuille de suivi suffit au départ. C'est ce suivi qui dira quoi continuer, quoi couper et quand changer de canal.",
        ],
      },
      {
        heading: "Exemple en Israël : tester plusieurs messages",
        paragraphs: [
          "Pour Noctalis, un produit de santé lancé auprès du grand public en Israël, plusieurs angles ont été testés en parallèle avec Meta Ads. Le témoignage de couple a produit des leads à 17 ₪, le carrousel produit à 25 ₪.",
          "Chaque demande était rappelée sous 2 heures avec un script de qualification. Au total : 305 leads en 30 jours.",
          "Il s'agit d'une campagne précise : un résultat passé ne garantit pas le vôtre. Le détail est sur la page Cas clients.",
        ],
      },
      {
        heading: "Un ordre simple pour le premier mois",
        paragraphs: [
        ],
        list: {
          ordered: true,
          items: [
            "Définir un client précis et une offre.",
            "Compléter la fiche Google et la page de contact.",
            "Contacter partenaires et associations.",
            "Lancer une petite campagne sur un seul canal.",
            "Faire le point : quels contacts sont devenus clients, et d'où venaient-ils ?",
          ],
        },
      },
    ],
    relatedLinks: ["cas-clients", "secteurs", "generation-de-leads", "publicite-en-hebreu", "marketing-digital-tel-aviv"],
  },
];
