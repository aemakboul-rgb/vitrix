import type { Metadata } from "next";
import HomePage from "./home-page";

const title = "Société de nettoyage à Casablanca | VITRIX";
const description = "VITRIX : nettoyage de vitres, grand ménage et remise en état après travaux à Casablanca, Bouskoura et Dar Bouazza. Demandez un devis adapté à votre bien.";
const image = "/nettoyage-baie-vitree-villa-vitrix.webp";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    type: "website",
    locale: "fr_MA",
    url: "https://www.vitres.online",
    siteName: "VITRIX",
    title,
    description,
    images: [{ url: image, width: 1254, height: 1254, alt: "Technicien VITRIX nettoyant la baie vitrée d’une villa" }],
  },
  twitter: { card: "summary_large_image", title, description, images: [image] },
};

export default function Page() {
  return <HomePage />;
}
