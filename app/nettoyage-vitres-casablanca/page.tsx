import { GoogleSelection } from "./google-selection";
import Link from "next/link";
import type { Metadata } from "next";
import Image from "next/image";
import { CalendarCheck, Check, ClipboardList, ShieldCheck, House, MessagesSquare, Sparkles, Brush } from "lucide-react";
import trust from "./trust.module.css";
import { GlassQuoteForm } from "./quote-form";
import { ServiceCTA, ServiceFAQ, ServiceImage, ServiceLayout, ServiceSection, phone, reviews, whatsapp } from "./service-layout";
import { visuals } from "./visuals";
import { amountTtc, plans, pricing } from "../prix-nettoyage-vitres-casablanca/options";
import { InterventionGallery } from "./intervention-gallery";
import styles from "./service.module.css";

const url = "https://www.vitres.online/nettoyage-vitres-casablanca";
const title = "Nettoyage de vitres à Casablanca – Devis gratuit | VITRIX";
const description = "Nettoyage professionnel de vitres à Casablanca : fenêtres, baies vitrées, villas, bureaux et vitrines. Demandez votre devis gratuit sur WhatsApp.";
const hero = {
  src: "/vitres-casablanca/hero-nettoyage-vitres-vitrix.webp",
  alt: "Illustration du nettoyage professionnel de vitres en hauteur avec une perche télescopique VITRIX.",
  width: 1440,
  height: 960,
};
const heading = "Nettoyage de vitres professionnel à Casablanca";
const cities = ["Casablanca", "Bouskoura", "Dar Bouazza", "Tamaris", "Nouaceur", "Mohammédia", "Médiouna", "Tit Mellil", "Aïn Harrouda", "Daroua"];

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: url },
  openGraph: { type: "website", locale: "fr_MA", siteName: "VITRIX", title, description, url, images: [{ url: hero.src, alt: hero.alt, width: hero.width, height: hero.height }] },
  twitter: { card: "summary_large_image", title, description, images: [hero.src] },
};

const features = [
  { title: "Nettoyage de fenêtres de maisons et appartements", text: "Le lavage retire les traces de pluie et les marques sur les faces accessibles. Pour les fenêtres fixes ou à l’étage, nous vérifions l’accès à l’extérieur avant de confirmer ce qui peut être nettoyé.", photo: visuals[2] },
  { title: "Nettoyage de baies vitrées de villas", text: "Le lavage des panneaux fixes et coulissants dégage la vue vers le jardin ou la terrasse. Indiquez les faces à laver et, si besoin, les rails à inclure dans le devis.", photo: visuals[1], href: "/nettoyage-vitres-dar-bouazza", link: "Lavage de baies à Dar Bouazza et Tamaris" },
  { title: "Vitres et cloisons de bureaux", text: "Le lavage des portes, des cloisons de salles de réunion et des fenêtres retire les traces de passage. Le créneau tient compte des salles occupées et des consignes d’accès au bâtiment.", photo: visuals[3], href: "/nettoyage-vitres-bureaux-casablanca", link: "Nettoyage des vitres de bureaux" },
  { title: "Vitrines et locaux professionnels", text: "Le lavage des vitrines et des portes vitrées retire les traces de passage et les dépôts extérieurs. Le créneau tient compte des horaires d’ouverture.", photo: { src: "/services/nettoyage-vitrines-enseignes-commerciales.webp", alt: "Illustration du lavage d’une devanture vitrée" }, href: "/nettoyage-vitrines-magasins-casablanca", link: "Entretien des vitrines de magasins" },
  { title: "Nettoyage de vitres en hauteur", text: "Votre laveur de vitres évalue la hauteur, le recul et les obstacles au sol pour déterminer si une perche permet d’atteindre la surface depuis un point stable.", photo: visuals[0] },
];

const contacts = [
  {
    name: "Youssef, Responsable VITRIX",
    image: "youssef-responsable-vitrix",
    alt: "Youssef, responsable VITRIX à Casablanca.",
    description: "Youssef assure la relation client, la préparation des interventions, l'organisation des prestations et le suivi des demandes de nettoyage de vitres.",
    emails: ["contact@vitres.online"],
    portrait: true,
  },
  {
    name: "Service Qualité & Réclamations",
    image: "service-qualite-vitrix",
    alt: "Illustration du contrôle qualité des vitrages après nettoyage.",
    description: "Le service qualité VITRIX assure le suivi après intervention et reste à votre écoute pour toute remarque ou réclamation concernant une prestation réalisée.",
    emails: ["qualite@vitres.online", "reclamation@vitres.online"],
  },
  {
    name: "Service Devis & Facturation",
    image: "devis-facturation-vitrix",
    alt: "Illustration du service devis et facturation VITRIX.",
    description: "VITRIX prépare des devis adaptés aux surfaces, à l'accessibilité et aux besoins de chaque client, et assure le suivi administratif et la facturation des prestations.",
    emails: ["devis@vitres.online"],
  },
];

