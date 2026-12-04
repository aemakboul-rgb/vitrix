import type { Metadata } from "next";
import { LocalGlassPage } from "../nettoyage-vitres-casablanca/local-glass-page";
import { visuals } from "../nettoyage-vitres-casablanca/visuals";

const path = "/nettoyage-vitres-dar-bouazza";
const title = "Nettoyage de vitres et baies à Dar Bouazza | VITRIX";
const description =
  "Lavage de fenêtres, baies et vitrines à Dar Bouazza et Tamaris. Signalez les dépôts de sable et d’embruns, les surfaces et l’accès pour votre devis.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: {
    title,
    description,
    url: path,
    images: [{ url: visuals[2].src, alt: visuals[2].alt }],
  },
};

export default function Page() {
  return (
    <LocalGlassPage city="Dar Bouazza" photo={visuals[2]} path={path} description={description}
      title="Nettoyage de vitres à Dar Bouazza"
      intro="À Dar Bouazza et Tamaris, VITRIX entretient les fenêtres, les baies côté terrasse et les vitrines de commerces. Le lavage aide à retirer les traces d’eau et les dépôts de sable ou d’embruns sur les vitrages exposés. Nous adaptons la prestation aux faces accessibles et à l’état du verre."
      relatedLinks={[
        { href: "/nettoyage-vitres-casablanca", label: "Prestations de nettoyage de vitres à Casablanca et alentours" },
        { href: "/nettoyage-vitres-restaurants-cafes-casablanca", label: "Nettoyage de vitrages de restaurants et cafés" },
      ]}
      featurePhotos={[visuals[2], visuals[1], visuals[3], visuals[5]]}
      areas={["Dar Bouazza", "Tamaris"]}
      details={[
        {
          title: "Vitres exposées au sable et aux embruns",
          text: "Le lavage retire les dépôts extérieurs de sable et d’embruns qui ternissent le verre. Les zones les plus exposées peuvent être traitées en priorité.",
        },
        {
          title: "Grandes baies et accès côté terrasse",
          text: "Le lavage des grandes baies dégage la vue depuis les pièces donnant sur la terrasse. Les surfaces à l’étage sont évaluées selon leur accès extérieur.",
        },
        {
          title: "Vitrages de terrasses de cafés et restaurants",
          text: "Comptez séparément la vitrine, les portes et les panneaux vitrés de la terrasse. Ajoutez les heures d’ouverture pour organiser un passage qui correspond à vos contraintes.",
        },
        {
          title: "Devis pour votre logement ou commerce",
          text: "Envoyez votre quartier, une vue d’ensemble et les dimensions approximatives. Mentionnez les parois de balcon ou les autres vitrages à inclure pour vérifier l’accès et le périmètre.",
        },
      ]}
      faqs={[
        { q: "Pouvez-vous laver uniquement les faces extérieures ?", a: "Oui, si les faces sont accessibles. Indiquez si elles donnent sur une terrasse, un jardin ou un étage." },
        { q: "Proposez-vous un passage régulier pour un commerce à Tamaris ?", a: "Vous pouvez demander un entretien régulier. Précisez vos horaires et distinguez la vitrine, les portes et les panneaux de terrasse." },
        { q: "Quelles photos faut-il envoyer pour un devis ?", a: "Une vue d’ensemble et un détail des dépôts suffisent pour commencer. Ajoutez les dimensions approximatives et l’accès, depuis un endroit sûr." },
        {
          q: "Pourquoi préciser l’exposition au bord de mer dans mon devis ?",
          a: "Selon l’emplacement et l’exposition du logement, certaines vitres extérieures se salissent plus vite. Des photos aident à décrire les dépôts et à discuter d’un passage ponctuel ou d’un rythme d’entretien.",
        },
        {
          q: "De quoi dépend le prix d’un lavage de vitres à Dar Bouazza ?",
          a: "Le montant tient compte du nombre de vitrages, de leur hauteur et de leurs dimensions, de l’accès aux faces extérieures et de l’état des surfaces. Signalez les dépôts persistants avant le devis.",
        },
      ]}
    />
  );
}
