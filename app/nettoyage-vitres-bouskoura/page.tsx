import type { Metadata } from "next";
import { LocalGlassPage } from "../nettoyage-vitres-casablanca/local-glass-page";
import { visuals } from "../nettoyage-vitres-casablanca/visuals";

const path = "/nettoyage-vitres-bouskoura";
const title = "Nettoyage de vitres à Bouskoura et Ville Verte | VITRIX";
const description =
  "Lavage de vitres à Bouskoura et Ville Verte pour villas et résidences : grandes baies vitrées, fenêtres à l’étage et accès côté jardin. Demandez un devis.";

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
      intro="VITRIX lave les fenêtres et les grandes baies vitrées des villas et résidences de Bouskoura, notamment à Ville Verte. Le lavage des faces accessibles améliore la transparence des vitrages donnant sur le jardin ou la terrasse. Nous proposons un passage ponctuel ou un entretien régulier selon les vitrages à nettoyer et les accès disponibles."
      relatedLinks={[
        { href: "/societe-de-nettoyage-bouskoura", label: "Autres services de nettoyage à Bouskoura" },
        { href: "/nettoyage-fin-de-chantier-bouskoura", label: "Remise en état après travaux à Bouskoura" },
        { href: "/nettoyage-vitres-domicile-casablanca", label: "Nettoyage des fenêtres et baies de votre logement" },
        { href: "/prix-nettoyage-vitres-casablanca#forfaits", label: "Consulter les forfaits de nettoyage de vitres pour Bouskoura" },
        { href: "/nettoyage-vitres-casablanca", label: "Prestations de nettoyage de vitres à Casablanca et alentours" },
        { href: "/nettoyer-vitres-sans-traces", label: "Conseils pour entretenir vos vitrages entre deux passages" },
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
          title: "Lavage de vitres côté jardin",
          text: "Pour les villas et résidences avec jardin, un accès extérieur indépendant peut faciliter le lavage des baies donnant sur la terrasse. Nous convenons à l’avance du chemin d’accès et des faces à traiter.",
        },
        {
          title: "Définir les surfaces à inclure",
          text: "Le lavage cible les faces vitrées convenues. Les rails et encadrements peuvent être précisés au devis pour définir la finition attendue avant l’intervention.",
        },
      ]}
      faqs={[
        { q: "Lavez-vous les panneaux fixes et coulissants ?", a: "Oui, selon l’accès aux faces souhaitées. Précisez aussi si vous souhaitez inclure les rails." },
        { q: "Pouvez-vous laver les fenêtres à l’étage depuis le jardin ?", a: "Cela dépend de la hauteur, du recul disponible et des obstacles au pied de la façade. Une photo prise depuis le sol aide à évaluer l’accès." },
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
