import type { Metadata } from "next";
import { ServiceLayout, ServiceImage, ServiceFAQ, reviews, whatsapp } from "../nettoyage-vitres-casablanca/service-layout";
import { visuals } from "../nettoyage-vitres-casablanca/visuals";
import { Calculator } from "./calculator";
import { amountTtc, plans, pricing } from "./options";
import styles from "./page.module.css";

const origin = "https://www.vitres.online";
const path = "/prix-nettoyage-vitres-casablanca";
const service = "/nettoyage-vitres-casablanca";
const title = "Prix du nettoyage de vitres à Casablanca | VITRIX";
const description = "Comparez les formules VITRIX pour appartements, villas, bureaux et vitrines à Casablanca. Préparez un devis selon le volume, l’accès et la fréquence.";

export const metadata: Metadata = {
  title, description, alternates: { canonical: origin + path },
  robots: { index: false, follow: true },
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
      <section className={styles.hero}>
        <nav aria-label="Fil d’Ariane"><a href="/">Accueil</a> / <a href={service}>Nettoyage de vitres</a> / <span aria-current="page">Prix et devis</span></nav>
        <h1>Prix du nettoyage de vitres à Casablanca : tarifs et devis VITRIX</h1>
        <p><strong>Des vitres impeccables. Un prix transparent.</strong></p>
        <p>Découvrez nos forfaits de nettoyage professionnel pour appartements, villas, bureaux et commerces à Casablanca et ses environs. Obtenez une estimation personnalisée en quelques clics.</p>
        <div className={styles.actions}><a className="button button-primary" href="#demande">Estimer mon tarif</a><a className="button button-green" href={whatsapp} target="_blank" rel="noreferrer">Demander un devis gratuit</a></div>
        <p><a href={reviews} target="_blank" rel="noreferrer">Lire les avis Google sur VITRIX</a> · Matériel professionnel adapté à l’accès · Périmètre confirmé au devis</p>
        <p>Conditions mises à jour le <time dateTime="2026-12-06">6 décembre 2026</time>.</p>
      </section>
      <section className={styles.quote}>
        <h2>Tarifs de départ TTC à Casablanca</h2>
        <table className={styles.tariffs}><caption>Forfaits d’entretien courant des vitres accessibles</caption>
          <thead><tr><th scope="col">Formule</th><th scope="col">À partir de</th></tr></thead>
          <tbody>{plans.map(plan => <tr key={plan.id}><th scope="row">{plan.name}</th><td>{amountTtc(pricing.base[plan.id])}</td></tr>)}</tbody>
        </table>
        <p>Les prix s’appliquent sous réserve du volume et des conditions confirmés au devis. Aucune TVA supplémentaire n’est ajoutée à ces montants.</p>
      </section>
      <Calculator images={plans.map(plan => <ServiceImage key={plan.id} photo={visuals[plan.photo]} caption={plan.photo === 9 ? "Intervention VITRIX à la raclette" : "Illustration de la prestation"} />)} />
      <section>
        <h2>Ce qui détermine le prix d’un lavage de vitres</h2>
        <ul>
          <li><strong>Surfaces et volume.</strong> Précisez les panneaux, leurs dimensions et les faces à laver.</li>
          <li><strong>État et hauteur.</strong> Le calcaire important ou un accès en hauteur peuvent modifier le devis. Le nettoyage après travaux est évalué séparément.</li>
          <li><strong>Déplacement.</strong> Il est inclus dans sept zones, avec un supplément à Mohammedia et Aïn Harrouda. Les autres zones sont étudiées sur devis.</li>
          <li><strong>Fréquence.</strong> Les passages mensuels, bimensuels ou hebdomadaires peuvent donner lieu à un avantage confirmé sur devis.</li>
        </ul>
      </section>
      <section>
        <h2>Offres et contrats d’entretien</h2>
        <dl className={styles.offers}>
          <div><dt>VITRIX Découverte</dt><dd>Dès {amountTtc(pricing.base.essentiel)} pour un appartement.</dd></div>
          <div><dt>VITRIX Villa</dt><dd>Dès {amountTtc(pricing.base.villa)} pour les vitrages accessibles d’une villa.</dd></div>
          <div><dt>VITRIX Fidélité</dt><dd>Jusqu’à {pricing.potentialSavings.weekly} % d’économie selon le devis.</dd></div>
          <div><dt>VITRIX Business</dt><dd>Contrats personnalisés pour bureaux et commerces.</dd></div>
        </dl>
        <p>Demandez un devis groupé avec les autres services VITRIX pour obtenir un périmètre et un montant détaillés.</p>
      </section>
      <section>
        <h2>Prestations et conseils VITRIX</h2>
        <p>VITRIX intervient sur les <a href={service}>vitres à Casablanca</a>, <a href="/nettoyage-vitres-bouskoura">à Bouskoura</a> et <a href="/nettoyage-vitres-dar-bouazza">à Dar Bouazza</a>. Retrouvez les prestations pour <a href="/nettoyage-vitres-bureaux-casablanca">bureaux</a>, <a href="/nettoyage-vitrines-magasins-casablanca">vitrines de magasins</a> et <a href="/nettoyage-vitres-restaurants-cafes-casablanca">restaurants et cafés</a>.</p>
        <p>Pour <a href="/conseils-nettoyage-casablanca">préparer et comparer un devis</a> ou <a href="/nettoyer-vitres-sans-traces">nettoyer des vitres accessibles sans traces</a>, consultez les guides VITRIX.</p>
      </section>
    </div>
    <ServiceFAQ items={faq} />
  </ServiceLayout>;
}
