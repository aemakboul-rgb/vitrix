import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Camera, Check, ClipboardCheck, MapPin, MessageCircle, RotateCw, Star } from "lucide-react";
import { ServiceFAQ, ServiceImage, ServiceLayout, reviews } from "../nettoyage-vitres-casablanca/service-layout";
import { visuals } from "../nettoyage-vitres-casablanca/visuals";
import { amountTtc, plans, pricing } from "../prix-nettoyage-vitres-casablanca/options";
import layout from "../prix-nettoyage-vitres-casablanca/page.module.css";
import styles from "./page.module.css";
import { ResidentialWhatsApp } from "./whatsapp";

const contact = "https://wa.me/212705540864?text=" + encodeURIComponent("Bonjour VITRIX, je souhaite un devis gratuit pour le nettoyage des vitres de mon logement. Je peux vous préciser le quartier, les vitrages et les accès et joindre des photos.");

const origin = "https://www.vitres.online";
const path = "/nettoyage-vitres-domicile-casablanca";
const main = "/nettoyage-vitres-casablanca";
const tariffs = "/prix-nettoyage-vitres-casablanca";
const title = "Nettoyage de vitres à domicile à Casablanca | VITRIX";
const description = `VITRIX lave les fenêtres et baies vitrées des appartements, maisons et villas à Casablanca. Entretien des faces accessibles dès ${amountTtc(pricing.base.essentiel)}, devis gratuit.`;
const cover = visuals[9];

const areas = ["Casablanca", "Bouskoura", "Ville Verte", "Dar Bouazza", "Tamaris", "Nouaceur", "Médiouna", "Tit Mellil", "Mohammedia", "Aïn Harrouda"];
const properties = [
  { title: "Appartements", text: "Retrouvez une vue dégagée depuis le salon et les chambres. Le lavage couvre les fenêtres, portes-fenêtres et baies accessibles convenues au devis.", photo: { src: "/vitres-casablanca/fenetres-appartement-confort.webp", alt: "Fenêtres et porte vitrée donnant sur le balcon d’un appartement" }, link: tariffs + "?formule=essentiel#demande", action: "Estimer un appartement" },
  { title: "Villas et maisons", text: "L’entretien des grandes baies et des fenêtres accessibles retire les traces courantes côté intérieur et extérieur. Précisez les faces à laver côté jardin ou terrasse.", photo: visuals[1], link: tariffs + "?formule=villa#demande", action: "Estimer une villa" },
  { title: "Duplex et grandes surfaces vitrées", text: "Pour plusieurs niveaux ou une grande surface, le devis distingue les panneaux et les accès. Vous savez quelles faces seront traitées avant l’intervention.", photo: visuals[0], link: "#demande", action: "Décrire mon logement" },
  { title: "Vitrages en hauteur", text: "L’accès est évalué avant de confirmer la prestation et le matériel. Une photo prise depuis un endroit sûr aide à distinguer les faces accessibles des accès difficiles.", photo: visuals[5], link: "#demande", action: "Faire évaluer l’accès" },
] as const;

const residentialPlans = plans.filter(plan => plan.id !== "bureau" && plan.id !== "vitrine");
const steps = [
  { icon: MessageCircle, title: "Demande de devis", text: "Envoyez votre quartier, les faces à laver et quelques photos prises en sécurité." },
  { icon: ClipboardCheck, title: "Évaluation des vitrages", text: "VITRIX confirme le périmètre, les accès et le devis avant de convenir d’un créneau." },
  { icon: Check, title: "Intervention professionnelle", text: "L’équipe lave les faces convenues avec du matériel adapté au vitrage et à l’accès." },
  { icon: Star, title: "Vérification de la finition", text: "Les surfaces traitées sont vérifiées à la fin du passage." },
];

