import type { Metadata } from "next";
import { LocalGlassPage } from "../nettoyage-vitres-casablanca/local-glass-page";
import { visuals } from "../nettoyage-vitres-casablanca/visuals";

const storefront = { src: "/services/nettoyage-vitrines-enseignes-commerciales.webp", alt: "Lavage illustré d’une devanture de boutique vitrée" };

const path = "/nettoyage-vitrines-magasins-casablanca";
const title = "Nettoyage de vitrines de magasins à Casablanca | VITRIX";
const description =
  "VITRIX assure le nettoyage de vitrines de magasins à Casablanca : portes vitrées, boutiques et showrooms. Entretien ponctuel ou régulier, devis personnalisé.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: {
    title,
    description,
    url: path,
    images: [{ url: storefront.src, alt: storefront.alt, width: 1504, height: 940 }],
  },
};

export default function Page() {
  return (
    <LocalGlassPage
      city="Casablanca"
      path={path}
      description={description}
      sectionTitle="Vitrines et devantures de boutiques"
      quoteTitle="Prix du nettoyage d’une vitrine de magasin"
      quoteCities={["Casablanca"]}
      photo={storefront}
      photoDimensions={{ width: 1504, height: 940 }}
      featurePhotos={[visuals[4], visuals[6], visuals[0], visuals[5]]}
      title="Nettoyage de vitrines de magasins à Casablanca"
      intro="VITRIX lave les vitrines, portes vitrées et panneaux fixes des magasins et showrooms de Casablanca. Le lavage intérieur et extérieur retire les traces de doigts, la poussière et les dépôts de pollution qui gênent la visibilité des produits depuis la rue. Demandez un nettoyage ponctuel ou un entretien régulier adapté aux horaires de votre commerce."
      quoteMessage="Bonjour VITRIX, je souhaite un devis pour le nettoyage de la vitrine de mon magasin à Casablanca."
      relatedLinks={[
        { href: "/prix-nettoyage-vitres-casablanca#formule-vitrine", label: "Voir le tarif du forfait Vitrine Business" },
        { href: "/nettoyage-vitres-casablanca", label: "Nettoyage de vitres et baies vitrées à Casablanca" },
        { href: "/nettoyage-vitres-bureaux-casablanca", label: "Nettoyage des cloisons et vitres de bureaux" },
        { href: "/nettoyage-vitres-restaurants-cafes-casablanca", label: "Lavage des vitrages de restaurants et cafés" },
        { href: "/nettoyage-facades-alucobond-casablanca", label: "Nettoyage de façades commerciales en Alucobond" },
        { href: "/nettoyage-enseignes-magasins-casablanca", label: "Nettoyage des logos, lettres et caissons d’enseigne" },
      ]}
      areas={["Maârif", "Gauthier", "Centre-ville", "Bourgogne", "Aïn Sebaâ", "Sidi Maârouf", "Casablanca"]}
      details={[
        {
          title: "Vitrines, portes et panneaux fixes",
          text: "Le lavage peut couvrir la face côté rue, celle côté magasin ou les deux. Précisez si les portes d’entrée, les panneaux fixes et les vitrages au-dessus des portes doivent être inclus.",
        },
        {
          title: "Traces et résidus d’autocollants",
          text: "Le retrait des résidus de colle s’évalue selon l’état du verre et la présence d’un film ou d’un traitement. Signalez les adhésifs, les présentoirs qui gênent l’accès et les cadres ou seuils que vous souhaitez inclure.",
        },
        {
          title: "Entretien régulier du commerce",
          text: "Un passage ponctuel peut répondre à un besoin précis. Pour un entretien régulier, indiquez le rythme souhaité et les heures où le passage gênerait le moins les clients, les livraisons et l’ouverture du magasin.",
        },
        {
          title: "Dimensions et accès pour le devis",
          text: "Envoyez une photo prise depuis un endroit sûr, les dimensions approximatives et le quartier. Le prix dépend aussi du nombre de faces, de l’état du vitrage et de l’accès aux panneaux en hauteur.",
        },
      ]}
      faqs={[
        {
          q: "Quel est le prix du nettoyage d’une vitrine de magasin ?",
          a: "Le devis tient compte de la surface vitrée, des faces intérieure et extérieure demandées, de l’état du verre et de la hauteur. Signalez les résidus d’adhésif, les films et les panneaux difficiles d’accès afin que le périmètre puisse être évalué.",
        },
        {
          q: "Peut-on organiser un contrat d’entretien selon les horaires du magasin ?",
          a: "Indiquez la fréquence souhaitée, vos horaires d’ouverture et vos contraintes de livraison. Les créneaux, les faces à laver et le périmètre de chaque passage se définissent au devis selon l’accès et les disponibilités.",
        },
        {
          q: "Puis-je demander le nettoyage de la façade ou de l’enseigne avec la vitrine ?",
          a: "Oui, joignez une photo d’ensemble et précisez les éléments à inclure. Le devis distingue les surfaces vitrées, le revêtement de façade et les éléments d’enseigne, comme les logos, lettres et caissons.",
        },
      ]}
    />
  );
}
