import type { Metadata } from "next";
import { LocalGlassPage } from "../nettoyage-vitres-casablanca/local-glass-page";
import { visuals } from "../nettoyage-vitres-casablanca/visuals";

const storefront = { src: "/services/nettoyage-vitrines-enseignes-commerciales.webp", alt: "Lavage illustré d’une devanture de boutique vitrée" };

const path = "/nettoyage-vitrines-magasins-casablanca";
const title = "Nettoyage de vitrines de magasins à Casablanca | VITRIX";
const description =
  "Lavage de vitrines, portes vitrées et devantures de boutiques à Casablanca. Entretien ponctuel ou régulier et devis selon la surface et l’accès.";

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
      quoteTitle="Devis de nettoyage de vitrines de magasins"
      quoteCities={["Casablanca"]}
      photo={storefront}
      photoDimensions={{ width: 1504, height: 940 }}
      featurePhotos={[storefront, visuals[6], storefront, visuals[4]]}
      title="Nettoyage de vitrines de magasins à Casablanca"
      intro="VITRIX lave les vitrines, portes vitrées et panneaux fixes des magasins et showrooms de Casablanca. Le lavage retire les traces qui gênent la visibilité des produits depuis la rue. Les passages s’organisent selon les horaires d’ouverture et l’accès à la devanture."
      quoteMessage="Bonjour VITRIX, je souhaite un devis pour le nettoyage de la vitrine de mon magasin à Casablanca."
      relatedLinks={[
        { href: "/nettoyage-vitres-casablanca", label: "Nettoyage de vitres et baies vitrées à Casablanca" },
        { href: "/nettoyage-facades-alucobond-casablanca", label: "Nettoyage de façades commerciales en Alucobond" },
        { href: "/nettoyage-enseignes-magasins-casablanca", label: "Nettoyage d’enseignes de magasins" },
      ]}
      areas={["Maarif", "Gauthier", "Centre-ville", "Bourgogne", "Ain Sebaa", "Sidi Maârouf", "Casablanca"]}
      details={[
        {
          title: "Vitrines, portes et panneaux fixes",
          text: "Distinguez la face côté rue de la face accessible depuis le magasin. Indiquez si la porte vitrée ou les panneaux au-dessus de l’entrée font partie du nettoyage demandé.",
        },
        {
          title: "Préparer la vitrine avant le passage",
          text: "Signalez les présentoirs, les films décoratifs et les résidus d’autocollant. Précisez si les cadres et seuils doivent être inclus pour que le devis reflète le travail attendu.",
        },
        {
          title: "Entretien régulier du commerce",
          text: "Donnez vos horaires d’ouverture, les jours de livraison et la fréquence souhaitée. VITRIX peut vous proposer des créneaux en fonction de l’accès à votre devanture.",
        },
        {
          title: "Photos et dimensions pour le devis",
          text: "Envoyez une photo de la devanture depuis la rue et ses dimensions approximatives. Indiquez le quartier, les faces à laver et la présence éventuelle de vitrages en hauteur.",
        },
      ]}
      faqs={[
        {
          q: "Quel est le prix du nettoyage d’une vitrine de magasin ?",
          a: "Le montant dépend de la surface vitrée, du nombre de faces, de la hauteur et de l’état de la devanture. Pour un entretien régulier, précisez la fréquence afin de vérifier ce que le devis couvre par passage.",
        },
        {
          q: "Puis-je demander le nettoyage de la façade ou de l’enseigne avec la vitrine ?",
          a: "Oui, indiquez les éléments concernés et joignez une photo d’ensemble. Le devis distingue les surfaces vitrées, le revêtement de la façade et l’enseigne selon leur accès.",
        },
      ]}
    />
  );
}
