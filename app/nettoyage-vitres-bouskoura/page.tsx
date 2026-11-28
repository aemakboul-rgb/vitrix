import type { Metadata } from "next";
import { SeoServicePage } from "../seo-page";

const path = "/nettoyage-vitres-bouskoura";
const title = "Nettoyage de vitres et baies à Bouskoura | VITRIX";
const description =
  "Lavage de fenêtres et grandes baies vitrées à Bouskoura, notamment à Ville Verte. Devis selon la surface, les faces et l’accès aux vitrages.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: {
    title,
    description,
    url: path,
    images: [{ url: "/service-vitrines.jpg", alt: "Exemple de surface vitrée" }],
  },
};

export default function Page() {
  return (
    <SeoServicePage
      eyebrow="BOUSKOURA & VILLE VERTE"
      title="Nettoyage de vitres à Bouskoura"
      intro="Vous cherchez à faire nettoyer les fenêtres ou les grandes baies vitrées de votre villa à Bouskoura ? Indiquez votre résidence, notamment à Ville Verte, et l’accès aux vitrages pour préparer votre devis."
      image="/service-vitrines.jpg"
      imageAlt="Exemple de surface vitrée pour la prestation de lavage"
      whatsappMessage="Bonjour VITRIX, je souhaite un devis pour le nettoyage de mes fenêtres ou baies vitrées à Bouskoura."
      canonicalPath={path}
      relatedLinks={[
        { href: "/nettoyage-vitres-casablanca", label: "Prestations de nettoyage de vitres à Casablanca et alentours" },
        { href: "/nettoyage-panneaux-solaires-casablanca", label: "Demander un devis pour des panneaux solaires" },
      ]}
      benefits={["Villas et résidences", "Fenêtres et grandes baies", "Devis selon l’accès"]}
      areas={["Bouskoura", "Ville Verte"]}
      details={[
        {
          title: "Baies coulissantes et vitrages fixes",
          text: "Comptez les panneaux coulissants et les parties fixes d’une baie. Indiquez si les faces extérieures sont accessibles depuis le jardin, une terrasse ou uniquement depuis l’étage.",
        },
        {
          title: "Fenêtres à l’étage",
          text: "Pour les fenêtres hautes ou les verrières, donnez la hauteur approximative et une photo d’ensemble depuis le sol. Nous pourrons évaluer les accès avant de définir la prestation.",
        },
        {
          title: "Préparer l’accès à la résidence",
          text: "Donnez le nom de votre résidence ou le quartier et signalez les conditions d’entrée si elles s’appliquent. Précisez si les extérieurs sont accessibles sans passer par les pièces du logement.",
        },
        {
          title: "Définir les surfaces à inclure",
          text: "Précisez les faces souhaitées, l’état des vitrages et les éventuels rails ou cadres à nettoyer. Ces détails permettent de distinguer le lavage des vitres des travaux complémentaires.",
        },
      ]}
      faqs={[
        {
          q: "Comment est calculé le devis pour les baies d’une villa à Bouskoura ?",
          a: "Le nombre, la largeur et la hauteur des baies, les faces à laver et l’accès extérieur orientent le devis. Une photo de la façade côté jardin et une estimation des dimensions suffisent pour commencer l’échange.",
        },
        {
          q: "Puis-je demander aussi le nettoyage de mes panneaux solaires ?",
          a: "Indiquez les deux besoins dans votre message, avec le nombre approximatif de panneaux et leur emplacement. VITRIX évalue séparément l’accès aux vitrages et celui de l’installation solaire.",
        },
      ]}
    />
  );
}
