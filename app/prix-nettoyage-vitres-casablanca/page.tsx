import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Camera, Check, ChevronRight, ClipboardCheck, MapPin, MessageCircle, RotateCw, Star } from "lucide-react";
import { ServiceLayout, ServiceImage, ServiceFAQ, reviews, whatsapp } from "../nettoyage-vitres-casablanca/service-layout";
import { visuals } from "../nettoyage-vitres-casablanca/visuals";
import { Calculator } from "./calculator";
import { amountTtc, plans, pricing } from "./options";
import styles from "./page.module.css";

const origin = "https://www.vitres.online";
const path = "/prix-nettoyage-vitres-casablanca";
const service = "/nettoyage-vitres-casablanca";
const planPhotos = { confort: {"src":"/vitres-casablanca/fenetres-appartement-confort.webp","alt":"Fenêtres et porte vitrée donnant sur le balcon d’un appartement"}, vitrine: {"src":"/hero-window-cleaning.webp","alt":"Illustration du lavage à la raclette d’une devanture commerciale sans enseigne"} };
const businessQuote = "https://wa.me/212705540864?text=" + encodeURIComponent("Bonjour VITRIX, je souhaite un devis pour un contrat d’entretien des vitrages de mes locaux professionnels.");
const title = "Prix du nettoyage de vitres à Casablanca | VITRIX";
const description = "Comparez les formules VITRIX pour appartements, villas, bureaux et vitrines à Casablanca. Préparez un devis selon le volume, l’accès et la fréquence.";

export const metadata: Metadata = {
  title, description, alternates: { canonical: origin + path },
  robots: { index: true, follow: true },
  openGraph: { title, description, url: origin + path },
};

const faq = [
  ["Combien coûte le nettoyage de vitres à Casablanca ?", `Les forfaits commencent à ${amountTtc(pricing.base.essentiel)} pour un appartement. Le prix est confirmé au devis selon le volume, l’état du verre, l’accès et le déplacement.`],
  ["Quel est le prix du nettoyage des vitres d’une villa ?", `Villa Confort commence à ${amountTtc(pricing.base.villa)} et Villa Prestige à ${amountTtc(pricing.base.prestige)}. Indiquez le nombre de panneaux, les faces et les accès pour confirmer le prix.`],
  ["Quelle entreprise contacter à Bouskoura ?", "VITRIX reçoit les demandes de nettoyage de vitres à Bouskoura. Indiquez votre quartier et les faces à laver."],
  ["Combien coûte le lavage des vitres à Dar Bouazza ?", "Le déplacement est compris dans la zone de forfait. Le prix dépend du volume, de l’état des vitrages et de l’accès."],
  ["Comment obtenir un devis précis, même à partir de photos ?", "Envoyez le quartier, le nombre de vitrages, les faces et des photos prises depuis un endroit sûr. VITRIX confirme si une évaluation supplémentaire est nécessaire."],
  ["Le nettoyage intérieur et extérieur est-il inclus ?", "Oui, pour l’entretien courant des faces accessibles convenues au devis."],
  ["Le déplacement est-il inclus ?", "Il est inclus à Casablanca, Bouskoura, Dar Bouazza, Tamaris, Nouaceur, Médiouna et Tit Mellil. Mohammedia et Aïn Harrouda demandent un supplément. Les autres zones sont sur devis."],
  ["Comment sont facturées les vitres en hauteur ?", "Un supplément s’applique quand l’accès est possible avec un matériel adapté. Les accès particulièrement difficiles sont évalués sur devis."],
  ["Quels sont les avantages d’un contrat régulier ?", "Un contrat permet de planifier les passages et de préciser ce qui est inclus. Tout avantage tarifaire est confirmé dans le devis selon la fréquence."],
  ["Quels sont les tarifs après travaux ?", "Les résidus de peinture, de ciment ou de colle sont traités sur devis, selon l’état du verre et les conditions d’accès."],
] as const;

