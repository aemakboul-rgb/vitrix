import type { Metadata } from "next";
import { SeoServicePage } from "../seo-page";
import { Realisations } from "./realisations";
import { GlassQuoteForm } from "./quote-form";

const canonicalPath = "/nettoyage-vitres-casablanca";
const siteUrl = "https://www.vitres.online";
const url = `${siteUrl}${canonicalPath}`;
const title = "Nettoyage de vitres à Casablanca | Devis VITRIX";
const description =
  "Nettoyage de vitres de villas, vitrines et bureaux à Casablanca, Dar Bouazza et Bouskoura. Indiquez vos surfaces et votre quartier pour un devis VITRIX.";
const image = "/nettoyage-baie-vitree-villa-vitrix.webp";
const imageAlt = "Un technicien VITRIX passe la raclette sur la face extérieure d’une baie vitrée de villa.";
const cities = ["Casablanca", "Bouskoura", "Dar Bouazza", "Nouaceur", "Daroua"];

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: {
    type: "website",
    siteName: "VITRIX",
    locale: "fr_MA",
    title,
    description,
    url,
    images: [{ url: image, alt: imageAlt }],
  },
};

const serviceData = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${url}#service`,
  name: "Nettoyage de vitres à Casablanca",
  serviceType: "Nettoyage de vitres, vitrines et baies vitrées",
  url,
  description,
  provider: { "@id": `${siteUrl}/#organization` },
  areaServed: cities.map((name) => ({ "@type": "Place", name })),
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceData) }} />
      <SeoServicePage
        eyebrow="VITRES, VITRINES ET BAIES VITRÉES"
        title="Nettoyage de vitres à Casablanca"
        intro="À Casablanca, Dar Bouazza et Bouskoura, VITRIX nettoie les fenêtres et baies vitrées des villas et appartements, les vitrines de commerces et les cloisons de bureaux. Pour un devis, indiquez votre quartier et les faces à laver."
        image={image}
        imageAlt={imageAlt}
        imageDimensions={{ width: 1254, height: 1254 }}
        quoteFormAnchor="#demande"
        whatsappMessage="Bonjour VITRIX, je souhaite un devis pour un nettoyage de vitres à Casablanca."
        canonicalPath={canonicalPath}
        relatedLinks={[
          { href: "/nettoyage-vitrines-magasins-casablanca", label: "Entretien de vitrines de magasins à Casablanca" },
          { href: "/nettoyage-vitres-bureaux-casablanca", label: "Lavage de vitres et cloisons de bureaux" },
          { href: "/nettoyage-vitres-bouskoura", label: "Nettoyage de vitres et baies à Bouskoura" },
          { href: "/nettoyage-vitres-dar-bouazza", label: "Lavage de baies vitrées à Dar Bouazza" },
          { href: "/conseils-nettoyage-casablanca", label: "Préparer votre demande de devis de nettoyage" },
          { href: "/nettoyer-vitres-sans-traces", label: "Comment laver une baie vitrée sans laisser de traces" },
        ]}
        benefits={["Logements et locaux professionnels", "Passage ponctuel ou régulier", "Devis adapté à vos vitrages"]}
        areas={cities}
        details={[
          {
            title: "Baies vitrées de villas et fenêtres de logements",
            text: "Pour une villa, une maison ou un appartement, précisez le nombre de fenêtres ou de baies et les faces à nettoyer. Signalez les vitrages fixes, les traces de calcaire et les rails que vous souhaitez faire nettoyer.",
          },
          {
            title: "Vitrines de boutiques et devantures de commerces",
            text: "Pour un magasin ou un restaurant, indiquez la largeur approximative de la vitrine, les portes vitrées et les horaires d’ouverture. Précisez si vous souhaitez un lavage ponctuel ou des passages réguliers.",
          },
          {
            title: "Cloisons vitrées et fenêtres de bureaux",
            text: "Distinguez les cloisons intérieures, les portes de salles de réunion et les vitres extérieures. Indiquez les zones occupées et les créneaux possibles pour organiser le passage avec votre équipe.",
          },
          {
            title: "Préparer votre devis sur WhatsApp",
            text: "Envoyez votre ville, votre quartier et deux ou trois photos prises depuis un endroit sûr. Ajoutez le nombre de surfaces, leurs dimensions approximatives, la hauteur et l’accès depuis le sol, une terrasse ou un balcon.",
          },
        ]}
        faqs={[
          {
            q: "Quel est le prix d’un nettoyage de vitres à Casablanca ?",
            a: "Le tarif dépend du nombre et de la taille des vitrages, du nettoyage d’une ou des deux faces, de la hauteur et de l’état des surfaces. Pour obtenir une estimation, envoyez des photos et les dimensions approximatives.",
          },
          {
            q: "Peut-on faire nettoyer uniquement les vitres extérieures ?",
            a: "Précisez si vous souhaitez uniquement la face extérieure ou un lavage intérieur et extérieur. Nous examinons l’accès et les surfaces à traiter lors de la préparation du devis.",
          },
          {
            q: "Comment organiser un nettoyage régulier de vitrine ?",
            a: "Indiquez la fréquence souhaitée et les plages qui conviennent à votre commerce. VITRIX vous confirme les modalités et les créneaux selon l’adresse et la prestation.",
          },
          {
            q: "Quelles villes desservez-vous en dehors de Casablanca ?",
            a: "Vous pouvez demander un devis à Bouskoura, Dar Bouazza, Nouaceur et Daroua. Donnez votre quartier et le type de vitrage pour vérifier les possibilités d’intervention.",
          },
        ]}
      >
        <Realisations />
        <GlassQuoteForm cities={cities} />
      </SeoServicePage>
    </>
  );
}
