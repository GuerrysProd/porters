/* =============================================================
   THE PORTERS — Données de contenu (source unique de vérité)
   -------------------------------------------------------------
   Toutes les valeurs proviennent du site réel porters.fr (cf. /docs/audit.md).
   Les éléments non confirmés sont marqués A_VALIDER pour être contrôlés
   avant mise en ligne. Pour modifier un texte ou un chiffre du site,
   c'est ICI (cf. /docs/guide-prise-en-main.md).
   ============================================================= */

export const A_VALIDER = "[À VALIDER]";

export const company = {
  name: "The PORTERS",
  baseline: "L'atelier du Portage Salarial",
  signature: "100 % en ligne, 100 % humain", // esprit confirmé ; formule exacte à valider
  signatureAValider: true,
  foundedYear: 2016,
  capital: "50 000 €",
  siret: "82895473500027",
  federation: "FEPS — Fédération Européenne du Portage Salarial",
  satisfaction: 97, // % de collaborateurs satisfaits (confirmé)
  startHours: 24, // démarrage en 24 h ouvrables (confirmé)
  phone: A_VALIDER, // non exposé clairement sur le site
  email: A_VALIDER,
  url: "https://porters.fr",
} as const;

/** Les 4 S — confirmés en sous-titre d'accueil */
export const fourS = [
  { letter: "S", title: "Simplicité", text: "Une activité 100 % en ligne : saisie, tableau de bord, facturation, sans paperasse." },
  { letter: "S", title: "Souplesse", text: "Vous négociez vos missions et vos conditions ; nous nous adaptons à votre rythme." },
  { letter: "S", title: "Service", text: "Un chargé d'affaires dédié, du coaching RH et un réseau collaboratif à vos côtés." },
  { letter: "S", title: "Sécurité", text: "Le statut de salarié : chômage, retraite, prévoyance, mutuelle et formation." },
] as const;

/** 3 promesses — confirmées sur l'accueil, reformulées orientées bénéfice */
export const promises = [
  {
    key: "revenus",
    kicker: "Revenus",
    title: "Optimisez vos revenus",
    text: "Un taux de restitution optimal, l'avance sur salaire incluse et la déduction de vos frais professionnels.",
    icon: "coins",
  },
  {
    key: "liberte",
    kicker: "Liberté",
    title: "Libérez-vous de l'administratif",
    text: "Devis, factures, relances, paie, déclarations : on s'occupe de tout. Vous, vous faites votre métier.",
    icon: "feather",
  },
  {
    key: "securite",
    kicker: "Sécurité",
    title: "Gardez votre statut de salarié",
    text: "Indépendant dans vos missions, salarié dans vos droits : chômage, retraite, prévoyance et mutuelle.",
    icon: "shield",
  },
] as const;

/** Comment ça marche — 3 étapes (confirmées sur la page portage) */
export const steps = [
  {
    n: 1,
    title: "Vous négociez votre mission",
    text: "Vous trouvez votre client, fixez votre TJM et vos conditions. Vous restez maître de votre activité.",
  },
  {
    n: 2,
    title: "Nous gérons l'administratif",
    text: "The PORTERS transforme votre chiffre d'affaires en salaire : facturation, paie, charges, déclarations.",
  },
  {
    n: 3,
    title: "Vous touchez un salaire",
    text: "Vous recevez votre rémunération chaque mois, avec tous les avantages sociaux du salariat.",
  },
] as const;

/** Avantages inclus (confirmés sur la page portage) */
export const advantages = [
  { label: "Assurance chômage", icon: "umbrella" },
  { label: "Retraite", icon: "clock" },
  { label: "Prévoyance", icon: "heart-pulse" },
  { label: "Mutuelle santé", icon: "cross" },
  { label: "Formation & coaching RH", icon: "graduation" },
  { label: "Frais pro déductibles", icon: "receipt" },
  { label: "Avance sur salaire incluse", icon: "wallet" },
  { label: "Assurances professionnelles", icon: "badge" },
  { label: "Réseau collaboratif", icon: "users" },
  { label: "Tarifs partenaires", icon: "tag" },
  { label: "Démarrage en 24 h", icon: "bolt" },
  { label: "Sécurité Sociale", icon: "shield" },
] as const;

