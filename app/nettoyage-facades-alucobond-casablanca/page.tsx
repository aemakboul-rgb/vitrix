import type { Metadata } from "next";
import { SeoServicePage } from "../seo-page";

const title = "Nettoyage Façades Alucobond & Magasins Casablanca | VITRIX";
const description =
  "Nettoyage de façades en Alucobond, bardages métalliques et devantures à Casablanca. Envoyez des photos et les dimensions pour un devis sur WhatsApp.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/nettoyage-facades-alucobond-casablanca" },
  keywords: [
    "nettoyage façade alucobond Casablanca",
    "nettoyage façade magasin Casablanca",
    "lavage bardage métallique Casablanca",
    "entretien façade commerciale Casablanca",
    "nettoyage panneau composite Casablanca",
    "société nettoyage façade Casablanca",
  ],
  openGraph: {
    title,
    description,
    url: "https://www.vitres.online/nettoyage-facades-alucobond-casablanca",
    images: [{ url: "/service-facades-alucobond.jpg", width: 1200, height: 900, alt: "Nettoyage de façade alucobond à Casablanca" }],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Nettoyage de façades en Alucobond et de bardages à Casablanca",
  url: "https://www.vitres.online/nettoyage-facades-alucobond-casablanca",
  provider: { "@id": "https://www.vitres.online/#organization" },
  areaServed: ["Casablanca", "Bouskoura"],
  description,
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SeoServicePage
        eyebrow="FAÇADES COMMERCIALES & ALUCOBOND"
        title="Nettoyage de Façades en Alucobond & Bardages à Casablanca"
        intro="Redonnez tout son éclat à la devanture de votre commerce. Nettoyage en profondeur des panneaux composites Alucobond, bardages métalliques et vitrines à Casablanca."
        image="/service-facades-alucobond.jpg"
        imageAlt="Nettoyage et rénovation de façade commerciale alucobond à Casablanca"
        whatsappMessage="Bonjour VITRIX, je souhaite un devis pour le nettoyage de ma façade en Alucobond à Casablanca."
        canonicalPath="/nettoyage-facades-alucobond-casablanca"
        benefits={["Panneaux composites et bardages", "Méthode adaptée au revêtement", "Devis selon la surface et l’accès"]}
        areas={["Maarif", "Gauthier", "Sidi Maârouf", "Ain Sebaa", "Centre-ville", "Bourgogne", "Bouskoura"]}
        details={[
          {
            title: "Rénovation de l'Image de Marque",
            text: "Indiquez le type de bardage et les dépôts présents. L’état du revêtement aide à déterminer la méthode de nettoyage et la finition envisageable.",
          },
          {
            title: "Technique Douce Respectueuse",
            text: "Nos détergents doux décollent la crasse tenace, le calcaire et les dépôts de gaz d'échappement sans agresser le vernis des panneaux composites.",
          },
          {
            title: "Boutiques, Banques & Showrooms",
            text: "Une solution pensée pour les boutiques de prêt-à-porter, agences bancaires, concessions, cliniques et sièges d'entreprises.",
          },
          {
            title: "Pack Façade + Vitres",
            text: "Indiquez si vous souhaitez inclure les vitrines et les baies afin que les surfaces vitrées soient prises en compte dans le devis.",
          },
        ]}
        faqs={[
          {
            q: "Quels types de salissures pouvez-vous éliminer sur l'Alucobond ?",
            a: "Nous éliminons les traces noires de pollution, la poussière incrustée, les coulures d'eau de pluie, les dépôts d'oxydation et les résidus de rubans adhésifs ou d'affiches.",
          },
          {
            q: "Faut-il couper l'activité de mon magasin pendant le nettoyage ?",
            a: "Non, nos équipes interviennent rapidement et proprement, soit avant vos heures d'ouverture, soit en journée sans bloquer l'accès à vos clients.",
          },
          {
            q: "Comment demander un devis ?",
            a: "Envoyez sur WhatsApp la ville, les dimensions approximatives et des photos prises depuis un endroit sûr. Précisez la hauteur et les contraintes d’accès pour que nous puissions examiner votre demande.",
          },
        ]}
      />
    </>
  );
}