const faq = [
  ["Combien coûte le nettoyage de vitres à domicile à Casablanca ?", `Les forfaits résidentiels commencent à ${amountTtc(pricing.base.essentiel)} pour un entretien courant des vitres accessibles. Le montant est confirmé au devis selon le volume, l’état du verre, l’accès et la zone.`],
  ["Quel est le prix du nettoyage des vitres d’un appartement ?", `Appartement Essentiel commence à ${amountTtc(pricing.base.essentiel)} et Appartement Confort à ${amountTtc(pricing.base.confort)}. Indiquez le nombre de fenêtres, de portes-fenêtres et les faces à traiter.`],
  ["Quel est le tarif pour une villa ?", `Villa Confort commence à ${amountTtc(pricing.base.villa)} et Villa Prestige à ${amountTtc(pricing.base.prestige)}. Le prix dépend notamment du nombre de baies et de leur accessibilité.`],
  ["Nettoyez-vous les vitres intérieures et extérieures ?", "Oui, l’entretien courant comprend les faces intérieures et extérieures accessibles convenues au devis."],
  ["Intervenez-vous à Bouskoura et Dar Bouazza ?", "Oui. VITRIX intervient notamment à Bouskoura, y compris Ville Verte, et à Dar Bouazza et Tamaris."],
  ["Nettoyez-vous les grandes baies vitrées ?", "Oui, selon le volume et l’accès. Précisez les panneaux fixes ou coulissants, les dimensions approximatives et les faces à laver."],
  ["Comment sont traitées les vitres en hauteur ?", `Un supplément de ${pricing.accessPercent.high} % est prévu quand le vitrage en hauteur reste accessible avec un matériel adapté. Les accès particulièrement difficiles nécessitent un devis personnalisé.`],
  ["Comment sont traitées les traces de calcaire ?", `Les traces courantes sont traitées pendant l’entretien. En cas de calcaire important ou de vitres très sales, le barème prévoit un supplément de ${pricing.conditionPercent.dirty} %. Signalez les dépôts visibles sur les photos pour confirmer le devis.`],
  ["Nettoyez-vous les vitres après travaux ?", "Oui, sur devis spécifique pour les dépôts de peinture, de ciment ou de colle. Précisez le type de résidu, l’état du vitrage et l’accès avant de convenir d’une intervention."],
  ["Proposez-vous un entretien régulier ?", `Oui. L’avantage peut aller jusqu’à ${pricing.potentialSavings.monthly} % en mensuel, ${pricing.potentialSavings.twice} % pour deux passages par mois et ${pricing.potentialSavings.weekly} % en hebdomadaire, selon le devis validé.`],
  ["Puis-je obtenir un devis à partir de photos ?", "Des photos prises depuis un endroit sûr permettent de commencer l’évaluation. Ajoutez votre quartier, les dimensions approximatives et les contraintes d’accès. VITRIX vous indique si un complément est nécessaire."],
  ["Le déplacement est-il inclus ?", `Il est inclus à Casablanca, Bouskoura, Dar Bouazza, Tamaris, Nouaceur, Médiouna et Tit Mellil. Mohammedia et Aïn Harrouda entraînent un supplément de ${amountTtc(pricing.travel.mohammedia)}. Les autres zones sont sur devis.`],
] as const;

export const metadata: Metadata = {
  title, description, alternates: { canonical: origin + path }, robots: { index: true, follow: true },
  openGraph: { title, description, url: origin + path, images: [{ url: origin + cover.src, alt: cover.alt, width: 774, height: 1450 }] },
};