const commitments = [
  [Sparkles, "Expertise pratique", "Nous examinons les traces et le type de verre avant de choisir la méthode de lavage."],
  [Brush, "Matériel adapté", "Nous choisissons les outils selon la surface, sa hauteur et son accessibilité."],
  [ClipboardList, "Devis transparent", "Le devis précise les faces à laver et les finitions convenues avec vous."],
  [House, "Particuliers et professionnels", "Nous organisons le passage selon les contraintes de votre logement ou de votre activité."],
  [CalendarCheck, "À votre rythme", "Choisissez un nettoyage ponctuel ou convenez d’une fréquence d’entretien."],
  [MessagesSquare, "Suivi après intervention", "Notre service qualité recueille vos remarques et suit vos réclamations."],
] as const;

const faq = [
  ["Quel est le prix d’un nettoyage de vitres à Casablanca ?", `L’entretien courant des fenêtres accessibles d’un appartement commence à ${amountTtc(pricing.base.essentiel)}. Le devis dépend du nombre de vitrages, de leurs dimensions, des faces à laver, de l’état du verre, de la hauteur, de l’accès et de la fréquence souhaitée.`],
  ["Comment signaler un problème après le passage ?", "Écrivez à reclamation@vitres.online en précisant la date du passage et les vitrages concernés. Une photo peut aider le service qualité à comprendre votre remarque."],
  ["Nettoyez-vous les vitres intérieures et extérieures ?", "Vous pouvez demander une face ou les deux. Nous confirmons les surfaces et l’accès lors de l’évaluation."],
  ["Intervenez-vous dans les villas et appartements ?", "Oui. Distinguez les fenêtres ouvrantes, les baies coulissantes et les vitrages fixes, et précisez l’étage."],
  ["Proposez-vous le nettoyage régulier des vitrines commerciales ?", "Oui. Indiquez la fréquence souhaitée, les horaires d’ouverture et les surfaces à entretenir."],
  ["Pouvez-vous nettoyer les vitrages difficiles d’accès ?", "Cela dépend de la hauteur et de l’espace disponible pour intervenir en sécurité. Envoyez une photo d’ensemble prise depuis un endroit sûr."],
  ["Le nettoyage des rails et encadrements est-il inclus ?", "Précisez les rails, rebords ou encadrements concernés. Le devis indique les éléments pris en compte."],
  ["Dans quelles villes intervenez-vous ?", "VITRIX intervient à Casablanca et dans les zones indiquées sur cette page, selon le quartier et l’accès."],
  ["Comment obtenir un devis de nettoyage de vitres ?", "Remplissez le formulaire avec votre ville, votre quartier et une description des surfaces. Vous pourrez ajouter vos photos dans WhatsApp."],
];

const related = [
  ["/nettoyage-panneaux-solaires-casablanca", "Nettoyage de panneaux solaires", "/services/nettoyage-panneaux-solaires.webp", "Brosse sur des modules photovoltaïques"],
  ["/nettoyage-facades-alucobond-casablanca", "Nettoyage de façades et Alucobond", "/services/nettoyage-facades-alucobond.webp", "Illustration du lavage d’une façade en panneaux composites"],
  ["/nettoyage-enseignes-magasins-casablanca", "Nettoyage de vitrines et enseignes", "/services/nettoyage-vitrines-enseignes-commerciales.webp", "Illustration du lavage d’une vitrine et de son enseigne"],
] as const;

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Service", "@id": url + "#service", url, name: heading, serviceType: "Nettoyage de vitres, vitrines et baies vitrées", description, provider: { "@id": "https://www.vitres.online/#organization" }, areaServed: cities.map(name => ({ "@type": "Place", name })) },
    { "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Accueil", item: "https://www.vitres.online/" },
      { "@type": "ListItem", position: 2, name: "Nettoyage de vitres", item: url },
    ] },
  ],
};

function ServiceHero() {
  return (
    <section className={styles.hero} aria-labelledby="vitres-title">
      <div className={`shell ${styles.split}`}>
        <div>
          <nav className={styles.breadcrumb} aria-label="Fil d’Ariane"><Link href="/">Accueil</Link> / <span aria-current="page">Nettoyage de vitres</span></nav>
          <h1 id="vitres-title">{heading}</h1>
          <p>VITRIX est une entreprise de nettoyage de vitres à Casablanca. Notre service couvre les fenêtres et baies vitrées de villas et d’appartements, ainsi que les vitrines, portes et cloisons vitrées des locaux professionnels. Le lavage de vitres peut être ponctuel ou régulier, selon les surfaces et leur accès.</p>
          <div className={styles.actions}>
            <a className="button button-primary" href="#demande">Demander un devis</a>
            <a className="button button-green" href={whatsapp} target="_blank" rel="noreferrer">Nous contacter sur WhatsApp</a>
          </div>
          <a className={styles.textLink} href={reviews} target="_blank" rel="noreferrer">Lire les avis clients sur Google</a>
        </div>
        <figure className={styles.figure}>
          <Image className={styles.heroImage} {...hero} alt={hero.alt} sizes="(max-width: 760px) 94vw, (max-width: 1200px) 48vw, 570px" preload />
          <figcaption>Illustration générée par IA</figcaption>
        </figure>
      </div>
    </section>
  );
}

