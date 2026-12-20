// Anonymized public summaries from the owner’s case records.
export const caseStudies = {
  C01: {
    title: "Préparation de bureaux neufs",
    place: "Aïn Sebaâ, Casablanca",
    summary: "VITRIX a nettoyé les sols, les sanitaires et les surfaces après travaux. La vitrerie intérieure et extérieure a été chiffrée séparément.",
    historical: "2 050 DH au total, dont 1 150 DH pour le nettoyage général, 350 DH pour les vitres intérieures et 550 DH pour les extérieures.",
    link: { href: "/nettoyage-fin-de-chantier-casablanca", label: "Nettoyage après travaux à Casablanca" },
  },
  C02: {
    title: "Remise en état d’une villa après travaux",
    place: "Dar Bouazza",
    summary: "Huit personnes ont été mobilisées pour cette intervention, notamment pour les sols à la monobrosse, les sanitaires, les vitrages et les escaliers. Deux intervenants sont revenus pour les retouches.",
    historical: "5 800 DH pour cette intervention.",
    link: { href: "/nettoyage-fin-de-chantier-dar-bouazza", label: "Nettoyage après travaux à Dar Bouazza" },
  },
  C03: {
    title: "Vitrages de villa après construction",
    place: "Dar Bouazza",
    summary: "Une remise en état approfondie des vitrages a précédé un second passage, puis un entretien régulier. Des finitions et un contrôle des vitrages ont été effectués.",
    historical: "3 200 DH pour la remise en état, 700 DH pour le second passage puis 550 DH par mois pour l’entretien convenu.",
    link: { href: "/nettoyage-vitres-dar-bouazza", label: "Nettoyage de vitres à Dar Bouazza" },
  },
  C04: {
    title: "Nettoyage de 36 panneaux photovoltaïques",
    summary: "Le nettoyage de l’installation a été réalisé en six heures lors de cette intervention.",
    historical: "792 DH au total, soit 22 DH par panneau pour cette intervention.",
    link: { href: "/nettoyage-panneaux-solaires-casablanca", label: "Nettoyage de panneaux photovoltaïques" },
  },
} as const;

export type CaseId = keyof typeof caseStudies;
