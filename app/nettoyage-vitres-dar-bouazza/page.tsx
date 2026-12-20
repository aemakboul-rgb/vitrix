import type { Metadata } from "next";
import { LocalGlassPage } from "../nettoyage-vitres-casablanca/local-glass-page";
import { visuals } from "../nettoyage-vitres-casablanca/visuals";

const path = "/nettoyage-vitres-dar-bouazza";
const title = "Nettoyage de vitres à Dar Bouazza et Tamaris | VITRIX";
const description =
  "Lavage de vitres à Dar Bouazza et Tamaris : baies vitrées de villas, terrasses et vitrines de commerces exposées au sable et aux embruns. Demandez un devis.";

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
      intro="À Dar Bouazza et Tamaris, VITRIX entretient les fenêtres, les baies côté terrasse et les vitrines de commerces. Le lavage aide à retirer les traces d’eau et les dépôts de sable ou d’embruns sur les vitrages exposés. Un passage ponctuel ou régulier permet de retrouver une vue dégagée depuis la villa ou une devanture plus lisible, selon l’exposition et les faces accessibles."
      caseIds={["C03"]}
      relatedLinks={[
        { href: "/societe-de-nettoyage-dar-bouazza", label: "Autres services de nettoyage à Dar Bouazza" },
        { href: "/nettoyage-fin-de-chantier-dar-bouazza", label: "Remise en état après travaux à Dar Bouazza" },
        { href: "/nettoyage-vitres-domicile-casablanca", label: "Entretien des vitrages à domicile pour villas et appartements" },
        { href: "/prix-nettoyage-vitres-casablanca#demande", label: "Estimer le prix de votre nettoyage à Dar Bouazza" },
        { href: "/nettoyage-vitres-casablanca", label: "Prestations de nettoyage de vitres à Casablanca et alentours" },
        { href: "/nettoyage-vitrines-magasins-casablanca", label: "Entretien des vitrines de magasins" },
        { href: "/nettoyage-vitres-restaurants-cafes-casablanca", label: "Nettoyage de vitrages de restaurants et cafés" },
      ]}
      featurePhotos={[visuals[2], visuals[1], { src: "/services/nettoyage-vitrines-enseignes-commerciales.webp", alt: "Illustration du lavage d’une devanture commerciale vitrée" }, visuals[5]]}
      areas={["Dar Bouazza", "Tamaris"]}
      details={[
        {
          title: "Vitres exposées au sable et aux embruns",
          text: "Le lavage retire les dépôts extérieurs de sable et d’embruns qui ternissent le verre. Les zones les plus exposées peuvent être traitées en priorité.",
        },
        {
          title: "Grandes baies et accès côté terrasse",
          text: "Le lavage intérieur et extérieur des baies de villas dégage la vue depuis les pièces qui ouvrent sur la terrasse. Pour les baies ou garde-corps vitrés en hauteur, nous évaluons les faces accessibles avant de confirmer la prestation.",
        },
        {
          title: "Vitrages de terrasses de cafés et restaurants",
          text: "Le lavage des vitrines, portes et panneaux de terrasse retire les traces qui gênent la visibilité depuis la salle et l’extérieur. Le passage se planifie selon vos horaires d’ouverture.",
        },
        {
          title: "Devis pour votre logement ou commerce",
          text: "Le devis précise les vitrages et les faces à laver, y compris les parois de balcon si vous le souhaitez. Une vue d’ensemble aide à évaluer les dimensions et l’accès.",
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
