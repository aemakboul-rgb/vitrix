import type { Metadata } from "next";
import { LocalGlassPage } from "../nettoyage-vitres-casablanca/local-glass-page";
import { visuals } from "../nettoyage-vitres-casablanca/visuals";

const path = "/nettoyage-vitres-bureaux-casablanca";
const title = "Nettoyage de vitres de bureaux à Casablanca | VITRIX";
const description =
  "Lavage de fenêtres, baies et cloisons vitrées de bureaux à Casablanca. Devis ponctuel ou régulier selon la surface, l’accès et vos contraintes.";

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
      quoteTitle="Devis de nettoyage de vitres de bureaux"
      quoteCities={["Casablanca"]}
      photo={visuals[3]}
      photoDimensions={{ width: 1280, height: 960 }}
      featurePhotos={[visuals[3], visuals[5], visuals[0], visuals[6]]}
      title="Nettoyage de vitres de bureaux à Casablanca"
      intro="VITRIX entretient les cloisons vitrées, portes et fenêtres des bureaux à Casablanca. Le lavage retire les traces de passage sur les séparations et les portes. Le périmètre et le créneau se définissent selon l’occupation des salles et les accès de l’immeuble."
      quoteMessage="Bonjour VITRIX, je souhaite un devis pour le nettoyage des vitres de mes bureaux à Casablanca."
      relatedLinks={[
        { href: "/nettoyage-vitres-casablanca", label: "Nettoyage de vitres à Casablanca" },
        { href: "/nettoyage-vitrines-magasins-casablanca", label: "Lavage de vitrines de commerces" },
      ]}
      areas={["Sidi Maârouf", "Casanearshore", "Maarif", "Ain Sebaa", "Anfa", "Gauthier", "Casablanca"]}
      details={[
        {
          title: "Cloisons intérieures et salles de réunion",
          text: "Comptez les cloisons, portes et panneaux vitrés accessibles des deux côtés. Signalez les films dépolis ou décoratifs et les zones occupées pendant la journée.",
        },
        {
          title: "Fenêtres et baies extérieures",
          text: "Indiquez l’étage, les fenêtres ouvrantes et les vitrages fixes. Une photo prise depuis un endroit sûr permet de distinguer les surfaces accessibles des vitrages à évaluer séparément.",
        },
        {
          title: "Organisation du passage avec votre équipe",
          text: "Précisez les périodes d’occupation des bureaux et les règles d’accès de l’immeuble. Pour plusieurs espaces, indiquez les étages et les salles prioritaires.",
        },
        {
          title: "Informations à inclure dans le devis",
          text: "Envoyez l’adresse du site, un nombre approximatif de vitrages ou quelques photos, les faces souhaitées et la fréquence. Mentionnez les contraintes de badge ou d’accueil si elles s’appliquent.",
        },
      ]}
      faqs={[
        {
          q: "Qu’est-ce qui détermine le prix du lavage de vitres de bureaux ?",
          a: "Le devis tient compte des surfaces, du nombre de faces à nettoyer, des étages, de l’accès aux fenêtres et du rythme souhaité. Les cloisons intérieures et les vitrages extérieurs peuvent être détaillés séparément.",
        },
        {
          q: "Pouvez-vous organiser un passage en dehors des heures de bureau ?",
          a: "Indiquez les jours et les plages qui conviennent à votre entreprise. VITRIX vous confirme les possibilités selon le site et les disponibilités.",
        },
      ]}
    />
  );
}