export default function Page() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Accueil", item: origin + "/" },
        { "@type": "ListItem", position: 2, name: "Nettoyage de vitres", item: origin + service },
        { "@type": "ListItem", position: 3, name: "Prix et devis", item: origin + path },
      ] },
      { "@type": "Service", name: "Nettoyage professionnel de vitres", url: origin + path,
        provider: { "@type": "Organization", "@id": origin + "/#organization", name: "VITRIX", url: origin, telephone: "+212705540864", sameAs: [reviews] },
        areaServed: ["Casablanca", "Bouskoura", "Dar Bouazza", "Tamaris", "Nouaceur", "Médiouna", "Tit Mellil", "Mohammedia", "Aïn Harrouda"] },
    ],
  };
  return <ServiceLayout gallery={service + "#realisations"}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    <div className={`shell ${styles.content}`}>
      <nav className={styles.breadcrumb} aria-label="Fil d’Ariane"><Link href="/" prefetch={false}>Accueil</Link><ChevronRight size={14} aria-hidden="true" /><a href={service}>Nettoyage de vitres</a><ChevronRight size={14} aria-hidden="true" /><span aria-current="page">Prix et devis</span></nav>
      <section className={styles.hero} aria-labelledby="pricing-title">
        <div className={styles.heroCopy}>
          <h1 id="pricing-title">Prix du nettoyage de vitres à Casablanca : tarifs et devis VITRIX</h1>
          <p className={styles.tagline}>Des vitres impeccables. Un prix transparent.</p>
          <p>Appartements, villas, bureaux et commerces à Casablanca et ses environs. Estimez le coût de votre entretien en quelques clics.</p>
          <p className={styles.heroPrice}>À partir de <strong>{amountTtc(pricing.base.essentiel)}</strong></p>
          <div className={styles.actions}><a className="button button-primary" href="#demande">Estimer mon tarif <ArrowRight size={18} aria-hidden="true" /></a><a className="button button-green" href={whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={18} aria-hidden="true" /> Demander un devis gratuit</a></div>
          <ul className={styles.trust}><li><Star size={18} aria-hidden="true" /><a href={reviews} target="_blank" rel="noreferrer">Avis Google VITRIX</a></li><li><Check size={18} aria-hidden="true" />Matériel adapté à l’accès</li><li><ClipboardCheck size={18} aria-hidden="true" />Périmètre confirmé au devis</li></ul>
        </div>
        <figure className={styles.heroVisual}>
          <div><Image src={visuals[8].src} alt={visuals[8].alt} fill preload sizes="(max-width: 760px) 90vw, 45vw" /></div>
          <figcaption>Baie vitrée après le lavage, photographiée lors d’une intervention VITRIX</figcaption>
        </figure>
      </section>
      <Calculator images={plans.map(plan => <ServiceImage key={plan.id} photo={plan.id === "confort" || plan.id === "vitrine" ? planPhotos[plan.id] : visuals[plan.photo]} caption={plan.photo === 9 ? "Intervention VITRIX à la raclette" : "Illustration de la prestation"} />)} />
      <section className={styles.tariffPanel}>
        <div className={styles.sectionHeading}><h2>Tarifs de départ TTC à Casablanca</h2><p>Barème mis à jour le <time dateTime="2026-12-06">6 décembre 2026</time>.</p></div>
        <table className={styles.tariffs}><caption>Forfaits d’entretien courant des vitres accessibles</caption>
          <thead><tr><th scope="col">Formule</th><th scope="col">À partir de</th></tr></thead>
          <tbody>{plans.map(plan => <tr key={plan.id}><th scope="row">{plan.name}</th><td>{amountTtc(pricing.base[plan.id])}</td></tr>)}</tbody>
        </table>
        <p>Les prix s’appliquent sous réserve du volume et des conditions confirmés au devis. Aucune TVA supplémentaire n’est ajoutée à ces montants.</p>
      </section>
      <section>
        <div className={styles.sectionHeading}><h2>Ce qui détermine le prix d’un lavage de vitres</h2></div>
        <div className={styles.infoGrid}>
          <article><ClipboardCheck aria-hidden="true" /><h3>Surfaces et volume</h3><p>Précisez le nombre de panneaux, leurs dimensions et les faces à laver.</p></article>
          <article><Check aria-hidden="true" /><h3>État et hauteur</h3><p>Le calcaire important ou un accès en hauteur peuvent modifier le devis. Les résidus après travaux sont évalués séparément.</p></article>
          <article><MapPin aria-hidden="true" /><h3>Déplacement</h3><p>Inclus dans sept zones. Supplément de {amountTtc(pricing.travel.mohammedia)} à Mohammedia et Aïn Harrouda. Autres zones sur devis.</p></article>
          <article><RotateCw aria-hidden="true" /><h3>Fréquence</h3><p>Les passages mensuels, deux fois par mois ou hebdomadaires peuvent donner lieu à un avantage confirmé au devis.</p></article>
        </div>
      </section>
      <section>
        <div className={styles.sectionHeading}><h2>Offres et contrats d’entretien</h2></div>
        <dl className={styles.offers}>
          <div><dt>VITRIX Découverte</dt><dd><strong>Dès {amountTtc(pricing.base.essentiel)}</strong>Premier entretien pour un appartement.<a href="#formule-essentiel">Voir Appartement Essentiel <ArrowRight size={16} aria-hidden="true" /></a></dd></div>
          <div><dt>VITRIX Villa</dt><dd><strong>Dès {amountTtc(pricing.base.villa)}</strong>Entretien des vitrages accessibles d’une villa.<a href="#formule-villa">Voir Villa Confort <ArrowRight size={16} aria-hidden="true" /></a></dd></div>
          <div><dt>VITRIX Fidélité</dt><dd><strong>Jusqu’à {pricing.potentialSavings.weekly} %</strong>Économie selon la fréquence et le devis validé.<a href="#tarif-frequence">Comparer les fréquences <ArrowRight size={16} aria-hidden="true" /></a></dd></div>
          <div><dt>VITRIX Business</dt><dd><strong>Contrat personnalisé</strong>Passages adaptés aux bureaux et commerces.<a href={businessQuote} target="_blank" rel="noreferrer">Demander un contrat <ArrowRight size={16} aria-hidden="true" /></a></dd></div>
        </dl>
        <p>Vous pouvez demander un devis groupé avec les autres services VITRIX pour obtenir le détail des prestations et du montant.</p>
      </section>
      <section className={styles.proof}>
        <div className={styles.sectionHeading}><h2>Pourquoi choisir VITRIX pour vos vitrages ?</h2><p>L’équipe adapte le matériel à l’accès et précise au devis les vitrages, les faces et le périmètre de l’entretien.</p></div>
        <div className={styles.comparison} aria-label="Avant et après le lavage d’une même baie vitrée">
          <ServiceImage photo={visuals[7]} badge="Avant" caption="Avant le lavage · Traces visibles sur la baie vitrée" sizes="(max-width: 760px) 42vw, 380px" enlarge />
          <ServiceImage photo={visuals[8]} badge="Après" caption="Après le lavage · La même baie vue depuis le salon" sizes="(max-width: 760px) 42vw, 380px" enlarge />
        </div>
        <div className={styles.proofGrid}>
          <article><Camera aria-hidden="true" /><h3>Des interventions en images</h3><p>Découvrez les photos avant et après d’une baie vitrée et le passage de la raclette.</p><a href={service + "#realisations"}>Voir les réalisations VITRIX <ArrowRight size={16} aria-hidden="true" /></a></article>
          <article><Star aria-hidden="true" /><h3>Des avis consultables sur Google</h3><p>Retrouvez les avis et les coordonnées de VITRIX sur sa fiche Google.</p><a href={reviews} target="_blank" rel="noreferrer">Consulter les avis Google <ArrowRight size={16} aria-hidden="true" /></a></article>
        </div>
      </section>
      <section>
        <div className={styles.sectionHeading}><h2>Prestations et conseils VITRIX</h2></div>
        <div className={styles.related}>
          {[
            [service, "Vitres à Casablanca"], ["/nettoyage-vitres-domicile-casablanca", "Lavage de vitres à domicile"], ["/nettoyage-vitres-bouskoura", "Vitres à Bouskoura"], ["/nettoyage-vitres-dar-bouazza", "Vitres à Dar Bouazza"],
            ["/nettoyage-vitres-bureaux-casablanca", "Vitres de bureaux"], ["/nettoyage-vitrines-magasins-casablanca", "Vitrines de magasins"], ["/nettoyage-vitres-restaurants-cafes-casablanca", "Restaurants et cafés"],
            ["/conseils-nettoyage-casablanca", "Préparer et comparer un devis"], ["/nettoyer-vitres-sans-traces", "Nettoyer des vitres accessibles sans traces"],
          ].map(([href, label]) => <a href={href} key={href}>{label}<ArrowRight size={17} aria-hidden="true" /></a>)}
        </div>
      </section>
    </div>
    <ServiceFAQ items={faq} />
    <section className={`shell ${styles.final}`}><h2>Demandez votre devis de nettoyage de vitres</h2><p>Choisissez votre formule ou envoyez quelques photos prises depuis un endroit sûr.</p><div className={styles.actions}><a className="button button-white" href="#demande">Estimer mon tarif</a><a className="button button-green" href={whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={18} aria-hidden="true" /> Demander un devis sur WhatsApp</a></div></section>
  </ServiceLayout>;
}
