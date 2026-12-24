export type ArtKind = "calendar" | "funnel" | "path" | "languages" | "choice" | "budget" | "channels";

export type Visual = { title: string; note?: string } & (
  | { type: "stats"; items: { value: string; label: string }[] }
  | { type: "timeline"; steps: { when?: string; title: string; text: string }[] }
  | { type: "flow"; steps: { title: string; text: string }[] }
  | { type: "bars"; items: { label: string; value: number; display: string }[] }
  | { type: "cards"; items: { title: string; text: string }[] }
  | { type: "table"; columns: string[]; rows: string[][] }
);

export type ArticleExtras = {
  art: ArtKind;
  keyPoints: string[];
  /** Placé après la section dont le titre commence par `after`. */
  blocks: { after: string; visual?: Visual; heading?: string; paragraphs?: string[] }[];
};

const REAL = "Campagnes réelles, secteurs différents, chiffres arrondis. Un résultat passé ne garantit pas le vôtre.";

export const articleExtras: Record<string, ArticleExtras> = {
  "cout-campagne-google-ads-meta-ads-israel": {
    art: "budget",
    keyPoints: [
      "Il n'existe pas de tarif unique : le coût dépend du secteur, de l'offre et de la concurrence.",
      "Le budget publicitaire et les frais de gestion sont deux dépenses distinctes.",
      "Le bon chiffre à suivre est le coût par client, pas le coût par clic.",
    ],
    blocks: [
      {
        after: "Le coût par clic",
        visual: {
          type: "bars",
          title: "Coût par lead observé sur nos campagnes liées à Israël",
          items: [
            { label: "Programme immobilier neuf (Meta Ads)", value: 8.76, display: "8,76 ₪" },
            { label: "Immobilier en Israël, annonces en français diffusées en France (Meta Ads)", value: 12, display: "≈ 12 ₪" },
            { label: "E-commerce santé (Meta Ads)", value: 20, display: "20 ₪" },
            { label: "Clinique dentaire, meilleures campagnes (Meta Ads)", value: 30, display: "dès 30 ₪" },
            { label: "Investissement foncier, démarrage (Meta Ads)", value: 45, display: "≈ 45 ₪" },
          ],
          note: "Ces offres ne sont pas comparables entre elles : un lead foncier et un lead e-commerce n'ont pas la même valeur. " + REAL,
        },
      },
      {
        after: "Le budget se fixe",
        heading: "Calculer le budget à l'envers",
        paragraphs: [
          "Partez du résultat voulu plutôt que de la dépense. Combien de nouveaux clients voulez-vous par mois ? Combien de contacts faut-il pour obtenir un client ? Combien pouvez-vous payer pour un contact sans perdre d'argent ?",
          "Le budget publicitaire de départ est alors le nombre de contacts visés multiplié par le coût par contact estimé. Ce coût ne se connaît vraiment qu'après les premières semaines de diffusion.",
        ],
        visual: {
          type: "flow",
          title: "Exemple fictif, pour comprendre le calcul",
          steps: [
            { title: "Objectif : 5 clients par mois", text: "le point de départ" },
            { title: "1 contact sur 10 devient client", text: "il faut donc 50 contacts" },
            { title: "Coût supposé : 40 ₪ par contact", text: "hypothèse à vérifier en diffusion" },
            { title: "Budget publicitaire : 2 000 ₪", text: "hors frais de gestion" },
          ],
          note: "Ces valeurs sont inventées pour illustrer la méthode. Ce ne sont ni des tarifs ni des résultats attendus.",
        },
      },
    ],
  },
  "delai-premiers-resultats-publicite-israel": {
    art: "calendar",
    keyPoints: [
      "Les premiers leads arrivent en général dans les deux premières semaines.",
      "Le coût par lead s'améliore surtout entre la 4e et la 8e semaine.",
      "Sans suivi des conversions dès le départ, le calendrier repart de zéro.",
    ],
    blocks: [
      {
        after: "Avant le lancement",
        visual: {
          type: "timeline",
          title: "Les 8 premières semaines",
          steps: [
            { when: "Avant le lancement", title: "Installer la mesure", text: "Page d'arrivée, suivi des formulaires, appels et WhatsApp, suivi des contacts." },
            { when: "Semaines 1 et 2", title: "Premiers leads", text: "On observe quelles audiences, quels mots-clés et quelles annonces répondent." },
            { when: "Semaines 3 et 4", title: "Premiers tris", text: "On coupe ce qui ne produit rien et on déplace le budget." },
            { when: "Semaines 4 à 8", title: "Optimisation", text: "Enchères, mots-clés négatifs, nouvelles créations : le coût par lead baisse." },
          ],
        },
      },
      {
        after: "Exemple en Israël : 305",
        visual: {
          type: "stats",
          title: "E-commerce santé, 30 jours de Meta Ads",
          items: [
            { value: "305", label: "leads en 30 jours" },
            { value: "20 ₪", label: "coût moyen par lead" },
            { value: "×2,5", label: "volume après les premières itérations créatives" },
          ],
          note: REAL,
        },
      },
    ],
  },
  "erreurs-cout-par-lead-petite-entreprise-israel": {
    art: "funnel",
    keyPoints: [
      "Réparez la mesure avant de toucher au budget.",
      "Excluez chaque semaine les recherches hors sujet.",
      "Mesurez aussi ce qui se passe après le clic, jusqu'au rappel.",
    ],
    blocks: [
      {
        after: "D'abord",
        visual: {
          type: "flow",
          title: "Où le budget se perd, de l'annonce au client",
          steps: [
            { title: "Ciblage", text: "zone trop large, recherches hors sujet" },
            { title: "Annonce", text: "un même message pour des intentions différentes" },
            { title: "Page d'arrivée", text: "lente ou confuse sur mobile" },
            { title: "Rappel", text: "trop tardif : le prospect est parti" },
          ],
        },
      },
      {
        after: "Exemple en Israël",
        visual: {
          type: "bars",
          title: "Programme immobilier neuf : coût par lead selon l'intention",
          items: [
            { label: "Retargeting des visiteurs", value: 6.2, display: "6,20 ₪" },
            { label: "Investisseurs", value: 8.1, display: "8,10 ₪" },
            { label: "Primo-accédants", value: 9.4, display: "9,40 ₪" },
            { label: "Familles, 4 pièces", value: 9.8, display: "9,80 ₪" },
          ],
          note: "Plus la barre est courte, moins le lead coûte cher. " + REAL,
        },
      },
    ],
  },
  "premiers-clients-israel-francophone": {
    art: "path",
    keyPoints: [
      "Choisissez un client précis avant de choisir un canal.",
      "Commencez là où la demande existe déjà.",
      "Notez l'origine de chaque contact dès le premier jour.",
    ],
    blocks: [
      {
        after: "Choisir une clientèle",
        visual: {
          type: "timeline",
          title: "Votre premier mois",
          steps: [
            { when: "Semaine 1", title: "Cibler", text: "Un client précis, une offre claire, une page de contact." },
            { when: "Semaine 2", title: "Être trouvable", text: "Fiche Google complète, premiers avis, partenaires contactés." },
            { when: "Semaine 3", title: "Diffuser", text: "Une petite campagne, un seul canal, une seule zone." },
            { when: "Semaine 4", title: "Faire le point", text: "Quels contacts sont devenus clients, et d'où venaient-ils ?" },
          ],
          note: "Rythme indicatif, à adapter à votre activité.",
        },
      },
      {
        after: "Exemple en Israël",
        visual: {
          type: "bars",
          title: "E-commerce santé : coût par lead selon le message",
          items: [
            { label: "Témoignage de couple", value: 17, display: "17 ₪" },
            { label: "Vidéo d'une nuit de sommeil", value: 20, display: "20 ₪" },
            { label: "Comparatif de solutions", value: 22, display: "22 ₪" },
            { label: "Carrousel produit", value: 25, display: "25 ₪" },
          ],
          note: REAL,
        },
      },
    ],
  },
  "publicite-generique-echoue-francophones-israel": {
    art: "languages",
    keyPoints: [
      "Une campagne par langue, avec son budget et son suivi.",
      "La langue reste la même de l'annonce au premier rappel.",
      "Les termes de recherche réels valent mieux qu'une traduction.",
    ],
    blocks: [
      {
        after: "La confiance",
        visual: {
          type: "table",
          title: "Campagne traduite ou campagne pensée en français",
          columns: ["Point", "Traduite", "Pensée pour les francophones"],
          rows: [
            ["Mots-clés", "Repris de l'hébreu", "Issus des recherches réelles"],
            ["Annonces", "Mot à mot", "Écrites pour ce public"],
            ["Page d'arrivée", "Souvent en hébreu", "Dans la langue de l'annonce"],
            ["Suivi", "Résultats mélangés", "Coût par lead visible par langue"],
          ],
        },
      },
      {
        after: "La page d'arrivée",
        visual: {
          type: "flow",
          title: "Le parcours en français, sans rupture",
          steps: [
            { title: "Recherche", text: "en français" },
            { title: "Annonce", text: "écrite en français" },
            { title: "Page et formulaire", text: "en français" },
            { title: "Rappel", text: "par une personne qui parle français" },
          ],
        },
      },
    ],
  },
  "agence-freelance-ou-interne-israel": {
    art: "choice",
    keyPoints: [
      "Le bon choix dépend de votre temps, de votre budget et de ce qui vous manque.",
      "Le compte publicitaire et les données doivent être à votre nom.",
      "Comparez le coût complet, vos heures comprises.",
    ],
    blocks: [
      {
        after: "L'agence",
        visual: {
          type: "table",
          title: "Les trois options côte à côte",
          columns: ["Critère", "Interne", "Freelance", "Agence"],
          rows: [
            ["Votre temps", "Élevé", "Faible à moyen", "Faible à moyen"],
            ["Compétences réunies", "Selon l'équipe", "Surtout les annonces", "Souvent plusieurs"],
            ["Continuité en cas d'absence", "Fragile", "À vérifier", "À vérifier, souvent assurée"],
            ["À contrôler", "Le temps réellement disponible", "Page et suivi", "Qui travaille sur votre compte"],
          ],
          note: "Tendances générales : chaque prestataire est différent.",
        },
      },
      {
        after: "Comparer le coût",
        visual: {
          type: "cards",
          title: "Ce qui compose le coût complet",
          items: [
            { title: "Budget publicitaire", text: "Payé à Google ou à Meta." },
            { title: "Gestion", text: "Honoraires, ou salaire en interne." },
            { title: "Production", text: "Page d'arrivée, visuels, vidéos, outils." },
            { title: "Votre temps", text: "Briefs, validations, rappels des prospects." },
          ],
        },
      },
    ],
  },
  "google-ads-ou-meta-ads-demarrer-israel": {
    art: "channels",
    keyPoints: [
      "Google Ads répond à une demande, Meta Ads la suscite.",
      "Un seul canal au départ, pour lire les résultats.",
      "Le second canal s'ajoute quand le premier est suivi et rentable.",
    ],
    blocks: [
      {
        after: "Meta Ads",
        visual: {
          type: "table",
          title: "Google Ads et Meta Ads en un coup d'œil",
          columns: ["Point", "Google Ads", "Meta Ads"],
          rows: [
            ["Le client", "Cherche activement", "Découvre votre offre"],
            ["L'élément décisif", "Les mots-clés et la page", "Le visuel et le message"],
            ["Exemples", "Dentiste, avocat, urgence", "Produit nouveau, achat coup de cœur"],
            ["Erreur fréquente", "Oublier les mots-clés négatifs", "Garder trop longtemps la même création"],
          ],
        },
      },
      {
        after: "Comment trancher",
        heading: "Une question pour décider",
        paragraphs: [
          "Vos clients tapent-ils déjà le nom de votre service dans Google ? Si oui, commencez par là. S'ils ne savent pas encore que votre solution existe, ou ne pensent pas à la chercher, commencez par Meta Ads.",
        ],
        visual: {
          type: "cards",
          title: "Par où commencer",
          items: [
            { title: "La demande existe déjà", text: "Santé, réparation, service juridique : Google Ads d'abord." },
            { title: "La demande est à créer", text: "Découverte, produit visuel, nouvelle offre : Meta Ads d'abord." },
          ],
        },
      },
    ],
  },
};