/** Barre de confiance (chiffres clés confirmés) */
export const trustStats = [
  { value: 2016, label: "Depuis", suffix: "", format: "year" },
  { value: 97, label: "Collaborateurs satisfaits", suffix: " %", format: "int" },
  { value: 24, label: "Pour démarrer", suffix: " h", format: "int" },
  { value: 6, label: "Agences en France", suffix: "", format: "int", aValider: true }, // brief = 6 ; site = 3 confirmées
] as const;

/** Agences — 3 confirmées + 3 placeholders du brief à valider */
export const agencies = [
  { city: "Paris", region: "Île-de-France", address: "26 rue de Berri", zip: "75008", confirmed: true, lat: 48.8721, lng: 2.3009 },
  { city: "Lyon", region: "Auvergne-Rhône-Alpes", address: "4 place Amédée Bonnet", zip: "69002", confirmed: true, lat: 45.7546, lng: 4.8267 },
  { city: "Montpellier", region: "Occitanie", address: "120 rue de Thor", zip: "34000", confirmed: true, lat: 43.5912, lng: 3.8997 },
  { city: "Marseille / Aix", region: "PACA", address: A_VALIDER, zip: "", confirmed: false, lat: 43.2965, lng: 5.3698 },
  { city: "Bordeaux", region: "Nouvelle-Aquitaine", address: A_VALIDER, zip: "", confirmed: false, lat: 44.8378, lng: -0.5792 },
  { city: "Lille", region: "Hauts-de-France", address: A_VALIDER, zip: "", confirmed: false, lat: 50.6292, lng: 3.0573 },
] as const;

/** Témoignages — 3 confirmés sur l'accueil */
export const testimonials = [
  {
    name: "Delphine",
    role: "Product Owner",
    city: "Paris",
    quote: "Je me concentre sur mes missions, The PORTERS gère tout le reste. Et je continue à cotiser pour ma retraite et mon chômage.",
    confirmed: true,
  },
  {
    name: "Chloé",
    role: "DSI",
    city: "Toulouse",
    quote: "Le passage en portage a été simple et rapide. J'ai gardé ma liberté de consultante sans perdre la sécurité du salariat.",
    confirmed: true,
  },
  {
    name: "Andy P.",
    role: "Chef de projet digital",
    city: "",
    quote: "Un interlocuteur dédié, une plateforme claire, des paies à l'heure. Exactement ce que je cherchais.",
    confirmed: true,
  },
] as const;

/** Offre parrainage (confirmée) */
export const referral = {
  amount: "200 €",
  format: "en chèques cadeaux",
  condition: "lorsque votre filleul atteint 7 500 € de prestations facturées",
} as const;

/** Navigation principale */
export interface NavChild { label: string; href: string; }
export interface NavItem { label: string; href: string; children?: NavChild[]; }

export const nav: NavItem[] = [
  {
    label: "Le portage salarial",
    href: "/portage-salarial-sur-mesure/",
    children: [
      { label: "Comment ça marche", href: "/portage-salarial-sur-mesure/#etapes" },
      { label: "Pour les consultants", href: "/portage-salarial-sur-mesure/#consultants" },
      { label: "Services aux entreprises", href: "/portage-salarial-sur-mesure/#entreprises" },
      { label: "Avantages & protection", href: "/portage-salarial-sur-mesure/#avantages" },
    ],
  },
  {
    label: "The PORTERS",
    href: "/qui-sommes-nous/",
    children: [
      { label: "Qui sommes-nous", href: "/qui-sommes-nous/" },
      { label: "Nos agences", href: "/agences/" },
      { label: "Parrainage", href: "/parrainage/" },
      { label: "Recrutement", href: "/recrutement/" },
    ],
  },
  {
    label: "Ressources",
    href: "/ressources/",
    children: [
      { label: "Blog", href: "/ressources/blog/" },
      { label: "Livres blancs", href: "/ressources/livres-blancs/" },
      { label: "FAQ", href: "/ressources/faq/" },
    ],
  },
  { label: "Contact", href: "/contact/" },
];
