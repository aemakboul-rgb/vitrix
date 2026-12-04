import type { Metadata } from "next";
import { LocalGlassPage } from "../nettoyage-vitres-casablanca/local-glass-page";
import { visuals } from "../nettoyage-vitres-casablanca/visuals";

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
    images: [{ url: visuals[1].src, alt: visuals[1].alt }],
  },
};

export default function Page() {
  return (
    <LocalGlassPage city="Bouskoura" photo={visuals[1]} path={path} description={description}
      title="Nettoyage de vitres à Bouskoura"
      intro="VITRIX lave les fenêtres et les grandes baies vitrées des villas et résidences de Bouskoura, notamment à Ville Verte. Le lavage des faces accessibles améliore la transparence des vitrages donnant sur le jardin ou la terrasse. Le devis tient compte de la configuration de votre résidence."
      relatedLinks={[
        { href: "/nettoyage-vitres-casablanca", label: "Prestations de nettoyage de vitres à Casablanca et alentours" },
        { href: "/nettoyage-panneaux-solaires-casablanca", label: "Demander un devis pour des panneaux solaires" },
      ]}
      featurePhotos={[visuals[1], visuals[5], visuals[2], visuals[6]]}
      areas={["Bouskoura", "Ville Verte"]}
      details={[
        {
          title: "Baies coulissantes et vitrages fixes",
          text: "Le lavage des panneaux fixes et coulissants retire les traces qui gênent la vue sur le jardin. Les faces à traiter sont précisées selon l’accès depuis la terrasse ou l’étage.",
        },
        {
          title: "Fenêtres à l’étage",
          text: "Pour les fenêtres hautes et les verrières, nous évaluons la possibilité d’un lavage à la perche depuis le sol. Une vue d’ensemble aide à repérer les obstacles.",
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
        { q: "Lavez-vous les panneaux fixes et coulissants ?", a: "Oui, selon l’accès aux faces souhaitées. Précisez aussi si vous souhaitez inclure les rails." },
        { q: "Comment préparer un passage dans une résidence ?", a: "Donnez le nom de la résidence et les éventuelles consignes d’entrée. Signalez les accès extérieurs indépendants." },
        { q: "Puis-je prévoir un entretien régulier ?", a: "Oui, indiquez le rythme souhaité et les vitrages prioritaires. La fréquence peut être ajustée selon l’exposition." },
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