function ServiceFeatures() {
  return (
    <ServiceSection id="prestations" title="Nos prestations de nettoyage de vitres">
      <p>Les visuels de cette section illustrent les prestations.</p>
      <div className={styles.grid}>
        {features.map(item => (
          <article key={item.title} className={styles.card}>
            <ServiceImage photo={item.photo} />
            <div className={styles.cardBody}>
              <h3>{item.title}</h3><p>{item.text}</p>
              {item.href && <a className={styles.textLink} href={item.href}>{item.link}</a>}
            </div>
          </article>
        ))}
      </div>
      <article className={`${styles.card} ${styles.cardBody} ${styles.frequency}`}>
        <h3>Entretien ponctuel ou régulier des vitrages</h3>
        <p>Un passage ponctuel convient à une remise en propreté. Pour une devanture très fréquentée ou des bureaux, nous pouvons convenir d’un rythme selon l’exposition, les traces de passage et les horaires.</p>
        <p>Pour une salle ou une terrasse vitrée, consultez le <a className={styles.textLink} href="/nettoyage-vitres-restaurants-cafes-casablanca">nettoyage de vitres pour restaurants et cafés</a>, qui tient compte des tables, des pare-vent et des heures de service.</p>
      </article>
    </ServiceSection>
  );
}

export default function Page() {
  return (
    <ServiceLayout>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <ServiceHero />
      <ServiceFeatures />
      <ServiceSection id="methodes" title="Notre matériel et nos méthodes">
        <div className={styles.split}>
          <ServiceImage photo={visuals[6]} caption="Illustration du matériel de nettoyage de vitres" sizes="(max-width: 760px) 94vw, (max-width: 1200px) 48vw, 560px" />
          <div>
            <p>Le <strong>mouilleur professionnel</strong> répartit le produit de nettoyage professionnel adapté au verre. La <strong>raclette professionnelle</strong> retire l’eau, puis les chiffons microfibres absorbent les gouttes sur les bords.</p>
            <p>Lorsque le recul au sol le permet, la <strong>perche télescopique</strong> aide à atteindre les parties hautes. La brosse sur perche décolle les salissures sur les surfaces compatibles. <a href="#realisations">Voir ces gestes en intervention</a>.</p>
            <p>Vous pouvez inclure le lavage intérieur et extérieur dans un même devis.</p>
            <p>Le devis précise les faces, les encadrements et les rails à inclure. Pour les parties fixes inaccessibles, consultez notre service de <a href="/nettoyage-vitres-en-hauteur-casablanca">nettoyage de vitres en hauteur</a>. Signalez les films et traitements du verre ainsi que les dépôts particuliers. Pour comparer les forfaits TTC, consultez le <a href="/prix-nettoyage-vitres-casablanca">prix du nettoyage de vitres à Casablanca</a>.</p>
            <p>Pour les fenêtres et baies de votre appartement ou villa, découvrez le <a href="/nettoyage-vitres-domicile-casablanca">nettoyage de vitres à domicile à Casablanca</a>.</p>
            <h3>Vitrages après travaux</h3>
            <p>Pour les sols et les pièces à remettre en état en plus des vitres, consultez le <a href="/nettoyage-fin-de-chantier-casablanca">nettoyage de fin de chantier à Casablanca</a>.</p>
            <p>Pour éviter les rayures, le grattoir professionnel s’utilise uniquement après vérification de la compatibilité du vitrage, de son traitement et de tout film de protection.</p>
            <p>Si les vitres portent des traces de peinture, de colle ou de ciment, indiquez la nature et l’étendue des résidus. Des photos prises depuis un endroit sûr aident à évaluer le verre et à confirmer ce qui peut être traité.</p>
            <a className={styles.textLink} href="/nettoyer-vitres-sans-traces">Comment laver une vitre sans laisser de traces</a>
          </div>
        </div>
      </ServiceSection>
      <ServiceSection id="confiance" title="Pourquoi choisir VITRIX ?">
        <ul className={trust.grid}>
          {commitments.map(([Icon, name, text]) => <li key={name}>
            <Icon size={22} aria-hidden="true" /><div><h3>{name}</h3><p>{text}</p></div>
          </li>)}
        </ul>
      </ServiceSection>
      <InterventionGallery />
      <ServiceSection id="tarifs-vitres" title="Quel budget prévoir pour vos vitres ?">
        <p>Les forfaits couvrent l’entretien courant des faces intérieures et extérieures accessibles. Le nombre et les dimensions des vitres, leur état, la hauteur, l’accès, la fréquence et le déplacement déterminent le devis.</p>
        <div className={trust.plans}>
          {plans.filter(plan => plan.id !== "bureau" && plan.id !== "vitrine").map(plan =>
            <article key={plan.id}>
              <h3>{plan.name}</h3>
              <p>À partir de <strong>{amountTtc(pricing.base[plan.id])}</strong></p>
              <p>{plan.description}</p>
            </article>
          )}
        </div>
        <p>Vitres très sales ou calcaire important : +{pricing.conditionPercent.dirty} %. Hauteur accessible avec matériel adapté : +{pricing.accessPercent.high} %. Les accès particulièrement difficiles et les résidus de travaux nécessitent un devis personnalisé.</p>
        <div className={styles.actions}>
          <a className="button button-primary" href="/prix-nettoyage-vitres-casablanca">Estimer mon tarif</a>
          <a className="button button-green" href={phone}>Appeler le 07 05 54 08 64</a>
        </div>
      </ServiceSection>
      <ServiceSection id="intervention" title="Comment se déroule une intervention ?">
        <ol className={`${styles.highlights} ${styles.process}`}>
          <li><ClipboardList aria-hidden="true" /><strong>Description du besoin</strong><p>Indiquez les surfaces et joignez des photos si vous en avez.</p></li>
          <li><ShieldCheck aria-hidden="true" /><strong>Évaluation des vitrages et des accès</strong><p>Nous vérifions les dimensions, la hauteur et les accès.</p></li>
          <li><CalendarCheck aria-hidden="true" /><strong>Validation du devis et du créneau</strong><p>Nous convenons avec vous du périmètre et de la date.</p></li>
          <li><Check aria-hidden="true" /><strong>Réalisation de la prestation</strong><p>L’équipe lave les surfaces convenues.</p></li>
        </ol>
      </ServiceSection>
      <GlassQuoteForm cities={cities} />
      <ServiceSection id="zones" title="Zones d’intervention autour de Casablanca">
        <p>VITRIX se déplace à {cities.join(", ")} selon le quartier, l’accès et les disponibilités.</p>
        <p>Pour une demande à Casablanca, indiquez le quartier exact. Par exemple, distinguez Maârif et Centre Maârif, ou Anfa et Casa Anfa. Pour Aïn Diab, Californie, Sidi Maârouf, Oulfa, Hay Hassani, Palmier, Oasis, Anoual, Ziraoui et Aïn Sebaâ, le quartier et les conditions d’accès permettent de confirmer la possibilité d’intervention.</p>
        <div className={styles.actions}>
          <a className={styles.textLink} href="/nettoyage-vitres-bouskoura">Vitres de villas à Bouskoura et Ville Verte</a>
          <a className={styles.textLink} href="/nettoyage-vitres-dar-bouazza">Nettoyage des vitrages à Dar Bouazza et Tamaris</a>
        </div>
      </ServiceSection>
      <ServiceSection id="interlocuteurs" title="Vos interlocuteurs VITRIX">
        <div className={trust.grid}>
          {contacts.map(contact => <article key={contact.image}>
            <figure>
              <Image src={`/vitres-casablanca/${contact.image}.webp`} alt={contact.alt}
                width={144} height={144} sizes="144px" loading="lazy" />
              {!contact.portrait && <figcaption>Illustration générée par IA</figcaption>}
            </figure>
            <h3>{contact.name}</h3>
            <p>{contact.description}</p>
            <div className={trust.emails}>
              {contact.emails.map(email => <a key={email} href={`mailto:${email}`}>{email}</a>)}
            </div>
          </article>)}
        </div>
      </ServiceSection>
      <ServiceSection id="avis" title="Ce que nos clients disent de VITRIX">
        <GoogleSelection reviewsUrl={reviews} />
      </ServiceSection>
      <ServiceFAQ items={faq.map(([q, a]) => [q, a])} />
      <ServiceSection id="autres-services" title="Découvrez également nos services">
        <div className={styles.grid}>
          {related.map(([href, label, src, alt]) => (
            <article key={href} className={styles.card}>
              <ServiceImage photo={{ src, alt }} caption="Illustration du service" />
              <div className={styles.cardBody}><h3><a className={styles.textLink} href={href}>{label}</a></h3></div>
            </article>
          ))}
        </div>
      </ServiceSection>
      <ServiceCTA />
    </ServiceLayout>
  );
}
