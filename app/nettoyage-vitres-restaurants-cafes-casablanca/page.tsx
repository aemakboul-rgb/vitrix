import type { Metadata } from "next";
import { LocalGlassPage } from "../nettoyage-vitres-casablanca/local-glass-page";
import { visuals } from "../nettoyage-vitres-casablanca/visuals";

const restaurant = { src: "/clean-office-cafe-glass.webp", alt: "Baies vitrées d’une salle de restauration ouverte sur une terrasse" };
const path = "/nettoyage-vitres-restaurants-cafes-casablanca";

const title = "Nettoyage de vitres de restaurants et cafés à Casablanca | VITRIX";
const description =
  "VITRIX nettoie les vitres, baies vitrées et pare-vent des restaurants et cafés à Casablanca. Entretien ponctuel ou régulier selon vos horaires.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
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
      quoteTitle="Prix et devis pour le nettoyage des vitrages de votre établissement"
      quoteCities={["Casablanca"]}
      photo={restaurant}
      photoDimensions={{ width: 1200, height: 900 }}
      featurePhotos={[{ src: "/services/nettoyage-vitrines-enseignes-commerciales.webp", alt: "Lavage à la raclette d’une porte et d’une devanture vitrées" }, visuals[6], visuals[9], visuals[0]]}
      title="Nettoyage de vitres pour restaurants et cafés à Casablanca"
      intro="VITRIX lave les vitrines, portes d’entrée, baies de salle et pare-vent vitrés des restaurants, cafés et brasseries à Casablanca. L’entretien ponctuel ou régulier vise les faces accessibles, à l’intérieur comme à l’extérieur, selon l’agencement de la salle, de la terrasse et les heures de service."
      quoteMessage="Bonjour VITRIX, je souhaite un devis pour le nettoyage des vitres de mon restaurant / café à Casablanca."
      relatedLinks={[
        { href: "/prix-nettoyage-vitres-casablanca#forfaits", label: "Voir nos tarifs de nettoyage de vitres" },
        { href: "/nettoyage-vitres-casablanca", label: "Toutes les prestations de nettoyage de vitres à Casablanca" },
        { href: "/nettoyage-vitrines-magasins-casablanca", label: "Lavage de vitrines de boutiques et showrooms" },
        { href: "/nettoyage-vitres-bureaux-casablanca", label: "Entretien des vitres et cloisons de bureaux" },
        { href: "/nettoyage-enseignes-magasins-casablanca", label: "Nettoyage des logos, lettres et caissons d’enseigne" },
        { href: "/nettoyage-facades-alucobond-casablanca", label: "Nettoyage des façades en Alucobond" },
        { href: "/nettoyer-vitres-sans-traces", label: "Conseils pour entretenir les vitres sans traces" },
      ]}
      areas={["Racine", "Gauthier", "Maârif", "Bourgogne", "Aïn Diab", "Anfa", "Casablanca"]}
      details={[
        { title: "Vitrines, portes d’entrée et baies de salle", text: "Le lavage des portes, vitrines et baies dégage la vue sur la rue ou la terrasse. Indiquez les faces à nettoyer et les tables ou banquettes qui limitent l’accès." },
        { title: "Traces de doigts, poussière et projections grasses", text: "Le lavage cible les traces de doigts sur les portes, la poussière côté rue et les projections grasses sur le verre. Précisez les dépôts persistants ou la présence d’un film sur le vitrage." },
        { title: "Baies de terrasse et pare-vent vitrés", text: "Le lavage des portes coulissantes, parois fixes et pare-vent dégage la vue depuis les tables. Pour chaque panneau, nous convenons des faces accessibles et de l’espace nécessaire autour du mobilier." },
        { title: "Créneaux adaptés au service", text: "Pour un passage ponctuel ou un entretien régulier, indiquez vos heures de service, les plages où la salle ou la terrasse est libre et les zones prioritaires. Pour le devis, joignez des photos, les dimensions approximatives et les conditions d’accès." },
      ]}
      faqs={[
        { q: "Le lavage inclut-il les pare-vent de terrasse ?", a: "Les pare-vent peuvent figurer au devis. Précisez le nombre de panneaux, leur hauteur et l’accès côté terrasse et côté extérieur, notamment en présence d’un garde-corps." },
        { q: "Comment planifier le lavage autour des heures de service ?", a: "Indiquez les périodes creuses, par exemple avant l’ouverture ou entre deux services, et les zones libérables. Le créneau est confirmé selon l’accès et les disponibilités." },
        {
          q: "Nettoyez-vous aussi les enseignes de restaurants ?",
          a: "Le devis des vitrages peut couvrir la partie vitrée de la devanture. Pour une enseigne ou un support de façade, envoyez une photo et indiquez le matériau, la hauteur, l’accès et la présence d’éléments électriques. La faisabilité est confirmée séparément.",
        },
        { q: "Comment est calculé le prix du nettoyage des vitrages d’un restaurant ?", a: "Le devis dépend du nombre et des dimensions des vitrages, des faces demandées, de l’état du verre et de l’accès. Envoyez quelques photos de la salle, de la devanture et de la terrasse si elles sont concernées." },
        { q: "Peut-on prévoir un entretien régulier ?", a: "Indiquez la fréquence souhaitée et les zones prioritaires. Le devis peut distinguer les portes et vitrines souvent sollicitées des baies ou pare-vent à laver moins fréquemment." },
        { q: "Pouvez-vous nettoyer les deux faces des vitrages ?", a: "Les deux faces peuvent être incluses si elles sont accessibles. Précisez le mobilier à contourner côté salle et les contraintes d’accès côté rue ou terrasse." },
      ]}
    />
  );
}