export default function Page() {
  const breadcrumbs = [["Accueil", "/"], ["Nettoyage de vitres", main], ["À domicile", path]];
  const schema = { "@context": "https://schema.org", "@graph": [
    { "@type": "BreadcrumbList", itemListElement: breadcrumbs.map(([name, href], i) => ({ "@type": "ListItem", position: i + 1, name, item: origin + href })) },
    { "@type": "Service", "@id": origin + path + "#service", name: "Nettoyage de vitres à domicile", description, url: origin + path, provider: { "@id": origin + "/#organization" }, areaServed: areas },
  ] };
  return <ServiceLayout gallery="#realisations" contact={contact}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    <div className={`shell ${layout.content} ${styles.residential}`}>
      <nav aria-label="Fil d’Ariane" className={layout.breadcrumb}><Link href="/" prefetch={false}>Accueil</Link> / <a href={main}>Nettoyage de vitres</a> / <span aria-current="page">À domicile</span></nav>
      <section className={layout.hero} aria-labelledby="residential-title">
        <div className={layout.heroCopy}>
          <h1 id="residential-title">Nettoyage de vitres à domicile à Casablanca : villas et appartements</h1>
          <p className={layout.tagline}>Des vitres impeccables pour un intérieur lumineux.</p>
          <p>VITRIX entretient les fenêtres et baies vitrées accessibles des appartements, villas, maisons et duplex. Le devis précise les faces à laver et les conditions d’accès avant le passage.</p>
          <p className={layout.heroPrice}>À partir de <strong>{amountTtc(pricing.base.essentiel)}</strong></p>
          <div className={layout.actions}><a className="button button-primary" href={tariffs + "#demande"}>Estimer mon tarif <ArrowRight size={18} aria-hidden="true" /></a><ResidentialWhatsApp href={contact} placement="residential_hero" /></div>
          <ul className={layout.trust}>
            <li><ClipboardCheck size={18} aria-hidden="true" />Devis gratuit et sans engagement</li>
            <li><Check size={18} aria-hidden="true" />Matériel professionnel</li>
            <li><MapPin size={18} aria-hidden="true" />Intervention à domicile</li>
            <li><Star size={18} aria-hidden="true" /><a href={reviews} target="_blank" rel="noreferrer">Avis Google VITRIX</a></li>
          </ul>
        </div>
        <figure className={layout.heroVisual}><div><Image src={cover.src} alt={cover.alt} fill preload sizes="(max-width: 760px) 90vw, 45vw" /></div><figcaption>Intervention VITRIX à la raclette sur une baie vitrée</figcaption></figure>
      </section>

      <section aria-labelledby="logements"><div className={layout.sectionHeading}><h2 id="logements">Quels vitrages nettoyer dans votre logement ?</h2></div>
        <div className={styles.cards}>{properties.map(({ title, text, photo, link, action }) => <article className={layout.card} key={title}>
          <ServiceImage photo={photo} caption="Illustration de la prestation" />
          <div className={layout.cardBody}><h3>{title}</h3><p>{text}</p><a className="button button-primary" href={link}>{action}</a></div>
        </article>)}</div>
      </section>

      <section aria-labelledby="inclusions"><div className={layout.sectionHeading}><h2 id="inclusions">Ce que comprend l’entretien courant</h2></div>
        <div className={layout.proofGrid}>
          <article><Check aria-hidden="true" /><h3>Le lavage convenu au devis</h3><p>Nettoyage intérieur et extérieur des vitrages accessibles, retrait des traces courantes et vérification de la finition avec du matériel professionnel.</p></article>
          <article><ClipboardCheck aria-hidden="true" /><h3>Les situations à préciser</h3><p>Vitres très sales ou calcaire important, et vitrages en hauteur accessibles avec du matériel adapté entraînent des suppléments de {pricing.conditionPercent.dirty} % et {pricing.accessPercent.high} %, respectivement. Peinture, ciment, colle et accès particulièrement difficiles sont évalués sur devis.</p></article>
        </div>
      </section>

      <section aria-labelledby="forfaits"><div className={layout.sectionHeading}><h2 id="forfaits">Forfaits résidentiels TTC</h2><p>Prix de départ pour l’entretien courant des vitres accessibles. Le montant final dépend du volume, de l’état du verre, de l’accès et du déplacement.</p></div>
        <div className={layout.offers}>{residentialPlans.map(plan => <article className={layout.card} key={plan.id}><div className={layout.cardBody}>
          <h3>{plan.name}</h3><p className={layout.price}><span>À partir de</span><strong>{pricing.base[plan.id]}</strong> DH TTC</p>
          <p>{plan.description}</p><a className="button button-primary" href={tariffs + "?formule=" + plan.id + "#demande"}>Estimer {plan.name}</a>
        </div></article>)}</div>
        <div className={styles.rateTable}>
          <table className={layout.tariffs}>
            <caption>Prix de départ TTC pour l’entretien courant des vitrages accessibles</caption>
            <thead><tr><th scope="col">Forfait résidentiel</th><th scope="col">À partir de</th></tr></thead>
            <tbody>{residentialPlans.map(plan => <tr key={plan.id}><th scope="row">{plan.name}</th><td>{amountTtc(pricing.base[plan.id])}</td></tr>)}</tbody>
          </table>
          <p>Barème TTC validé le <time dateTime="2026-12-06">6 décembre 2026</time>. Montants à confirmer sur devis.</p>
        </div>
        <p>Comparez les <a href={tariffs}>tarifs du nettoyage de vitres à Casablanca</a> et les conditions de chaque forfait.</p>
      </section>

      <section id="realisations" aria-labelledby="realisations-titre" className={layout.proof}>
        <div className={layout.sectionHeading}><h2 id="realisations-titre">Avant et après le lavage d’une baie vitrée</h2><p>Deux photos de la même baie issues de la galerie d’interventions VITRIX. Chaque image peut être agrandie.</p></div>
        <div className={layout.comparison}>
          <ServiceImage photo={visuals[7]} badge="Avant" caption="Avant le lavage · Traces sur le vitrage" enlarge sizes="(max-width: 760px) 42vw, 380px" />
          <ServiceImage photo={visuals[8]} badge="Après" caption="Après le lavage · Vue depuis le salon" enlarge sizes="(max-width: 760px) 42vw, 380px" />
        </div>
        <p><a href={main + "#realisations"}>Voir la galerie VITRIX <Camera size={16} aria-hidden="true" /></a></p>
      </section>

      <section aria-labelledby="confiance"><div className={layout.sectionHeading}><h2 id="confiance">Pourquoi choisir VITRIX à domicile ?</h2></div>
        <div className={layout.proofGrid}>
          <article><Check aria-hidden="true" /><h3>Le matériel adapté à vos vitres</h3><p>Le vitrage, les faces à traiter et l’accès guident la préparation de l’intervention. Signalez les films ou traitements lors du devis.</p></article>
          <article><Star aria-hidden="true" /><h3>Un devis confirmé et des avis consultables</h3><p>Le prix et le périmètre sont précisés avant le passage. Retrouvez les avis clients et les coordonnées de VITRIX sur Google.</p><a href={reviews} target="_blank" rel="noreferrer">Consulter les avis Google</a></article>
        </div>
      </section>

      <section aria-labelledby="regularite"><div className={layout.sectionHeading}><h2 id="regularite">Entretenir régulièrement les vitres de votre logement</h2><p>Adaptez la fréquence à la poussière, à l’usage des baies et à vos disponibilités. Les avantages sont confirmés sur devis.</p></div>
        <div className={styles.rhythms}>{[
          ["Entretien mensuel", pricing.potentialSavings.monthly], ["Deux passages par mois", pricing.potentialSavings.twice], ["Entretien hebdomadaire", pricing.potentialSavings.weekly],
        ].map(([label, saving]) => <article key={label} className={layout.card}><div className={layout.cardBody}><RotateCw size={22} aria-hidden="true" /><h3>{label}</h3><p>Avantage jusqu’à <strong>{saving} %</strong> selon devis.</p></div></article>)}</div>
      </section>

      <section aria-labelledby="etapes"><div className={layout.sectionHeading}><h2 id="etapes">Comment se déroule une intervention ?</h2></div>
        <ol className={`${layout.infoGrid} ${styles.steps}`}>{steps.map(({ icon: Icon, title, text }, i) => <li key={title}><article><Icon aria-hidden="true" /><h3>{i + 1}. {title}</h3><p>{text}</p></article></li>)}</ol>
      </section>

      <section aria-labelledby="zones"><div className={layout.sectionHeading}><h2 id="zones">Zones d’intervention autour de Casablanca</h2></div>
        <p>À Casablanca, la poussière et les traces d’usage marquent souvent les fenêtres et portes-fenêtres. À <a href="/nettoyage-vitres-bouskoura">Bouskoura et Ville Verte</a>, précisez notamment les dimensions des grandes baies. Pour des vitrages exposés aux embruns à <a href="/nettoyage-vitres-dar-bouazza">Dar Bouazza et Tamaris</a>, signalez les dépôts visibles.</p>
        <p>Le déplacement est également inclus à Nouaceur, Médiouna et Tit Mellil. Mohammedia et Aïn Harrouda entraînent un supplément de {amountTtc(pricing.travel.mohammedia)}.</p>
        <p>Pour l’entretien courant entre deux passages, consultez le <a href="/nettoyer-vitres-sans-traces">guide pour laver des vitres accessibles sans traces</a> ou le <a href="/conseils-nettoyage-casablanca">guide de préparation d’un devis</a>.</p>
      </section>
    </div>
    <ServiceFAQ items={faq} />
    <section id="demande" className={`shell ${layout.final}`}><h2>Demandez votre devis de nettoyage de vitres à domicile</h2><p>Indiquez votre quartier, vos vitrages et les accès. Ajoutez quelques photos prises depuis un endroit sûr.</p><div className={layout.actions}><a className="button button-white" href={tariffs + "#demande"}>Estimer mon tarif</a><ResidentialWhatsApp href={contact} placement="residential_final" /></div></section>
  </ServiceLayout>;
}
