import Image from "next/image";
import { GlassQuoteForm } from "./quote-form";
import { ServiceCTA, ServiceFAQ, ServiceLayout, ServiceSection, reviews } from "./service-layout";
import styles from "./service.module.css";

const serviceLinks = [
  { href: "/conseils-nettoyage-casablanca", label: "Conseils et préparation du devis" },
  { href: "/femme-de-menage-casablanca", label: "Femme de ménage à domicile" },
  { href: "/nettoyage-facades-alucobond-casablanca", label: "Nettoyage de façades Alucobond" },
  { href: "/nettoyage-panneaux-solaires-casablanca", label: "Nettoyage de panneaux solaires" },
  { href: "/nettoyage-enseignes-magasins-casablanca", label: "Nettoyage d’enseignes" },
  { href: "/nettoyage-vitrines-magasins-casablanca", label: "Nettoyage de vitrines" },
  { href: "/nettoyage-vitres-bureaux-casablanca", label: "Nettoyage des vitres de bureaux" },
];

type LocalGlassPageProps = {
  city: string;
  path: string;
  title: string;
  description: string;
  intro: string;
  photo: { src: string; alt: string };
  areas: string[];
  benefits: string[];
  details: { title: string; text: string }[];
  faqs: { q: string; a: string }[];
  relatedLinks: { href: string; label: string }[];
};

export function LocalGlassPage({ city, path, title, description, intro, photo, areas, benefits, details, faqs, relatedLinks }: LocalGlassPageProps) {
  const origin = "https://www.vitres.online";
  const url = origin + path;
  const supplementaryLinks = serviceLinks.filter(link => !relatedLinks.some(local => local.href === link.href));
  const contact = "https://wa.me/212705540864?text=" + encodeURIComponent(`Bonjour VITRIX, je souhaite un devis pour le nettoyage de mes vitres à ${city}.`);
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", "@id": url + "#service", url, name: title, description, provider: { "@id": origin + "/#organization" }, areaServed: areas.map(name => ({ "@type": "Place", name })) },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Accueil", item: origin + "/" },
        { "@type": "ListItem", position: 2, name: "Nettoyage de vitres", item: origin + "/nettoyage-vitres-casablanca" },
        { "@type": "ListItem", position: 3, name: city, item: url },
      ] },
    ],
  };
  return <ServiceLayout contact={contact} gallery="/nettoyage-vitres-casablanca#realisations">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    <section className={styles.hero} aria-labelledby="local-glass-title">
      <div className={`shell ${styles.split}`}>
        <div>
          <nav className={styles.breadcrumb} aria-label="Fil d’Ariane"><a href="/">Accueil</a> / <a href="/nettoyage-vitres-casablanca">Nettoyage de vitres</a> / <span aria-current="page">{city}</span></nav>
          <h1 id="local-glass-title">{title}</h1>
          <p>{intro}</p>
          <div className={styles.actions}>
            <a className="button button-primary" href="#demande">Demander un devis</a>
            <a className="button button-green" href={contact} target="_blank" rel="noreferrer">Nous contacter sur WhatsApp</a>
          </div>
          <a className={styles.textLink} href={reviews} target="_blank" rel="noreferrer">Lire les avis clients sur Google</a>
        </div>
        <figure className={styles.figure}>
          <Image {...photo} className={styles.heroImage} width={1280} height={853} sizes="(max-width: 760px) 94vw, (max-width: 1200px) 48vw, 570px" loading="eager" fetchPriority="high" />
          <figcaption>Illustration du service de nettoyage de vitres</figcaption>
        </figure>
      </div>
    </section>
    <ServiceSection id="prestations" title={`Vos vitrages à ${city}`}>
      <ul className={styles.highlights}>{benefits.map(benefit => <li key={benefit}>{benefit}</li>)}</ul>
      <div className={styles.grid}>
        {details.map(detail => <article key={detail.title} className={styles.card}><div className={styles.cardBody}><h3>{detail.title}</h3><p>{detail.text}</p></div></article>)}
      </div>
    </ServiceSection>
    <GlassQuoteForm cities={areas} defaultCity={city} title={`Prix d’un nettoyage de vitres à ${city}`} />
    <ServiceSection id="zones" title="Zones d’intervention">
      <p>Les demandes à {areas.join(" et ")} sont étudiées selon votre quartier, l’accès et les disponibilités.</p>
      <ul>{relatedLinks.map(link => <li key={link.href}><a className={styles.textLink} href={link.href}>{link.label}</a></li>)}</ul>
    </ServiceSection>
    <ServiceFAQ items={faqs.map(({ q, a }) => [q, a])} />
    <ServiceSection id="autres-services" title="Autres prestations et conseils VITRIX">
      <ul>{supplementaryLinks.map(link => <li key={link.href}><a className={styles.textLink} href={link.href}>{link.label}</a></li>)}</ul>
    </ServiceSection>
    <ServiceCTA contact={contact} />
  </ServiceLayout>;
}
