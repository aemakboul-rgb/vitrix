import type { Metadata } from "next";
import { SeoServicePage } from "../seo-page";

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
    images: [{ url: "/service-vitrines.jpg", alt: "Exemple de surface vitrée" }],
  },
};

export default function Page() {
  return (
    <SeoServicePage
      eyebrow="DAR BOUAZZA & TAMARIS"
      title="Nettoyage de vitres à Dar Bouazza"
      intro="VITRIX reçoit vos demandes pour le lavage de fenêtres, baies vitrées et vitrines à Dar Bouazza et Tamaris. Pour les vitrages exposés au bord de mer, signalez le sable ou les traces d’embruns dans votre demande."
      image="/service-vitrines.jpg"
      imageAlt="Exemple de vitrage pour la prestation de lavage"
      whatsappMessage="Bonjour VITRIX, je souhaite un devis pour le nettoyage de vitres / baies à Dar Bouazza."
      canonicalPath={path}
      relatedLinks={[
        { href: "/nettoyage-vitres-casablanca", label: "Prestations de nettoyage de vitres à Casablanca et alentours" },
        { href: "/nettoyage-vitres-restaurants-cafes-casablanca", label: "Nettoyage de vitrages de restaurants et cafés" },
      ]}
      benefits={["Villas, résidences et commerces", "Faces extérieures selon l’accès", "Devis sur WhatsApp"]}
      areas={["Dar Bouazza", "Tamaris"]}
      details={[
        {
          title: "Vitres exposées au sable et aux embruns",
          text: "Sur la face extérieure, le sable et les dépôts d’embruns peuvent se mêler aux traces d’eau. Montrez les zones les plus marquées sur vos photos pour préciser le travail demandé.",
        },
        {
          title: "Grandes baies et accès côté terrasse",
          text: "Indiquez quelles baies sont accessibles depuis la terrasse ou le jardin et lesquelles donnent sur un étage. Précisez si vous souhaitez laver seulement l’extérieur ou les deux faces.",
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
