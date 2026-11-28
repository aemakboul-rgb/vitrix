import type { Metadata } from "next";
import { SeoServicePage } from "../seo-page";

const title = "Nettoyage Enseignes Lumineuses & Logos Casablanca | VITRIX";
const description =
  "Nettoyage d’enseignes lumineuses, caissons et logos de magasins à Casablanca. Demandez un devis selon le support, la hauteur et l’accès.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/nettoyage-enseignes-magasins-casablanca" },
  keywords: [
    "nettoyage enseigne lumineuse Casablanca",
    "nettoyage logo magasin Casablanca",
    "lavage caisson lumineux Casablanca",
    "entretien enseigne publicitaire Casablanca",
    "nettoyage devanture magasin Casablanca",
  ],
  openGraph: {
    title,
    description,
    url: "https://www.vitres.online/nettoyage-enseignes-magasins-casablanca",
    images: [{ url: "/service-facades-alucobond.jpg", width: 1200, height: 900, alt: "Nettoyage d'enseigne lumineuse et logo à Casablanca" }],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Nettoyage d’enseignes lumineuses et de logos à Casablanca",
  url: "https://www.vitres.online/nettoyage-enseignes-magasins-casablanca",
  provider: { "@id": "https://www.vitres.online/#organization" },
  areaServed: ["Casablanca"],
  description,
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SeoServicePage
        eyebrow="ENSEIGNES, LOGOS & DEVANTURES"
        title="Nettoyage d'Enseignes Lumineuses & Logos à Casablanca"
        intro="Redonnez vie à l'identité visuelle de votre commerce. Nettoyage soigné des caissons lumineux, lettres en relief (3D), néons et panneaux publicitaires à Casablanca."
        image="/service-facades-alucobond.jpg"
        imageAlt="Nettoyage d'enseigne lumineuse et logo de magasin à Casablanca"
        whatsappMessage="Bonjour VITRIX, je souhaite un devis pour le nettoyage de mon enseigne / logo de magasin à Casablanca."
        canonicalPath="/nettoyage-enseignes-magasins-casablanca"
        benefits={["Entretien des surfaces accessibles", "Méthode selon le type d’enseigne", "Demande de devis sur WhatsApp"]}
        areas={["Maarif", "Centre-ville", "Gauthier", "Ain Diab", "Bourgogne", "Ain Sebaa", "Casablanca"]}
        details={[
          {
            title: "Entretien de votre devanture",
            text: "Le nettoyage porte sur les dépôts visibles et les surfaces du logo ou du caisson accessibles. Précisez le support et l’état de l’enseigne au moment du devis.",
          },
          {
            title: "Tous Types d'Enseignes",
            text: "Caissons lumineux en plexiglas, lettrages découpés en inox, acrylique, lettres boîtiers avec rétro-éclairage LED et bâches tendues.",
          },
          {
            title: "Dépoussiérage & Anti-Mousse",
            text: "Élimination des fientes, toiles d'araignées, insectes accumulés et traces d'humidité incrustées dans les reliefs du lettrage.",
          },
          {
            title: "Hauteur et accès",
            text: "Précisez la hauteur de l’enseigne et les possibilités d’accès devant la boutique. La méthode et le créneau sont à confirmer selon l’installation.",
          },
        ]}
        faqs={[
          {
            q: "Nettoyez-vous l'intérieur des caissons lumineux ?",
            a: "Pour une demande concernant l’intérieur d’un caisson, indiquez son type et ses conditions d’accès. Le périmètre de l’intervention est confirmé avant le passage.",
          },
          {
            q: "Quel est le délai pour une intervention à Casablanca ?",
            a: "Indiquez vos disponibilités et les horaires d’ouverture de votre magasin. Nous vous confirmons un créneau selon l’accès et le travail demandé.",
          },
        ]}
      />
    </>
  );
}
