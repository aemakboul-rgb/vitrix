import type { Metadata } from "next";
import { Building2, Home, Layers, PanelsTopLeft, Sparkles, Square, Wind } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { visuals } from "../nettoyage-vitres-casablanca/visuals";
import { amountTtc, plans, pricing } from "../prix-nettoyage-vitres-casablanca/options";

type Image = { src: string; alt: string };
export type Landing = {
  service: string;
  path: string;
  title: string;
  hook: string;
  description: string;
  action: string;
  message: string[];
  benefits: string[];
  hero: Image & { caption: string; position: string };
  services: { title: string; text: string; icon: LucideIcon }[];
  gallery?: readonly Image[];
  showPlans?: boolean;
  pricingNote?: string;
  process: [string, string, string];
  faq: [string, string][];
};

export const residentialPlans = plans.slice(0, 4).map(plan => ({
  ...plan, price: amountTtc(pricing.base[plan.id]),
}));

export const glass: Landing = {
  service: "nettoyage-vitres",
  path: "/ads/nettoyage-vitres",
  title: "Nettoyage de vitres à domicile à Casablanca",
  hook: "Des vitres impeccables, un intérieur plus lumineux.",
  description: "Nettoyage professionnel des fenêtres et baies vitrées de villas et appartements à Casablanca, Dar Bouazza et Bouskoura.",
  action: "Obtenir mon devis sur WhatsApp",
  message: ["Bonjour VITRIX, je souhaite un devis pour le nettoyage de mes vitres.", "", "Ville / Quartier :", "Type de logement :", "Je peux vous envoyer des photos."],
  benefits: ["Devis gratuit et sans engagement", "Matériel professionnel", "Faces intérieures et extérieures accessibles"],
  hero: { ...visuals[9], caption: "Intervention VITRIX · nettoyage à la raclette", position: "50% 58%" },
  services: [
    { title: "Fenêtres et portes-fenêtres", text: "Retrouvez une vue dégagée et davantage de lumière dans les pièces du quotidien.", icon: Square },
    { title: "Grandes baies vitrées", text: "Profitez pleinement de la vue sur votre balcon, terrasse ou jardin. Nous évaluons l’accès aux deux faces avant le passage.", icon: PanelsTopLeft },
    { title: "Villas et appartements", text: "Choisissez les vitrages à entretenir, d’une pièce à l’ensemble de votre logement.", icon: Home },
  ],
  gallery: [visuals[7], visuals[8]],
  showPlans: true,
  process: ["Envoyez votre quartier, le type de logement et quelques photos prises depuis un endroit sûr.", "Nous précisons le périmètre et le prix selon le nombre de vitrages et leur accès.", "Une fois le devis accepté, convenons ensemble d’un créneau."],
  faq: [
    ["Les deux faces sont-elles incluses ?", "Oui, les forfaits courants couvrent les faces intérieure et extérieure accessibles. Signalez les fenêtres dont l’accès extérieur est difficile."],
    ["Comment le prix est-il confirmé ?", "Le devis tient compte du volume, de l’état des vitres et de l’accès. Des photos aident à repérer les grandes baies, dépôts et vitrages en hauteur."],
    ["Les vitres après travaux entrent-elles dans les forfaits ?", "Les traces de peinture, de ciment ou de colle nécessitent un devis personnalisé. Décrivez les résidus visibles sans les gratter."],
  ],
};

export const works: Landing = {
  service: "fin-de-chantier",
  path: "/ads/fin-de-chantier",
  title: "Nettoyage fin de chantier à Casablanca",
  hook: "Vos travaux sont terminés ? Retrouvez un espace propre et prêt à vivre.",
  description: "Remise en état professionnelle après construction ou rénovation de villas, appartements et locaux.",
  action: "Recevoir mon devis gratuit",
  message: ["Bonjour VITRIX, je souhaite un devis pour un nettoyage après travaux.", "", "Ville / Quartier :", "Type de bien :", "Superficie approximative :", "Je peux vous envoyer des photos du chantier."],
  benefits: ["Devis gratuit", "Périmètre convenu avant le passage", "Méthodes adaptées aux surfaces"],
  hero: { src: "/services/nettoyage-fin-chantier.webp", alt: "Monobrosse et aspirateur sur un sol carrelé après travaux", caption: "Illustration de la prestation", position: "46% center" },
  services: [
    { title: "Dépoussiérage de chantier", text: "Réduisez les poussières laissées par la construction ou la rénovation sur les surfaces prévues au devis.", icon: Wind },
    { title: "Sols, vitres et sanitaires", text: "Préparez les pièces à leur remise en service avec un nettoyage adapté aux revêtements et aux équipements.", icon: Sparkles },
    { title: "Traces et résidus de travaux", text: "Faites évaluer les traces de colle, peinture ou ciment. Leur traitement dépend du dépôt et du support.", icon: Layers },
    { title: "Logements et locaux", text: "Préparez l’emménagement, la remise des clés ou la reprise d’activité en ciblant les espaces prioritaires.", icon: Building2 },
  ],
  pricingNote: "Le devis dépend de la superficie, de l’état après travaux, de l’accès et du périmètre demandé. Indiquez les pièces, les surfaces fragiles et les résidus visibles. Signalez également les gravats ou les travaux encore en cours pour définir les prestations possibles.",
  process: ["Envoyez le quartier, le type de bien, la superficie approximative et quelques photos.", "Nous précisons les surfaces, les résidus à traiter et les conditions d’accès pour chiffrer la remise en état.", "Après accord sur le devis, convenons d’un créneau adapté à la fin des travaux."],
  faq: [
    ["Quel est le prix d’un nettoyage fin de chantier ?", "Chaque chantier fait l’objet d’un devis personnalisé selon sa superficie, son état, ses accès et les tâches demandées."],
    ["Pouvez-vous retirer la peinture ou le ciment ?", "Le traitement est évalué selon la nature des résidus et la compatibilité du matériau. Mentionnez les surfaces neuves, fragiles ou traitées dans votre demande."],
    ["Quand prévoir l’intervention ?", "Indiquez la date de fin des travaux et votre échéance de remise des clés. Le créneau est confirmé selon l’état du chantier et son accessibilité."],
    ["Des photos suffisent-elles pour obtenir un devis ?", "Elles aident à préparer le chiffrage. Des précisions ou une évaluation complémentaire peuvent être nécessaires selon les surfaces et les accès."],
  ],
};

export function adsMetadata(page: Landing): Metadata {
  const title = page.title + " | VITRIX";
  return {
    title,
    description: page.description,
    alternates: { canonical: page.path },
    robots: { index: false, follow: true, googleBot: { index: false, follow: true } },
    openGraph: { title, description: page.description, url: page.path, images: [{ url: page.hero.src, alt: page.hero.alt }] },
    twitter: { card: "summary_large_image", title, description: page.description, images: [page.hero.src] },
  };
}
