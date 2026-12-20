import type { Metadata } from "next";
import { LocalGlassPage } from "../nettoyage-vitres-casablanca/local-glass-page";
import { visuals } from "../nettoyage-vitres-casablanca/visuals";

const path = "/nettoyage-vitres-bureaux-casablanca";
const title = "Nettoyage de vitres de bureaux à Casablanca | VITRIX";
const description =
  "VITRIX, nettoyage de vitres de bureaux à Casablanca : fenêtres, cloisons vitrées et salles de réunion. Entretien ponctuel ou régulier, devis personnalisé.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: {
    title,
    description,
    url: path,
    images: [{ url: visuals[3].src, alt: visuals[3].alt, width: 1280, height: 960 }],
  },
};

export default function Page() {
  return (
    <LocalGlassPage
      city="Casablanca"
      path={path}
      description={description}
      sectionTitle="Lavage des vitrages de bureaux et salles de réunion"
      quoteTitle="Prix et devis pour le nettoyage de vitres de bureaux"
      quoteCities={["Casablanca"]}
      photo={visuals[3]}
      photoDimensions={{ width: 1280, height: 960 }}
      featurePhotos={[visuals[4], visuals[5], visuals[0], visuals[6]]}
      title="Nettoyage de vitres de bureaux à Casablanca"
      intro="VITRIX lave les fenêtres, portes et cloisons vitrées des bureaux et locaux professionnels à Casablanca. Le nettoyage retire les traces de passage sur les séparations et les portes des salles de réunion. Entreprises, syndics et gestionnaires d’immeubles peuvent demander un passage ponctuel ou un entretien régulier, pour un bureau ou plusieurs étages."
      quoteMessage="Bonjour VITRIX, je souhaite un devis pour le nettoyage des vitres de mes bureaux à Casablanca."
      caseIds={["C01"]}
      relatedLinks={[

        { href: "/prix-nettoyage-vitres-casablanca#demande", label: "Calculer une estimation pour les vitrages de vos bureaux" },
        { href: "/nettoyage-vitres-casablanca", label: "Nettoyage de vitres à Casablanca" },
        { href: "/nettoyage-vitrines-magasins-casablanca", label: "Lavage de vitrines de commerces" },
        { href: "/nettoyage-vitres-restaurants-cafes-casablanca", label: "Nettoyage des vitrages de restaurants et cafés" },
        { href: "/nettoyage-facades-alucobond-casablanca", label: "Nettoyage des façades en Alucobond" },
        { href: "/nettoyer-vitres-sans-traces", label: "Guide pour entretenir les vitres sans traces" },
      ]}
      areas={["Sidi Maârouf", "Casanearshore", "Maârif", "Aïn Sebaâ", "Anfa", "Gauthier", "Casablanca"]}
      details={[
        {
          title: "Cloisons intérieures et salles de réunion",
          text: "Le nettoyage des cloisons vitrées retire les traces de doigts sur les portes et séparations des salles de réunion. Le devis distingue les faces souhaitées et tient compte des films dépolis ou décoratifs.",
        },
        {
          title: "Fenêtres et baies extérieures",
          text: "Le lavage peut couvrir les faces intérieures et extérieures selon leur accessibilité. Précisez l’étage, les fenêtres ouvrantes, les panneaux fixes et les consignes de sécurité. Une photo prise depuis un endroit sûr aide à évaluer les vitrages difficiles d’accès.",
        },
        {
          title: "Organisation du passage par espace et par étage",
          text: "Pour plusieurs étages, indiquez les salles prioritaires, leurs plages d’occupation et les accès communs. Précisez les règles d’accueil, les badges ou l’accompagnement requis pour convenir de l’ordre de passage.",
        },
        {
          title: "Informations à inclure dans le devis",
          text: "Envoyez l’adresse du site, le nombre approximatif de fenêtres et de cloisons par étage, quelques photos et les faces souhaitées. Les dimensions, l’accès et la fréquence aident à chiffrer le devis.",
        },
      ]}
      faqs={[
        {
          q: "Qu’est-ce qui détermine le prix du lavage de vitres de bureaux ?",
          a: "Le devis tient compte des surfaces, du nombre de faces à nettoyer, des étages, de l’accès aux fenêtres et du rythme souhaité. Les cloisons intérieures et les vitrages extérieurs peuvent être détaillés séparément.",
        },
        {
          q: "Pouvez-vous organiser un passage en dehors des heures de bureau ?",
          a: "Indiquez les plages souhaitées, les heures d’ouverture de l’accueil et les salles à libérer. Les créneaux sont confirmés selon les accès et les disponibilités.",
        },
        {
          q: "Que peut couvrir un contrat d’entretien régulier des vitrages ?",
          a: "Le devis peut préciser les cloisons, portes et fenêtres à traiter, les faces à laver et la fréquence par zone ou étage. Les créneaux, le périmètre et les conditions d’accès sont définis avant tout engagement.",
        },
      ]}
    />
  );
}
