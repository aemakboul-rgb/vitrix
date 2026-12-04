import type { Metadata } from "next";
import { LocalGlassPage } from "../nettoyage-vitres-casablanca/local-glass-page";
import { visuals } from "../nettoyage-vitres-casablanca/visuals";

const restaurant = { src: "/clean-office-cafe-glass.webp", alt: "Baies vitrées d’une salle de restauration ouverte sur une terrasse" };
const path = "/nettoyage-vitres-restaurants-cafes-casablanca";

const title = "Nettoyage Vitres Restaurants & Cafés Casablanca | VITRIX";
const description =
  "VITRIX nettoie les vitrines, baies vitrées et terrasses de restaurants et cafés à Casablanca (Gauthier, Maarif, Ain Diab). Demandez un devis selon les vitrages et les horaires de service.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/nettoyage-vitres-restaurants-cafes-casablanca" },
  keywords: [
    "nettoyage vitres restaurant Casablanca",
    "lavage vitres café Casablanca",
    "nettoyage baie vitrée terrasse restaurant",
    "entretien vitrine café Maarif",
  ],
  openGraph: {
    title,
    description,
    url: "https://www.vitres.online/nettoyage-vitres-restaurants-cafes-casablanca",
    images: [{ url: restaurant.src, alt: restaurant.alt, width: 1200, height: 900 }],
  },
};

export default function Page() {
  return (
    <LocalGlassPage
      city="Casablanca"
      path={path}
      description={description}
      sectionTitle="Vitrages de salle, terrasses et pare-vent"
      quoteTitle="Devis de nettoyage de vitres pour restaurants et cafés"
      quoteCities={["Casablanca"]}
      photo={restaurant}
      photoDimensions={{ width: 1200, height: 900 }}
      featurePhotos={[restaurant, visuals[6], visuals[1], restaurant]}
      title="Nettoyage de Vitres pour Restaurants & Cafés à Casablanca"
      intro="VITRIX lave les vitrages des cafés et restaurants à Casablanca, de l’entrée aux baies de salle et aux pare-vent de terrasse. Les faces accessibles sont convenues avec vous, en tenant compte de la disposition des tables et des heures de service."
      quoteMessage="Bonjour VITRIX, je souhaite un devis pour le nettoyage des vitres de mon restaurant / café à Casablanca."
      relatedLinks={[
        { href: "/nettoyage-vitres-casablanca", label: "Toutes les prestations de nettoyage de vitres à Casablanca" },
        { href: "/nettoyage-vitrines-magasins-casablanca", label: "Lavage de vitrines de boutiques et showrooms" },
      ]}
      areas={["Racine", "Gauthier", "Maarif", "Bourgogne", "Ain Diab", "Anfa", "Casablanca"]}
      details={[
        { title: "Entrées et baies vitrées de salle", text: "Le lavage des portes et des baies dégage la vue depuis la salle. Signalez les tables ou banquettes situées près du vitrage pour préparer l’accès." },
        { title: "Traces de Doigts & Graisses", text: "Le lavage retire les traces de mains et les projections sur les faces accessibles. Indiquez si des projections grasses persistent près d’une zone de préparation." },
        { title: "Baies Vitrées de Terrasses", text: "Les pare-vent, portes coulissantes et parois fixes sont comptés à part pour préciser les faces accessibles depuis la terrasse." },
        { title: "Créneaux adaptés au service", text: "Un passage peut être demandé avant l’ouverture ou entre deux services. Précisez les heures d’affluence et l’accès à la terrasse." },
      ]}
      faqs={[
        { q: "Le lavage inclut-il les pare-vent de terrasse ?", a: "Ils peuvent être inclus au devis. Indiquez leur nombre, leur hauteur et les faces accessibles." },
        { q: "Comment planifier le lavage autour des heures de service ?", a: "Indiquez vos heures d’ouverture et les moments où la salle ou la terrasse est disponible. Le créneau est confirmé selon les disponibilités." },
        {
          q: "Nettoyez-vous aussi les enseignes de restaurants ?",
          a: "Oui, nous pouvons décrasser vos enseignes lumineuses de façade et vos panneaux de menu en même temps que vos vitrines.",
        },
      ]}
    />
  );
}
